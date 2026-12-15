const cuisines = [
  {name:'Pizza',regex:'pizza|italian'},
  {name:'Japanese',regex:'japanese|sushi|ramen'},
  {name:'Mexican',regex:'mexican|taco|tex-mex'},
  {name:'Indian',regex:'indian|south_indian|north_indian'},
  {name:'Thai',regex:'thai'},
  {name:'Chinese',regex:'chinese|dumpling'},
  {name:'Burgers',regex:'burger|american'},
  {name:'Mediterranean',regex:'mediterranean|greek|lebanese|middle_eastern|turkish'}
];

const state={location:null,cuisine:null,restaurants:[],selected:null,map:null,locationMarker:null,markers:new Map(),rotation:0,requestId:0};
const $=(selector)=>document.querySelector(selector);
const locationForm=$('#location-form');
const locationInput=$('#location-input');
const locationStatus=$('#location-status');
const spinButton=$('#spin-button');
const wheel=$('#wheel');
const ramenDialog=$('#ramen-dialog');
const NOTIFY_ENDPOINT=window.location.hostname.endsWith('.vercel.app')?'/api/notify':'https://menu-picker-notify.vercel.app/api/notify';
let notificationPending=false;

function openRamenDialog(){
  if(typeof ramenDialog.showModal==='function')ramenDialog.showModal();
  else ramenDialog.setAttribute('open','');
}

function closeRamenDialog(){
  if(typeof ramenDialog.close==='function'&&ramenDialog.open)ramenDialog.close();
  else ramenDialog.removeAttribute('open');
}

function escapeHtml(value=''){
  return String(value).replace(/[&<>'"]/g,(character)=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[character]));
}

function cacheRead(key,maxAge){
  try{const item=JSON.parse(localStorage.getItem(key));return item&&Date.now()-item.savedAt<maxAge?item.value:null;}catch{return null;}
}

function cacheWrite(key,value){
  try{localStorage.setItem(key,JSON.stringify({savedAt:Date.now(),value}));}catch{/* The picker works without storage. */}
}

function setLocation(location){
  state.location=location;
  spinButton.disabled=false;
  $('#use-my-location').disabled=false;
  $('#use-my-location').textContent='Use my location';
  locationStatus.classList.remove('error');
  locationStatus.textContent=`Ready near ${location.label.split(',').slice(0,2).join(',')}.`;
}

async function useApproximateLocation(){
  locationStatus.textContent='Using an approximate location from your connection…';
  const response=await fetch('https://ipin.pw/api/me',{headers:{Accept:'application/json'}});
  if(!response.ok)throw new Error('Approximate location is unavailable. Type a city or ZIP instead.');
  const result=await response.json();
  if(!Number.isFinite(result.lat)||!Number.isFinite(result.lon))throw new Error('Approximate location is unavailable. Type a city or ZIP instead.');
  setLocation({lat:Number(result.lat),lon:Number(result.lon),label:[result.city,result.state||result.country].filter(Boolean).join(', ')||'your area'});
  locationStatus.textContent=`Precise location was unavailable, so we’re using ${[result.city,result.state].filter(Boolean).join(', ')||'your approximate area'}.`;
}

async function geocode(query){
  const key=`roulette-location:${query.trim().toLowerCase()}`;
  const cached=cacheRead(key,30*24*60*60*1000);
  if(cached)return cached;
  const url=new URL('https://nominatim.openstreetmap.org/search');
  url.search=new URLSearchParams({format:'jsonv2',limit:'1',q:query});
  const response=await fetch(url,{headers:{Accept:'application/json'}});
  if(!response.ok)throw new Error('Location search is unavailable. Try again.');
  const results=await response.json();
  if(!results.length)throw new Error('Location not found. Try a city, neighborhood, or ZIP.');
  const location={lat:Number(results[0].lat),lon:Number(results[0].lon),label:results[0].display_name};
  cacheWrite(key,location);
  return location;
}

function regionalEndpoint({lat,lon}){
  if(lat>=5&&lon>=-170&&lon<=-50)return'https://ovp.dresel.systems/api-na/interpreter';
  if(lat>=-60&&lat<15&&lon>=-90&&lon<=-30)return'https://ovp.dresel.systems/api-sa/interpreter';
  if(lat>=32&&lat<=72&&lon>=-25&&lon<=45)return'https://ovp.dresel.systems/api/interpreter';
  if(lat>=-40&&lat<37&&lon>=-20&&lon<=55)return'https://ovp.dresel.systems/api-af/interpreter';
  if(lat>=-10&&lon>=40&&lon<=180)return'https://ovp.dresel.systems/api-as/interpreter';
  if(lat<5&&(lon>=100||lon<=-170))return'https://ovp.dresel.systems/api-oc/interpreter';
  return'';
}

function distanceKm(lat1,lon1,lat2,lon2){
  const radians=(degrees)=>degrees*Math.PI/180;
  const dLat=radians(lat2-lat1),dLon=radians(lon2-lon1);
  const a=Math.sin(dLat/2)**2+Math.cos(radians(lat1))*Math.cos(radians(lat2))*Math.sin(dLon/2)**2;
  return 6371*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));
}

async function fetchRestaurants(cuisine){
  const location=state.location;
  const key=`roulette-restaurants-v2:${location.lat.toFixed(3)}:${location.lon.toFixed(3)}:${cuisine.name}`;
  const cached=cacheRead(key,30*60*1000);
  if(cached)return cached;
  const query=`[out:json][timeout:25];
    nwr(around:8000,${location.lat},${location.lon})["amenity"~"^(restaurant|fast_food|cafe)$"]["cuisine"~"${cuisine.regex}",i];
    out center tags;`;
  const endpoints=[regionalEndpoint(location),'https://overpass-api.de/api/interpreter'].filter(Boolean);
  let data;
  for(const endpoint of endpoints){
    try{
      const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded;charset=UTF-8'},body:`data=${encodeURIComponent(query)}`});
      if(!response.ok)continue;
      data=await response.json();
      if(Array.isArray(data.elements))break;
    }catch{/* Try the fallback endpoint. */}
  }
  if(!data?.elements)throw new Error('The restaurant map is busy. Start a new round or try again shortly.');
  const seen=new Set();
  const restaurants=data.elements.map((element)=>{
    const lat=element.lat??element.center?.lat,lon=element.lon??element.center?.lon,tags=element.tags||{};
    if(!lat||!lon||!tags.name)return null;
    const identity=`${tags.name.toLowerCase()}:${Number(lat).toFixed(4)}:${Number(lon).toFixed(4)}`;
    if(seen.has(identity))return null;
    seen.add(identity);
    return{id:`${element.type}-${element.id}`,name:tags.name,lat:Number(lat),lon:Number(lon),tags,distance:distanceKm(location.lat,location.lon,Number(lat),Number(lon))};
  }).filter(Boolean).sort((a,b)=>a.distance-b.distance).slice(0,40);
  cacheWrite(key,restaurants);
  return restaurants;
}

function mapIcon(content,type='place'){
  const markerClass=type==='home'?'home':type==='selected'?'selected':'';
  return L.divIcon({className:'',html:`<div class="map-pin ${markerClass}">${content}</div>`,iconSize:[34,34],iconAnchor:[17,17],popupAnchor:[0,-19]});
}

function initMap(){
  if(state.map)return;
  state.map=L.map('restaurant-map',{scrollWheelZoom:false}).setView([state.location.lat,state.location.lon],13);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(state.map);
  state.map.on('focus',()=>state.map.scrollWheelZoom.enable());
  state.map.on('blur',()=>state.map.scrollWheelZoom.disable());
}

function selectPlace(restaurant){
  state.selected=restaurant;
  $('#place-sidebar').classList.remove('confirmed');
  $('#alerted-message').setAttribute('aria-hidden','true');
  document.querySelectorAll('[data-place]').forEach((card)=>card.classList.toggle('active',card.dataset.place===restaurant.id));
  state.restaurants.forEach((item,index)=>state.markers.get(item.id)?.setIcon(mapIcon(index+1,item.id===restaurant.id?'selected':'place')));
  state.map.flyTo([restaurant.lat,restaurant.lon],16,{duration:.7});
  state.markers.get(restaurant.id)?.openPopup();
  const tags=restaurant.tags;
  const address=[[tags['addr:housenumber'],tags['addr:street']].filter(Boolean).join(' '),tags['addr:city']].filter(Boolean).join(', ');
  const cuisine=(tags.cuisine||state.cuisine.name).replaceAll(';',' · ').replaceAll('_',' ');
  const emoji={Pizza:'🍕',Japanese:'🍣',Mexican:'🌮',Indian:'🍛',Thai:'🍜',Chinese:'🥟',Burgers:'🍔',Mediterranean:'🫒'}[state.cuisine.name]||'🍽️';
  $('#place-illustration').textContent=emoji;
  $('#place-name').textContent=restaurant.name;
  $('#place-description').textContent=address||`A nearby place serving ${cuisine}.`;
  const deliveryStatus=tags.delivery==='only'?'Delivery only':tags.delivery==='yes'?'Marked available':'Confirm availability';
  const details=[['Cuisine',cuisine],['Distance',`${restaurant.distance.toFixed(1)} km away`],['Delivery',deliveryStatus],tags.opening_hours&&['Hours',tags.opening_hours]].filter(Boolean);
  $('#place-meta').innerHTML=details.map(([label,value])=>`<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join('');
  $('#select-place').disabled=false;
}

function updateMapArrows(){
  const canSwitch=state.restaurants.length>1;
  $('#previous-place').disabled=!canSwitch;
  $('#next-place').disabled=!canSwitch;
}

function cyclePlace(direction){
  if(state.restaurants.length<2)return;
  const currentIndex=Math.max(0,state.restaurants.findIndex((restaurant)=>restaurant.id===state.selected?.id));
  const nextIndex=(currentIndex+direction+state.restaurants.length)%state.restaurants.length;
  const restaurant=state.restaurants[nextIndex];
  selectPlace(restaurant);
  document.querySelector(`[data-place="${restaurant.id}"]`)?.scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});
}

function selectedPlacePayload(){
  const restaurant=state.selected;
  const tags=restaurant.tags;
  const address=[[tags['addr:housenumber'],tags['addr:street']].filter(Boolean).join(' '),tags['addr:city']].filter(Boolean).join(', ');
  return{
    name:restaurant.name,
    cuisine:(tags.cuisine||state.cuisine.name).replaceAll(';',' · ').replaceAll('_',' '),
    distance:`${restaurant.distance.toFixed(1)} km away`,
    address,
    mapUrl:`https://www.openstreetmap.org/?mlat=${restaurant.lat}&mlon=${restaurant.lon}#map=17/${restaurant.lat}/${restaurant.lon}`
  };
}

async function notifyTJ(){
  if(!state.selected||notificationPending)return;
  notificationPending=true;
  const selectedName=state.selected.name;
  $('#notification-icon').textContent='…';
  $('#notification-title').textContent='Notifying TJ…';
  $('#alerted-place').textContent=`${selectedName} is the plan for tonight.`;
  $('#notification-retry').hidden=true;
  $('#place-sidebar').classList.add('confirmed');
  $('#alerted-message').setAttribute('aria-hidden','false');
  $('#alerted-message').focus({preventScroll:true});
  $('#place-sidebar').scrollIntoView({behavior:'smooth',block:'center'});
  try{
    const response=await fetch(NOTIFY_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(selectedPlacePayload())});
    const result=await response.json().catch(()=>({}));
    if(!response.ok)throw new Error(result.error||'The notification could not be sent.');
    $('#notification-icon').textContent='✓';
    $('#notification-title').textContent='TJ has been notified.';
  }catch(error){
    $('#notification-icon').textContent='!';
    $('#notification-title').textContent='Dinner is saved.';
    $('#alerted-place').textContent=`${selectedName} is the plan, but TJ’s GitHub notification did not send. ${error.message}`;
    $('#notification-retry').hidden=false;
  }finally{notificationPending=false;}
}

function renderMap(){
  initMap();
  if(state.locationMarker)state.locationMarker.remove();
  state.markers.forEach((marker)=>marker.remove());state.markers.clear();
  state.locationMarker=L.marker([state.location.lat,state.location.lon],{icon:mapIcon('⌂','home'),zIndexOffset:1000}).addTo(state.map).bindPopup('Your location');
  const bounds=L.latLngBounds([[state.location.lat,state.location.lon]]);
  state.restaurants.forEach((restaurant,index)=>{
    const marker=L.marker([restaurant.lat,restaurant.lon],{icon:mapIcon(index+1)}).addTo(state.map).bindPopup(`<strong>${escapeHtml(restaurant.name)}</strong><br>${escapeHtml(restaurant.tags.cuisine?.replaceAll(';',' · ')||state.cuisine.name)}<br>${restaurant.distance.toFixed(1)} km away`);
    marker.on('click',()=>selectPlace(restaurant));
    state.markers.set(restaurant.id,marker);bounds.extend([restaurant.lat,restaurant.lon]);
  });
  state.map.fitBounds(bounds.pad(.14),{maxZoom:15});
  setTimeout(()=>state.map.invalidateSize(),100);
}

function renderPlaces(){
  const places=$('#places');
  if(!state.restaurants.length){
    places.innerHTML='<p>No restaurants with this cuisine tag were found within 8 km. Try a new round.</p>';
    updateMapArrows();
    return;
  }
  places.innerHTML=state.restaurants.map((restaurant,index)=>{const delivery=restaurant.tags.delivery==='yes'||restaurant.tags.delivery==='only'?' · delivery':' · check delivery';return `<button class="place-card" type="button" data-place="${restaurant.id}"><strong>${index+1}. ${escapeHtml(restaurant.name)}</strong><span>${restaurant.distance.toFixed(1)} km away · ${escapeHtml(restaurant.tags.cuisine?.replaceAll(';',' · ')||state.cuisine.name)}${delivery}</span></button>`;}).join('');
  updateMapArrows();
}

async function showCuisine(cuisine){
  const requestId=++state.requestId;
  state.cuisine=cuisine;
  $('#result-title').textContent=cuisine.name;
  $('#result-subtitle').textContent='Finding more nearby places serving this cuisine…';
  $('#wheel-screen').hidden=true;
  $('#map-screen').hidden=false;
  $('#map-loading').hidden=false;
  $('#previous-place').disabled=true;
  $('#next-place').disabled=true;
  $('#places').innerHTML='';
  window.scrollTo({top:0,behavior:'smooth'});
  if(cuisine.name==='Japanese')openRamenDialog();
  try{
    const restaurants=await fetchRestaurants(cuisine);
    if(requestId!==state.requestId)return;
    state.restaurants=restaurants;
    renderMap();renderPlaces();
    if(restaurants.length)selectPlace(restaurants[0]);
    $('#result-subtitle').textContent=restaurants.length?`${restaurants.length} nearby ${restaurants.length===1?'place':'places'} serving ${cuisine.name.toLowerCase()}.`:'No matching restaurants nearby. Try a new round.';
  }catch(error){
    if(requestId!==state.requestId)return;
    state.restaurants=[];
    $('#result-subtitle').textContent=error.message;
    $('#places').innerHTML='<p>Nothing to show this round.</p>';
    initMap();renderMap();
  }finally{if(requestId===state.requestId)$('#map-loading').hidden=true;}
}

function spin(){
  if(!state.location||spinButton.disabled)return;
  spinButton.disabled=true;
  const index=Math.floor(Math.random()*cuisines.length);
  const target=(360-index*45)%360;
  state.rotation+=1440+((target-state.rotation%360+360)%360);
  wheel.style.transform=`rotate(${state.rotation}deg)`;
  setTimeout(()=>{spinButton.disabled=false;showCuisine(cuisines[index]);},2450);
}

locationForm.addEventListener('submit',async(event)=>{
  event.preventDefault();
  const query=locationInput.value.trim();if(!query)return;
  locationStatus.classList.remove('error');locationStatus.textContent='Finding that location…';spinButton.disabled=true;
  try{setLocation(await geocode(query));}
  catch(error){locationStatus.classList.add('error');locationStatus.textContent=error.message;}
});

$('#use-my-location').addEventListener('click',async()=>{
  const button=$('#use-my-location');
  locationStatus.classList.remove('error');locationStatus.textContent='Getting your location…';spinButton.disabled=true;button.disabled=true;button.textContent='Locating…';
  const fallback=async()=>{
    try{await useApproximateLocation();}
    catch(error){button.disabled=false;button.textContent='Use my location';locationStatus.classList.add('error');locationStatus.textContent=error.message;}
  };
  if(!navigator.geolocation){await fallback();return;}
  navigator.geolocation.getCurrentPosition(
    ({coords})=>setLocation({lat:coords.latitude,lon:coords.longitude,label:'your current location'}),
    fallback,
    {enableHighAccuracy:true,timeout:12000,maximumAge:300000}
  );
});

spinButton.addEventListener('click',spin);
$('#new-round').addEventListener('click',()=>{
  closeRamenDialog();
  state.requestId+=1;
  state.selected=null;
  $('#place-sidebar').classList.remove('confirmed');
  $('#alerted-message').setAttribute('aria-hidden','true');
  $('#map-screen').hidden=true;
  $('#wheel-screen').hidden=false;
  $('#select-place').disabled=true;
  spinButton.disabled=!state.location;
  window.scrollTo({top:0,behavior:'smooth'});
});

$('#ramen-close').addEventListener('click',closeRamenDialog);
$('#ramen-continue').addEventListener('click',closeRamenDialog);

$('#places').addEventListener('click',(event)=>{
  const card=event.target.closest('[data-place]');
  if(card){const restaurant=state.restaurants.find((item)=>item.id===card.dataset.place);if(restaurant)selectPlace(restaurant);}
});

$('#previous-place').addEventListener('click',()=>cyclePlace(-1));
$('#next-place').addEventListener('click',()=>cyclePlace(1));

$('#select-place').addEventListener('click',notifyTJ);
$('#notification-retry').addEventListener('click',notifyTJ);
