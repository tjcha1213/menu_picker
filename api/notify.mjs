const allowedOrigins=new Set([
  'https://tjcha1213.github.io'
]);

const recentRequests=new Map();
const jsonHeaders={'Content-Type':'application/json','Cache-Control':'no-store'};

function response(body,status=200,origin=''){
  const headers={...jsonHeaders};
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
  return history.length>3;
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
  if(rateLimited(request))return response({error:'Please wait before sending another notification.'},429,origin);
  if(!process.env.GITHUB_ISSUES_TOKEN)return response({error:'GitHub notifications are not configured yet.'},503,origin);

  let input;
  try{input=await request.json();}catch{return response({error:'Invalid request.'},400,origin);}
  const name=clean(input.name,120);
  const cuisine=clean(input.cuisine,80);
  const distance=clean(input.distance,40);
  const address=clean(input.address,180);
  const mapUrl=clean(input.mapUrl,300);
  if(!name||!cuisine)return response({error:'Restaurant details are incomplete.'},400,origin);

  const selectedAt=new Date().toLocaleString('en-US',{timeZone:'America/New_York',dateStyle:'full',timeStyle:'short'});
  const body=[
    '## Dinner has been decided 🍽️',
    '',
    `**Restaurant:** ${name}`,
    `**Cuisine:** ${cuisine}`,
    distance&&`**Distance:** ${distance}`,
    address&&`**Address:** ${address}`,
    `**Selected:** ${selectedAt} ET`,
    mapUrl&&`[Open in OpenStreetMap](${mapUrl})`,
    '',
    '@tjcha1213 — tonight’s dinner pick is in.'
  ].filter(Boolean).join('\n');

  const githubResponse=await fetch('https://api.github.com/repos/tjcha1213/menu_picker/issues',{
    method:'POST',
    headers:{
      Accept:'application/vnd.github+json',
      Authorization:`Bearer ${process.env.GITHUB_ISSUES_TOKEN}`,
      'Content-Type':'application/json',
      'X-GitHub-Api-Version':'2026-03-10',
      'User-Agent':'menu-picker-vercel-function'
    },
    body:JSON.stringify({title:`Dinner picked: ${name}`,body,assignees:['tjcha1213']})
  });
  const data=await githubResponse.json().catch(()=>({}));
  if(!githubResponse.ok)return response({error:'GitHub could not create the notification.'},502,origin);
  return response({ok:true,url:data.html_url},201,origin);
}
