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
