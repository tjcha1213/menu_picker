const allowedOrigins=new Set([
  'https://tjcha1213.github.io'
]);

const recentRequests=new Map();
const resultCache=new Map();

function response(body,status=200,origin='',cache='no-store'){
  const headers={'Content-Type':'application/json','Cache-Control':cache};
  if(allowedOrigins.has(origin)||origin.endsWith('.vercel.app')){
    headers['Access-Control-Allow-Origin']=origin;
    headers.Vary='Origin';
  }
  return new Response(JSON.stringify(body),{status,headers});
}

function clean(value,maxLength){
  return typeof value==='string'?value.trim().slice(0,maxLength):'';
}

function rateLimited(request){
  const forwarded=request.headers.get('x-forwarded-for')||'unknown';
  const ip=forwarded.split(',')[0].trim();
  const now=Date.now();
  const history=(recentRequests.get(ip)||[]).filter((time)=>now-time<60_000);
  history.push(now);
  recentRequests.set(ip,history);
  return history.length>30;
}

function distanceKm(lat1,lon1,lat2,lon2){
  const radians=(degrees)=>degrees*Math.PI/180;
  const dLat=radians(lat2-lat1),dLon=radians(lon2-lon1);
  const a=Math.sin(dLat/2)**2+Math.cos(radians(lat1))*Math.cos(radians(lat2))*Math.sin(dLon/2)**2;
  return 6371*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));
}

function normalizedName(value){
  return String(value||'').normalize('NFKD').toLocaleLowerCase().replace(/\p{Mark}/gu,'').replace(/[^\p{Letter}\p{Number}]+/gu,' ').trim();
}

function nameScore(searchName,candidateName){
  const search=normalizedName(searchName),candidate=normalizedName(candidateName);
  if(!search||!candidate)return 0;
  if(search===candidate)return 100;
  if(search.includes(candidate)||candidate.includes(search))return 78;
  const searchTokens=new Set(search.split(/\s+/));
  const candidateTokens=new Set(candidate.split(/\s+/));
  const shared=[...searchTokens].filter((token)=>candidateTokens.has(token)).length;
  return 65*shared/Math.max(searchTokens.size,candidateTokens.size);
}

export function OPTIONS(request){
  const origin=request.headers.get('origin')||'';
  if(!allowedOrigins.has(origin)&&!origin.endsWith('.vercel.app'))return response({error:'Origin not allowed.'},403,origin);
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
  if(!allowedOrigins.has(origin)&&!origin.endsWith('.vercel.app'))return response({error:'Origin not allowed.'},403,origin);
  if(rateLimited(request))return response({error:'Please wait before loading more reviews.'},429,origin);
  if(!process.env.YELP_API_KEY)return response({error:'Yelp reviews are not configured yet.'},503,origin);

  let input;
  try{input=await request.json();}catch{return response({error:'Invalid request.'},400,origin);}
  const name=clean(input.name,140);
  const lat=Number(input.lat),lon=Number(input.lon);
  if(!name||!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)return response({error:'Restaurant details are incomplete.'},400,origin);

  const cacheKey=`${name.toLocaleLowerCase()}:${lat.toFixed(4)}:${lon.toFixed(4)}`;
  const cached=resultCache.get(cacheKey);
  if(cached&&Date.now()-cached.savedAt<24*60*60*1000)return response(cached.value,200,origin,'public, s-maxage=86400, stale-while-revalidate=604800');

  const query=new URLSearchParams({term:name,latitude:String(lat),longitude:String(lon),radius:'5000',limit:'10',sort_by:'best_match'});
  let yelpResponse;
  try{
    yelpResponse=await fetch(`https://api.yelp.com/v3/businesses/search?${query}`,{
      headers:{Authorization:`Bearer ${process.env.YELP_API_KEY}`,Accept:'application/json'}
    });
  }catch{return response({error:'Yelp could not be reached.'},502,origin);}
  const data=await yelpResponse.json().catch(()=>({}));
  if(!yelpResponse.ok)return response({error:'Yelp could not be reached.'},502,origin);

  const candidates=(data.businesses||[]).filter((business)=>Number.isFinite(business.coordinates?.latitude)&&Number.isFinite(business.coordinates?.longitude)).map((business)=>{
    const distance=distanceKm(lat,lon,business.coordinates.latitude,business.coordinates.longitude);
    const match=nameScore(name,business.name);
    return {...business,distance,match,score:match+Math.max(0,20-distance*4)};
  }).filter((business)=>business.distance<=5&&business.match>=32&&Number.isFinite(business.rating)&&Number.isFinite(business.review_count)&&business.url).sort((a,b)=>b.score-a.score);
  const business=candidates[0];
  if(!business)return response({error:'No verified Yelp reviews were found for this restaurant.'},404,origin);

  const value={rating:business.rating,count:business.review_count,url:business.url,provider:'Yelp'};
  resultCache.set(cacheKey,{savedAt:Date.now(),value});
  return response(value,200,origin,'public, s-maxage=86400, stale-while-revalidate=604800');
}
