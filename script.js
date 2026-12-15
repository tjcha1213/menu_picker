const dishes = [
  { id:'ramen', name:'Miso Ramen', emoji:'🍜', cuisine:'Japanese-ish', mood:['cozy','bold'], diet:['vegetarian'], time:'medium', budget:2, plan:['cook','order'], color:'#ff9db1', description:'A rich, steamy bowl that makes a regular Tuesday feel cinematic.' },
  { id:'tacos', name:'Street Tacos', emoji:'🌮', cuisine:'Mexican', mood:['bold','fun'], diet:['gluten-free'], time:'quick', budget:1, plan:['cook','order'], color:'#ffd84d', description:'Tiny, bright, hand-held bundles of joy with all the toppings.' },
  { id:'pizza', name:'Build-Your-Own Pizza', emoji:'🍕', cuisine:'Italian-American', mood:['cozy','fun'], diet:['vegetarian'], time:'medium', budget:2, plan:['cook','order'], color:'#ff8e62', description:'Crispy edges, stretchy cheese, and absolutely no topping judgment.' },
  { id:'curry', name:'Coconut Curry', emoji:'🍛', cuisine:'South Asian-inspired', mood:['cozy','bold'], diet:['vegan','vegetarian','gluten-free'], time:'medium', budget:1, plan:['cook'], color:'#ffd84d', description:'Creamy, fragrant, and deeply comforting with whatever vegetables you have.' },
  { id:'sushi', name:'Sushi Night', emoji:'🍣', cuisine:'Japanese', mood:['fresh','fun'], diet:['gluten-free'], time:'quick', budget:3, plan:['order'], color:'#82d9ec', description:'A colorful little feast made for sharing—or strategically not sharing.' },
  { id:'falafel', name:'Falafel Pitas', emoji:'🧆', cuisine:'Levantine', mood:['fresh','fun'], diet:['vegan','vegetarian'], time:'quick', budget:1, plan:['cook','order'], color:'#c9ee66', description:'Crunchy falafel, cool sauce, bright pickles, and a very full pita.' },
  { id:'risotto', name:'Mushroom Risotto', emoji:'🍚', cuisine:'Italian', mood:['cozy'], diet:['vegetarian','gluten-free'], time:'slow', budget:2, plan:['cook'], color:'#f8d6ff', description:'Slow stirring, big payoff: glossy rice with earthy mushrooms and herbs.' },
  { id:'pho', name:'Big Bowl of Phở', emoji:'🥢', cuisine:'Vietnamese', mood:['cozy','fresh'], diet:['gluten-free'], time:'quick', budget:2, plan:['order'], color:'#82d9ec', description:'Aromatic broth, herbs by the handful, and noodles worth slurping.' },
  { id:'burgers', name:'Smash Burgers', emoji:'🍔', cuisine:'Diner classic', mood:['cozy','fun'], diet:[], time:'quick', budget:2, plan:['cook','order'], color:'#ff9db1', description:'Crispy-edged patties, soft buns, and a sauce that gets everywhere.' },
  { id:'salad', name:'Giant Crunchy Salad', emoji:'🥗', cuisine:'Market fresh', mood:['fresh'], diet:['vegan','vegetarian','gluten-free'], time:'quick', budget:1, plan:['cook'], color:'#c9ee66', description:'A genuinely exciting salad with grains, herbs, crunch, and a punchy dressing.' },
  { id:'dumplings', name:'Dumpling Party', emoji:'🥟', cuisine:'East Asian-inspired', mood:['cozy','fun'], diet:['vegetarian'], time:'quick', budget:1, plan:['cook','order'], color:'#f8d6ff', description:'Pan-fried, steamed, or both. The correct number of dumplings is more.' },
  { id:'shakshuka', name:'Shakshuka & Toast', emoji:'🍳', cuisine:'North African-inspired', mood:['cozy','bold'], diet:['vegetarian','gluten-free'], time:'medium', budget:1, plan:['cook'], color:'#ff8e62', description:'Eggs nestled in spiced tomato sauce, best scooped up communally.' },
  { id:'bibimbap', name:'Rainbow Bibimbap', emoji:'🥘', cuisine:'Korean-inspired', mood:['fresh','bold'], diet:['vegetarian','gluten-free'], time:'medium', budget:2, plan:['cook','order'], color:'#ff9db1', description:'A choose-your-own-adventure bowl with crisp vegetables and spicy sauce.' },
  { id:'sandwich', name:'Epic Sandwiches', emoji:'🥪', cuisine:'Corner deli', mood:['fresh','fun'], diet:['vegetarian'], time:'quick', budget:1, plan:['cook','order'], color:'#ffd84d', description:'Stack it tall, add something crunchy, and cut it dramatically on the diagonal.' },
  { id:'gnocchi', name:'Brown Butter Gnocchi', emoji:'🥔', cuisine:'Italian', mood:['cozy'], diet:['vegetarian'], time:'quick', budget:2, plan:['cook'], color:'#f8d6ff', description:'Pillowy potato dumplings in nutty butter with lemon and crispy sage.' },
  { id:'thai', name:'Pad See Ew', emoji:'🍝', cuisine:'Thai', mood:['bold','cozy'], diet:['vegetarian'], time:'quick', budget:2, plan:['cook','order'], color:'#ff8e62', description:'Chewy noodles, smoky edges, greens, and a sweet-savory sauce.' },
  { id:'mezze', name:'Mezze Platter', emoji:'🫒', cuisine:'Mediterranean', mood:['fresh','fun'], diet:['vegan','vegetarian','gluten-free'], time:'quick', budget:2, plan:['cook','order'], color:'#82d9ec', description:'A little bit of everything: dips, crunchy vegetables, olives, and warm bread.' },
  { id:'breakfast', name:'Breakfast for Dinner', emoji:'🥞', cuisine:'All-day café', mood:['cozy','fun'], diet:['vegetarian','gluten-free'], time:'quick', budget:1, plan:['cook'], color:'#c9ee66', description:'Pancakes at night. Rules are imaginary and maple syrup is forever.' }
];

const state = {
  mood:'any', diet:'any', time:'any', budget:'any', plan:'any', current:null,
  favorites:new Set(JSON.parse(localStorage.getItem('dinner-favorites') || '[]')),
  history:JSON.parse(localStorage.getItem('dinner-history') || '[]')
};

const $ = (selector) => document.querySelector(selector);
const menuGrid = $('#menu-grid');
const matchCount = $('#match-count');
const emptyState = $('#empty-state');
const wheel = $('#wheel');
const spinButton = $('#spin-button');
const resultSection = $('#result-section');
const favoritesDialog = $('#favorites-dialog');
let toastTimer;

function filteredDishes(){
  return dishes.filter((dish) => {
    const mood = state.mood === 'any' || dish.mood.includes(state.mood);
    const diet = state.diet === 'any' || dish.diet.includes(state.diet);
    const timeRank = {quick:1,medium:2,slow:3};
    const time = state.time === 'any' || (state.time === 'slow' ? dish.time === 'slow' : timeRank[dish.time] <= timeRank[state.time]);
    const budget = state.budget === 'any' || dish.budget <= Number(state.budget);
    const plan = state.plan === 'any' || dish.plan.includes(state.plan);
    return mood && diet && time && budget && plan;
  });
}

function metaFor(dish){
  const timeLabel = {quick:'under 25 min',medium:'under 45 min',slow:'weekend project'}[dish.time];
  return [`${'$'.repeat(dish.budget)}`,timeLabel,dish.plan.join(' or ')];
}

function renderMenu(){
  const matches = filteredDishes();
  matchCount.textContent = matches.length;
  emptyState.hidden = matches.length > 0;
  menuGrid.hidden = matches.length === 0;
  spinButton.disabled = matches.length === 0;
  $('#wheel-note').textContent = matches.length ? 'Your dinner destiny awaits.' : 'Loosen a filter to refill the wheel.';
  menuGrid.innerHTML = matches.map((dish) => `
    <button class="menu-card" type="button" data-dish="${dish.id}" style="--card-color:${dish.color}">
      <span class="card-emoji">${dish.emoji}</span>
      <span><small>${dish.cuisine}</small><h3>${dish.name}</h3></span>
      <p>${dish.description}</p>
      ${state.favorites.has(dish.id) ? '<span class="mini-heart" aria-label="Favorite">♥</span>' : ''}
    </button>`).join('');
}

function showResult(dish, addHistory=true){
  state.current = dish;
  $('#result-emoji').textContent = dish.emoji;
  $('#result-emoji').style.background = dish.color;
  $('#result-cuisine').textContent = dish.cuisine;
  $('#result-name').textContent = dish.name;
  $('#result-description').textContent = dish.description;
  $('#result-meta').innerHTML = metaFor(dish).map((item) => `<span>${item}</span>`).join('');
  const favorite = state.favorites.has(dish.id);
  $('#favorite-result').classList.toggle('active',favorite);
  $('#favorite-result').setAttribute('aria-pressed',String(favorite));
  $('#favorite-result').textContent = favorite ? '♥' : '♡';
  resultSection.hidden = false;
  if(addHistory){
    state.history = [dish.id,...state.history.filter((id) => id !== dish.id)].slice(0,6);
    localStorage.setItem('dinner-history',JSON.stringify(state.history));
    renderHistory();
  }
  launchConfetti();
  resultSection.scrollIntoView({behavior:'smooth',block:'center'});
}

function spin(){
  const matches = filteredDishes();
  if(!matches.length || spinButton.disabled) return;
  spinButton.disabled = true;
  wheel.classList.remove('spinning');
  void wheel.offsetWidth;
  wheel.classList.add('spinning');
  $('#wheel-note').textContent = 'Consulting the dinner universe…';
  const dish = matches[Math.floor(Math.random()*matches.length)];
  window.setTimeout(() => {
    wheel.classList.remove('spinning');
    spinButton.disabled = false;
    $('#wheel-note').textContent = `${dish.name}. Fate has excellent taste.`;
    showResult(dish);
  },2100);
}

function toggleFavorite(id){
  if(state.favorites.has(id)){state.favorites.delete(id);showToast('Removed from favorites');}
  else{state.favorites.add(id);showToast('Saved for a hungry day');}
  localStorage.setItem('dinner-favorites',JSON.stringify([...state.favorites]));
  renderFavorites();renderMenu();
  if(state.current?.id === id) showResult(state.current,false);
}

function renderFavorites(){
  const favorites = dishes.filter((dish) => state.favorites.has(dish.id));
  $('#favorite-count').textContent = favorites.length;
  $('#favorite-list').innerHTML = favorites.length ? favorites.map((dish) => `
    <div class="favorite-item"><span>${dish.emoji}</span><div><strong>${dish.name}</strong><small>${dish.cuisine}</small></div><button type="button" data-remove-favorite="${dish.id}" aria-label="Remove ${dish.name}">Remove</button></div>`).join('') : '<p>No favorites yet. Tap a heart when the wheel finds a keeper.</p>';
}

function renderHistory(){
  const history = state.history.map((id) => dishes.find((dish) => dish.id === id)).filter(Boolean);
  $('#history-list').innerHTML = history.length ? history.map((dish) => `<li><strong>${dish.emoji} ${dish.name}</strong><span>${dish.cuisine}</span></li>`).join('') : '<li class="history-empty">Your dinner history starts after the first spin.</li>';
  $('#clear-history').hidden = history.length === 0;
}

function resetFilters(){
  state.mood='any';state.diet='any';state.time='any';state.budget='any';state.plan='any';
  document.querySelectorAll('[data-mood]').forEach((button) => {const active=button.dataset.mood==='any';button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});
  ['diet','time','budget','plan'].forEach((key) => { $(`#${key}-filter`).value='any'; });
  renderMenu();showToast('The whole menu is back');
}

function launchConfetti(){
  const container = $('.confetti'); container.innerHTML='';
  const colors=['#ff5a36','#65408b','#82d9ec','#c9ee66','#ff9db1'];
  for(let i=0;i<22;i++){
    const bit=document.createElement('i');bit.style.left=`${Math.random()*100}%`;bit.style.top=`${Math.random()*25}%`;bit.style.background=colors[i%colors.length];bit.style.animationDelay=`${Math.random()*.35}s`;container.append(bit);
  }
}

function showToast(message){
  const toast=$('#toast');toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),1800);
}

document.querySelectorAll('[data-mood]').forEach((button) => button.addEventListener('click',() => {
  state.mood=button.dataset.mood;document.querySelectorAll('[data-mood]').forEach((item)=>{const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active));});renderMenu();
}));
['diet','time','budget','plan'].forEach((key)=>$(`#${key}-filter`).addEventListener('change',(event)=>{state[key]=event.target.value;renderMenu();}));
$('#reset-filters').addEventListener('click',resetFilters);
document.querySelector('[data-reset]').addEventListener('click',resetFilters);
spinButton.addEventListener('click',spin);
$('#spin-again').addEventListener('click',spin);
$('#footer-spin').addEventListener('click',()=>{document.querySelector('.picker').scrollIntoView({behavior:'smooth'});window.setTimeout(spin,500);});
$('#accept-pick').addEventListener('click',()=>showToast(`${state.current?.name || 'Dinner'} it is! 🎉`));
menuGrid.addEventListener('click',(event)=>{const card=event.target.closest('[data-dish]');if(card)showResult(dishes.find((dish)=>dish.id===card.dataset.dish));});
$('#favorite-result').addEventListener('click',()=>state.current&&toggleFavorite(state.current.id));
$('#favorites-button').addEventListener('click',()=>favoritesDialog.showModal());
$('#close-favorites').addEventListener('click',()=>favoritesDialog.close());
favoritesDialog.addEventListener('click',(event)=>{if(event.target===favoritesDialog)favoritesDialog.close();const remove=event.target.closest('[data-remove-favorite]');if(remove)toggleFavorite(remove.dataset.removeFavorite);});
$('#clear-history').addEventListener('click',()=>{state.history=[];localStorage.removeItem('dinner-history');renderHistory();showToast('Fresh start, fresh dinner');});

renderMenu();renderFavorites();renderHistory();

// Location-aware restaurant delivery picker
const deliveryState = {
  location:null,
  restaurants:[],
  selected:null,
  map:null,
  locationMarker:null,
  restaurantMarkers:new Map(),
  requestId:0
};

const locationForm = $('#location-form');
const locationInput = $('#location-input');
const locationStatus = $('#location-status');
const restaurantList = $('#restaurant-list');
const pickRestaurantButton = $('#pick-restaurant');

function escapeHtml(value=''){
  return String(value).replace(/[&<>'"]/g,(character)=>({ '&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;' }[character]));
}

function cacheRead(key,maxAge){
  try{
    const cached=JSON.parse(localStorage.getItem(key));
    return cached && Date.now()-cached.savedAt<maxAge ? cached.value : null;
  }catch{return null;}
}

function cacheWrite(key,value){
  try{localStorage.setItem(key,JSON.stringify({savedAt:Date.now(),value}));}catch{/* Browsing still works when storage is unavailable. */}
}

function setLocationStatus(message,{loading=false,error=false,icon='📍'}={}){
  locationStatus.classList.toggle('loading',loading);
  locationStatus.classList.toggle('error',error);
  locationStatus.innerHTML=`<span aria-hidden="true">${icon}</span><p>${message}</p>`;
}

function initDeliveryMap(){
  if(deliveryState.map || !window.L) return;
  deliveryState.map=L.map('delivery-map',{zoomControl:true,scrollWheelZoom:false}).setView([39.5,-98.35],4);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
    maxZoom:19,
    attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(deliveryState.map);
  deliveryState.map.on('focus',()=>deliveryState.map.scrollWheelZoom.enable());
  deliveryState.map.on('blur',()=>deliveryState.map.scrollWheelZoom.disable());
}

function mapIcon(emoji,type='restaurant'){
  const selected=type==='selected';
  const className=type==='location'?'map-pin location':selected?'map-pin selected':'map-pin';
  const size=selected?44:36;
  return L.divIcon({className:'',html:`<div class="${className}"><span>${emoji}</span></div>`,iconSize:[size,size],iconAnchor:[size/2,size],popupAnchor:[0,-size]});
}

function restaurantEmoji(tags){
  const cuisine=(tags.cuisine||'').toLowerCase();
  if(cuisine.includes('pizza')||cuisine.includes('italian')) return '🍕';
  if(cuisine.includes('burger')) return '🍔';
  if(cuisine.includes('mexican')||cuisine.includes('taco')) return '🌮';
  if(cuisine.includes('sushi')||cuisine.includes('japanese')) return '🍣';
  if(cuisine.includes('thai')||cuisine.includes('noodle')) return '🍜';
  if(cuisine.includes('indian')||cuisine.includes('curry')) return '🍛';
  if(cuisine.includes('coffee')||tags.amenity==='cafe') return '☕';
  if(tags.amenity==='fast_food') return '🍟';
  return '🍽️';
}

function distanceKm(lat1,lon1,lat2,lon2){
  const radians=(degrees)=>degrees*Math.PI/180;
  const dLat=radians(lat2-lat1),dLon=radians(lon2-lon1);
  const a=Math.sin(dLat/2)**2+Math.cos(radians(lat1))*Math.cos(radians(lat2))*Math.sin(dLon/2)**2;
  return 6371*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));
}

function addressFor(tags){
  const street=[tags['addr:housenumber'],tags['addr:street']].filter(Boolean).join(' ');
  return [street,tags['addr:city']].filter(Boolean).join(', ');
}

async function geocodeLocation(query){
  const key=`dinner-geocode:${query.trim().toLowerCase()}`;
  const cached=cacheRead(key,30*24*60*60*1000);
  if(cached) return cached;
  const url=new URL('https://nominatim.openstreetmap.org/search');
  url.search=new URLSearchParams({format:'jsonv2',limit:'1',q:query,addressdetails:'1'});
  const response=await fetch(url,{headers:{Accept:'application/json'}});
  if(!response.ok) throw new Error('Location search is unavailable right now.');
  const results=await response.json();
  if(!results.length) throw new Error('We could not find that location. Try a city, neighborhood, or ZIP.');
  const result={lat:Number(results[0].lat),lon:Number(results[0].lon),label:results[0].display_name};
  cacheWrite(key,result);
  return result;
}

async function fetchDeliveryRestaurants(location,radius){
  const cacheKey=`dinner-delivery:${location.lat.toFixed(3)}:${location.lon.toFixed(3)}:${radius}`;
  const cached=cacheRead(cacheKey,30*60*1000);
  if(cached) return cached;
  const query=`[out:json][timeout:25];
    nwr(around:${radius},${location.lat},${location.lon})["amenity"~"^(restaurant|fast_food|cafe)$"]["delivery"~"^(yes|only)$"];
    out center tags;`;
  const {lat,lon}=location;
  let regionalEndpoint='';
  if(lat>=5&&lon>=-170&&lon<=-50) regionalEndpoint='https://ovp.dresel.systems/api-na/interpreter';
  else if(lat>=-60&&lat<15&&lon>=-90&&lon<=-30) regionalEndpoint='https://ovp.dresel.systems/api-sa/interpreter';
  else if(lat>=32&&lat<=72&&lon>=-25&&lon<=45) regionalEndpoint='https://ovp.dresel.systems/api/interpreter';
  else if(lat>=-40&&lat<37&&lon>=-20&&lon<=55) regionalEndpoint='https://ovp.dresel.systems/api-af/interpreter';
  else if(lat>=-10&&lon>=40&&lon<=180) regionalEndpoint='https://ovp.dresel.systems/api-as/interpreter';
  else if(lat<5&&(lon>=100||lon<=-170)) regionalEndpoint='https://ovp.dresel.systems/api-oc/interpreter';
  const endpoints=[regionalEndpoint,'https://overpass-api.de/api/interpreter'].filter(Boolean);
  let data;
  for(const endpoint of endpoints){
    try{
      const response=await fetch(endpoint,{
        method:'POST',
        headers:{'Content-Type':'application/x-www-form-urlencoded;charset=UTF-8'},
        body:`data=${encodeURIComponent(query)}`
      });
      if(!response.ok) continue;
      data=await response.json();
      if(Array.isArray(data.elements)) break;
    }catch{/* Try the next public endpoint. */}
  }
  if(!data?.elements) throw new Error('The restaurant map is busy right now. Please try again in a moment.');
  const seen=new Set();
  const restaurants=data.elements.map((element)=>{
    const lat=element.lat??element.center?.lat;
    const lon=element.lon??element.center?.lon;
    const tags=element.tags||{};
    if(!lat||!lon||!tags.name) return null;
    const identity=`${tags.name.toLowerCase()}:${Number(lat).toFixed(4)}:${Number(lon).toFixed(4)}`;
    if(seen.has(identity)) return null;
    seen.add(identity);
    return {id:`${element.type}-${element.id}`,name:tags.name,lat:Number(lat),lon:Number(lon),tags,distance:distanceKm(location.lat,location.lon,Number(lat),Number(lon))};
  }).filter(Boolean).sort((a,b)=>a.distance-b.distance).slice(0,40);
  cacheWrite(cacheKey,restaurants);
  return restaurants;
}

function renderDeliveryMap(){
  initDeliveryMap();
  if(!deliveryState.map) return;
  $('#map-placeholder').hidden=true;
  if(deliveryState.locationMarker) deliveryState.locationMarker.remove();
  deliveryState.restaurantMarkers.forEach((marker)=>marker.remove());
  deliveryState.restaurantMarkers.clear();
  const {lat,lon,label}=deliveryState.location;
  deliveryState.locationMarker=L.marker([lat,lon],{icon:mapIcon('⌂','location'),zIndexOffset:1000}).addTo(deliveryState.map).bindPopup(`<strong>Delivery location</strong><br>${escapeHtml(label)}`);
  const bounds=L.latLngBounds([[lat,lon]]);
  deliveryState.restaurants.forEach((restaurant)=>{
    const emoji=restaurantEmoji(restaurant.tags);
    const marker=L.marker([restaurant.lat,restaurant.lon],{icon:mapIcon(emoji)}).addTo(deliveryState.map).bindPopup(`<strong>${escapeHtml(restaurant.name)}</strong><br>${escapeHtml((restaurant.tags.cuisine||restaurant.tags.amenity||'restaurant').replaceAll('_',' '))}<br>${restaurant.distance.toFixed(1)} km away`);
    marker.on('click',()=>selectRestaurant(restaurant,false));
    deliveryState.restaurantMarkers.set(restaurant.id,marker);
    bounds.extend([restaurant.lat,restaurant.lon]);
  });
  deliveryState.map.fitBounds(bounds.pad(.14),{maxZoom:15});
  window.setTimeout(()=>deliveryState.map.invalidateSize(),100);
}

function renderRestaurantList(){
  $('#restaurant-count').textContent=`${deliveryState.restaurants.length} ${deliveryState.restaurants.length===1?'place':'places'}`;
  pickRestaurantButton.disabled=!deliveryState.restaurants.length;
  restaurantList.innerHTML=deliveryState.restaurants.length?deliveryState.restaurants.map((restaurant)=>{
    const category=(restaurant.tags.cuisine||restaurant.tags.amenity||'restaurant').split(';').join(' · ').replaceAll('_',' ');
    return `<button class="restaurant-card" type="button" data-restaurant="${restaurant.id}"><span>${restaurantEmoji(restaurant.tags)}</span><span><strong>${escapeHtml(restaurant.name)}</strong><small>${escapeHtml(category)}</small></span><small>${restaurant.distance.toFixed(1)} km</small></button>`;
  }).join(''):'<p class="restaurant-empty">No restaurants marked for delivery were found in this radius. Try a wider radius or another nearby location.</p>';
}

function selectRestaurant(restaurant,showResult=true){
  deliveryState.selected=restaurant;
  document.querySelectorAll('[data-restaurant]').forEach((card)=>card.classList.toggle('active',card.dataset.restaurant===restaurant.id));
  deliveryState.restaurantMarkers.forEach((marker,id)=>marker.setIcon(mapIcon(restaurantEmoji(deliveryState.restaurants.find((item)=>item.id===id)?.tags||{}),id===restaurant.id?'selected':'restaurant')));
  const marker=deliveryState.restaurantMarkers.get(restaurant.id);
  if(marker){deliveryState.map.flyTo([restaurant.lat,restaurant.lon],16,{duration:.8});marker.openPopup();}
  if(!showResult) return;
  const tags=restaurant.tags;
  const category=(tags.cuisine||tags.amenity||'Restaurant').split(';').join(' · ').replaceAll('_',' ');
  $('#delivery-result-emoji').textContent=restaurantEmoji(tags);
  $('#delivery-result-name').textContent=restaurant.name;
  $('#delivery-result-detail').textContent=addressFor(tags)||`${restaurant.distance.toFixed(1)} km from the selected location.`;
  const details=[category,`${restaurant.distance.toFixed(1)} km away`,tags.delivery==='only'?'Delivery only':'Delivery marked yes',tags.opening_hours].filter(Boolean);
  $('#delivery-result-meta').innerHTML=details.map((detail)=>`<span>${escapeHtml(detail)}</span>`).join('');
  $('#delivery-directions').href=`https://www.openstreetmap.org/?mlat=${restaurant.lat}&mlon=${restaurant.lon}#map=17/${restaurant.lat}/${restaurant.lon}`;
  $('#delivery-result').hidden=false;
  launchConfetti();
  $('#delivery-result').scrollIntoView({behavior:'smooth',block:'center'});
}

async function loadDeliveryForLocation(location){
  const requestId=++deliveryState.requestId;
  deliveryState.location=location;
  deliveryState.selected=null;
  $('#delivery-result').hidden=true;
  pickRestaurantButton.disabled=true;
  setLocationStatus(`<strong>Looking near ${escapeHtml(location.label.split(',').slice(0,2).join(','))}…</strong><br>Checking restaurants marked for delivery.`,{loading:true,icon:'⏳'});
  try{
    const radius=Number($('#delivery-radius').value);
    const restaurants=await fetchDeliveryRestaurants(location,radius);
    if(requestId!==deliveryState.requestId) return;
    deliveryState.restaurants=restaurants;
    renderRestaurantList();
    renderDeliveryMap();
    const message=restaurants.length?`Found ${restaurants.length} delivery ${restaurants.length===1?'spot':'spots'} within ${(radius/1000).toFixed(1)} km.`:`No delivery-tagged restaurants found within ${(radius/1000).toFixed(1)} km.`;
    setLocationStatus(`<strong>${escapeHtml(location.label.split(',').slice(0,2).join(','))}</strong><br>${message}`,{icon:restaurants.length?'🎯':'🥡'});
  }catch(error){
    if(requestId!==deliveryState.requestId) return;
    deliveryState.restaurants=[];renderRestaurantList();
    setLocationStatus(`<strong>We hit a map snag.</strong><br>${escapeHtml(error.message)}`,{error:true,icon:'⚠️'});
  }
}

locationForm.addEventListener('submit',async(event)=>{
  event.preventDefault();
  const query=locationInput.value.trim();
  if(!query) return;
  setLocationStatus(`<strong>Finding ${escapeHtml(query)}…</strong>`,{loading:true,icon:'🔎'});
  try{await loadDeliveryForLocation(await geocodeLocation(query));}
  catch(error){setLocationStatus(`<strong>That location did not land.</strong><br>${escapeHtml(error.message)}`,{error:true,icon:'⚠️'});}
});

$('#use-my-location').addEventListener('click',()=>{
  if(!navigator.geolocation){setLocationStatus('<strong>Location is not available in this browser.</strong>',{error:true,icon:'⚠️'});return;}
  setLocationStatus('<strong>Getting your current location…</strong>',{loading:true,icon:'🛰️'});
  navigator.geolocation.getCurrentPosition(
    ({coords})=>loadDeliveryForLocation({lat:coords.latitude,lon:coords.longitude,label:'Your current location'}),
    ()=>setLocationStatus('<strong>We could not use your location.</strong><br>Allow location access or type a neighborhood, city, or ZIP.',{error:true,icon:'⚠️'}),
    {enableHighAccuracy:false,timeout:10000,maximumAge:300000}
  );
});

$('#delivery-radius').addEventListener('change',()=>{if(deliveryState.location)loadDeliveryForLocation(deliveryState.location);});
restaurantList.addEventListener('click',(event)=>{const card=event.target.closest('[data-restaurant]');if(card){const restaurant=deliveryState.restaurants.find((item)=>item.id===card.dataset.restaurant);if(restaurant)selectRestaurant(restaurant);}});
pickRestaurantButton.addEventListener('click',()=>{if(deliveryState.restaurants.length)selectRestaurant(deliveryState.restaurants[Math.floor(Math.random()*deliveryState.restaurants.length)]);});
initDeliveryMap();
