import KuroshiroPackage from 'kuroshiro';
import KuromojiAnalyzerPackage from 'kuroshiro-analyzer-kuromoji';

const allowedOrigins=new Set(['https://tjcha1213.github.io']);
const recentRequests=new Map();
const nameCache=new Map();
const japaneseText=/[\u3040-\u30ff\u3400-\u9fff]/;
const Kuroshiro=KuroshiroPackage.default||KuroshiroPackage;
const KuromojiAnalyzer=KuromojiAnalyzerPackage.default||KuromojiAnalyzerPackage;
const kuroshiro=new Kuroshiro();
let initialization;

function response(body,status=200,origin='',cache='no-store'){
  const headers={'Content-Type':'application/json','Cache-Control':cache};
  if(allowedOrigins.has(origin)||origin.endsWith('.vercel.app')){
    headers['Access-Control-Allow-Origin']=origin;
    headers.Vary='Origin';
  }
  return new Response(JSON.stringify(body),{status,headers});
}

function allowed(origin){return allowedOrigins.has(origin)||origin.endsWith('.vercel.app');}

function rateLimited(request){
  const forwarded=request.headers.get('x-forwarded-for')||'unknown';
  const ip=forwarded.split(',')[0].trim();
  const now=Date.now();
  const history=(recentRequests.get(ip)||[]).filter((time)=>now-time<60_000);
  history.push(now);
  recentRequests.set(ip,history);
  return history.length>20;
}

function analyzer(){
  initialization??=kuroshiro.init(new KuromojiAnalyzer()).then(()=>kuroshiro);
  return initialization;
}

function cleanRomanization(value){
  return String(value||'')
    .replace(/\s+/g,' ')
    .replace(/\s+([,.'’\-])/g,'$1')
    .replace(/([('’\-])\s+/g,'$1')
    .trim()
    .replace(/(^|[\s('’\-])([a-z])/g,(_,separator,letter)=>`${separator}${letter.toUpperCase()}`);
}

export function OPTIONS(request){
  const origin=request.headers.get('origin')||'';
  if(!allowed(origin))return response({error:'Origin not allowed.'},403,origin);
  return new Response(null,{status:204,headers:{
    'Access-Control-Allow-Origin':origin,
    'Access-Control-Allow-Methods':'POST, OPTIONS',
    'Access-Control-Allow-Headers':'Content-Type',
    'Access-Control-Max-Age':'86400',
    Vary:'Origin'
  }});
}

export async function POST(request){
  const origin=request.headers.get('origin')||'';
  if(!allowed(origin))return response({error:'Origin not allowed.'},403,origin);
  if(rateLimited(request))return response({error:'Please wait before loading more names.'},429,origin);

  let input;
  try{input=await request.json();}catch{return response({error:'Invalid request.'},400,origin);}
  if(!Array.isArray(input.restaurants)||input.restaurants.length>60)return response({error:'Restaurant list is invalid.'},400,origin);

  const restaurants=input.restaurants.map((restaurant)=>({
    id:typeof restaurant?.id==='string'?restaurant.id.trim().slice(0,100):'',
    name:typeof restaurant?.name==='string'?restaurant.name.trim().slice(0,140):''
  })).filter((restaurant)=>restaurant.id&&restaurant.name&&japaneseText.test(restaurant.name));
  if(!restaurants.length)return response({names:{}},200,origin,'public, s-maxage=604800');

  try{
    const converter=await analyzer();
    const names={};
    for(const restaurant of restaurants){
      let phonetic=nameCache.get(restaurant.name);
      if(phonetic===undefined){
        const converted=await converter.convert(restaurant.name,{to:'romaji',mode:'spaced',romajiSystem:'hepburn'});
        phonetic=cleanRomanization(converted);
        if(!phonetic||japaneseText.test(phonetic)||phonetic.toLocaleLowerCase()===restaurant.name.toLocaleLowerCase())phonetic='';
        nameCache.set(restaurant.name,phonetic);
      }
      if(phonetic)names[restaurant.id]=phonetic;
    }
    return response({names},200,origin,'public, s-maxage=604800, stale-while-revalidate=2592000');
  }catch{
    return response({error:'Japanese name conversion is temporarily unavailable.'},503,origin);
  }
}
