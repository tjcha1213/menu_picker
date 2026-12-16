import KuroshiroPackage from 'kuroshiro';
import KuromojiAnalyzerPackage from 'kuroshiro-analyzer-kuromoji';
import {transliterate} from 'transliteration';

const allowedOrigins=new Set(['https://tjcha1213.github.io']);
const recentRequests=new Map();
const nameCache=new Map();
const nonLatinText=/[\u0370-\u052f\u0530-\u08ff\u0900-\u0fff\u1100-\u11ff\u2d00-\u2dff\u3040-\u30ff\u3100-\u318f\u3400-\u9fff\uac00-\ud7af\uf900-\ufaff]/i;
const japaneseKana=/[\u3040-\u30ff]/;
const koreanText=/[\uac00-\ud7a3]/;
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
    .replace(/`/g,"'")
    .replace(/\s+/g,' ')
    .replace(/\s+([,.'’\-])/g,'$1')
    .replace(/([('’\-])\s+/g,'$1')
    .trim()
    .toLocaleLowerCase()
    .replace(/(^|[\s('’\-])([a-z])/g,(_,separator,letter)=>`${separator}${letter.toUpperCase()}`);
}

function isJapanese(restaurant){
  if(restaurant.language==='ja'||japaneseKana.test(restaurant.name))return true;
  return Number.isFinite(restaurant.lat)&&Number.isFinite(restaurant.lon)&&restaurant.lat>=24&&restaurant.lat<=46&&restaurant.lon>=122&&restaurant.lon<=146;
}

function romanizeKorean(value){
  const initials=['g','kk','n','d','tt','r','m','b','pp','s','ss','','j','jj','ch','k','t','p','h'];
  const vowels=['a','ae','ya','yae','eo','e','yeo','ye','o','wa','wae','oe','yo','u','wo','we','wi','yu','eu','ui','i'];
  const finals=['','k','k','ks','n','nj','nh','t','l','lk','lm','lb','ls','lt','lp','lh','m','p','ps','t','t','ng','t','t','k','t','p','h'];
  return Array.from(value).map((character)=>{
    const code=character.codePointAt(0)-0xac00;
    if(code<0||code>11171)return transliterate(character);
    const initial=Math.floor(code/588);
    const vowel=Math.floor((code%588)/28);
    const final=code%28;
    return `${initials[initial]}${vowels[vowel]}${finals[final]}`;
  }).join('');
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
    name:typeof restaurant?.name==='string'?restaurant.name.trim().slice(0,140):'',
    language:typeof restaurant?.language==='string'?restaurant.language.trim().slice(0,12).toLocaleLowerCase():'',
    lat:Number(restaurant?.lat),
    lon:Number(restaurant?.lon)
  })).filter((restaurant)=>restaurant.id&&restaurant.name&&nonLatinText.test(restaurant.name));
  if(!restaurants.length)return response({names:{}},200,origin,'public, s-maxage=604800');

  try{
    const names={};
    for(const restaurant of restaurants){
      const japanese=isJapanese(restaurant);
      const cacheKey=`${japanese?'ja':restaurant.language||'other'}:${restaurant.name}`;
      let phonetic=nameCache.get(cacheKey);
      if(phonetic===undefined){
        const converted=japanese
          ?await (await analyzer()).convert(restaurant.name,{to:'romaji',mode:'spaced',romajiSystem:'hepburn'})
          :restaurant.language==='ko'||koreanText.test(restaurant.name)
            ?romanizeKorean(restaurant.name)
            :transliterate(restaurant.name);
        phonetic=cleanRomanization(converted);
        if(!phonetic||nonLatinText.test(phonetic)||phonetic.toLocaleLowerCase()===restaurant.name.toLocaleLowerCase())phonetic='';
        nameCache.set(cacheKey,phonetic);
      }
      if(phonetic)names[restaurant.id]=phonetic;
    }
    return response({names},200,origin,'public, s-maxage=604800, stale-while-revalidate=2592000');
  }catch{
    return response({error:'Restaurant name conversion is temporarily unavailable.'},503,origin);
  }
}
