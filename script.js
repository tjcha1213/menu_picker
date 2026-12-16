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

const translations={
  en:{tagline:'Spin. Find. Eat.',intro:'Tonight’s most important decision:',question:'Hannah, what are we',eating:'eating?',deliveryLocation:'Your delivery location',placeholder:'City, neighborhood, or ZIP',setLocation:'Set location',useLocation:'Use my location',setThenSpin:'Set a location, then spin.',spin:'Spin',forDinner:'for dinner',wheelAria:'Cuisine selection wheel',wheelChose:'The wheel chose',findingRestaurants:'Finding nearby restaurants…',findingMore:'Finding more nearby places serving this cuisine…',newRound:'New round',mapAria:'Map of nearby restaurants serving the selected cuisine',previous:'Show previous restaurant',next:'Show next restaurant',looking:'Looking nearby…',contender:'Tonight’s contender',choosePlace:'Choose a place',tapDetails:'Tap a numbered marker or restaurant card to see its details.',selectPlace:'Select this place',decided:'Dinner decided',notifying:'Notifying TJ…',retry:'Try notification again',source:'Cuisine and delivery details come from OpenStreetMap contributors and may be incomplete. Confirm availability with the restaurant before ordering.',close:'Close',japaneseAgain:'Japanese again?',noRamen:'No More Ramen Please.',ramenBody:'We can still look at the Japanese options. Just promise to consider the sushi.',ramenContinue:'Okay, show me Japanese',readyNear:'Ready near {place}.',usingApproximate:'Using an approximate location from your connection…',approximateUnavailable:'Approximate location is unavailable. Type a city or ZIP instead.',preciseUnavailable:'Precise location was unavailable, so we’re using {place}.',yourArea:'your approximate area',locationUnavailable:'Location search is unavailable. Try again.',locationNotFound:'Location not found. Try a city, neighborhood, or ZIP.',mapBusy:'The restaurant map is busy. Start a new round or try again shortly.',nearbyPlace:'{count} nearby {places} serving {cuisine}.',place:'place',places:'places',noMatching:'No matching restaurants nearby. Try a new round.',nothing:'Nothing to show this round.',noTagged:'No restaurants with this cuisine tag were found within 15 km. Try a new round.',nearbyServing:'A nearby place serving {cuisine}.',cuisine:'Cuisine',distance:'Distance',delivery:'Delivery',hours:'Hours',deliveryOnly:'Delivery only',available:'Marked available',confirm:'Confirm availability',kmAway:'{distance} km away',deliveryShort:'delivery',checkDelivery:'check delivery',planTonight:'{name} is the plan for tonight.',notified:'TJ has been notified.',saved:'Dinner is saved.',notifyFailed:'{name} is the plan, but TJ’s GitHub notification did not send. {error}',yourLocation:'Your location',findingLocation:'Finding that location…',gettingLocation:'Getting your location…',locating:'Locating…'},
  es:{tagline:'Gira. Encuentra. Come.',intro:'La decisión más importante de esta noche:',question:'Hannah, ¿qué vamos a',eating:'comer?',deliveryLocation:'Tu ubicación de entrega',placeholder:'Ciudad, barrio o código postal',setLocation:'Elegir ubicación',useLocation:'Usar mi ubicación',setThenSpin:'Elige una ubicación y gira la rueda.',spin:'Girar',forDinner:'para cenar',wheelAria:'Ruleta de cocinas',wheelChose:'La ruleta eligió',findingRestaurants:'Buscando restaurantes cercanos…',findingMore:'Buscando más lugares cercanos con esta cocina…',newRound:'Otra ronda',mapAria:'Mapa de restaurantes cercanos de la cocina seleccionada',previous:'Mostrar restaurante anterior',next:'Mostrar restaurante siguiente',looking:'Buscando cerca…',contender:'La opción de esta noche',choosePlace:'Elige un lugar',tapDetails:'Toca un marcador numerado o una tarjeta para ver los detalles.',selectPlace:'Elegir este lugar',decided:'Cena decidida',notifying:'Avisando a TJ…',retry:'Intentar avisar de nuevo',source:'Los datos de cocina y entrega provienen de colaboradores de OpenStreetMap y pueden estar incompletos. Confirma la disponibilidad antes de pedir.',close:'Cerrar',japaneseAgain:'¿Japonés otra vez?',noRamen:'No más ramen, por favor.',ramenBody:'Aún podemos ver las opciones japonesas. Solo promete considerar el sushi.',ramenContinue:'Bien, muéstrame japonés',readyNear:'Listo cerca de {place}.',usingApproximate:'Usando una ubicación aproximada de tu conexión…',approximateUnavailable:'La ubicación aproximada no está disponible. Escribe una ciudad o código postal.',preciseUnavailable:'No se pudo obtener la ubicación precisa; usamos {place}.',yourArea:'tu zona aproximada',locationUnavailable:'La búsqueda de ubicación no está disponible. Inténtalo de nuevo.',locationNotFound:'No se encontró la ubicación. Prueba con una ciudad, barrio o código postal.',mapBusy:'El mapa de restaurantes está ocupado. Inicia otra ronda o inténtalo pronto.',nearbyPlace:'{count} {places} cercanos de cocina {cuisine}.',place:'lugar',places:'lugares',noMatching:'No hay restaurantes coincidentes cerca. Inicia otra ronda.',nothing:'No hay nada que mostrar en esta ronda.',noTagged:'No se encontraron restaurantes con esta cocina en 15 km. Inicia otra ronda.',nearbyServing:'Un lugar cercano que sirve {cuisine}.',cuisine:'Cocina',distance:'Distancia',delivery:'Entrega',hours:'Horario',deliveryOnly:'Solo entrega',available:'Disponible',confirm:'Confirmar disponibilidad',kmAway:'A {distance} km',deliveryShort:'entrega',checkDelivery:'consultar entrega',planTonight:'{name} es el plan para esta noche.',notified:'TJ ha sido notificado.',saved:'La cena está guardada.',notifyFailed:'{name} es el plan, pero no se envió la notificación de GitHub a TJ. {error}',yourLocation:'Tu ubicación',findingLocation:'Buscando esa ubicación…',gettingLocation:'Obteniendo tu ubicación…',locating:'Localizando…'},
  zh:{tagline:'转一转。找一找。吃起来。',intro:'今晚最重要的决定：',question:'Hannah，我们今晚',eating:'吃什么？',deliveryLocation:'外送地址',placeholder:'城市、社区或邮政编码',setLocation:'设置位置',useLocation:'使用我的位置',setThenSpin:'设置位置，然后转动转盘。',spin:'转动',forDinner:'决定晚餐',wheelAria:'菜系选择转盘',wheelChose:'转盘选中了',findingRestaurants:'正在寻找附近的餐厅…',findingMore:'正在寻找更多附近的同类餐厅…',newRound:'再来一轮',mapAria:'显示所选菜系附近餐厅的地图',previous:'显示上一家餐厅',next:'显示下一家餐厅',looking:'正在搜索附近…',contender:'今晚的候选',choosePlace:'选择一家餐厅',tapDetails:'点击编号标记或餐厅卡片查看详情。',selectPlace:'选择这家',decided:'晚餐已决定',notifying:'正在通知 TJ…',retry:'再次尝试通知',source:'菜系和外送信息来自 OpenStreetMap 贡献者，可能不完整。下单前请向餐厅确认。',close:'关闭',japaneseAgain:'又吃日料？',noRamen:'拜托别再吃拉面了。',ramenBody:'我们仍然可以看看日料。答应我考虑一下寿司吧。',ramenContinue:'好吧，看看日料',readyNear:'已定位到 {place} 附近。',usingApproximate:'正在使用网络提供的大致位置…',approximateUnavailable:'无法获取大致位置。请输入城市或邮政编码。',preciseUnavailable:'无法获取精确位置，现使用 {place}。',yourArea:'你的大致区域',locationUnavailable:'位置搜索暂不可用，请重试。',locationNotFound:'未找到位置。请尝试城市、社区或邮政编码。',mapBusy:'餐厅地图正忙。请开始新一轮或稍后重试。',nearbyPlace:'找到 {count} 家附近的{cuisine}{places}。',place:'餐厅',places:'餐厅',noMatching:'附近没有匹配的餐厅。请开始新一轮。',nothing:'本轮没有可显示的内容。',noTagged:'15 公里内没有找到此菜系的餐厅。请开始新一轮。',nearbyServing:'附近一家供应{cuisine}的餐厅。',cuisine:'菜系',distance:'距离',delivery:'外送',hours:'营业时间',deliveryOnly:'仅限外送',available:'提供外送',confirm:'请确认',kmAway:'距离 {distance} 公里',deliveryShort:'可外送',checkDelivery:'确认外送',planTonight:'今晚就选 {name}。',notified:'已通知 TJ。',saved:'晚餐选择已保存。',notifyFailed:'今晚就选 {name}，但未能向 TJ 发送 GitHub 通知。{error}',yourLocation:'你的位置',findingLocation:'正在查找该位置…',gettingLocation:'正在获取你的位置…',locating:'正在定位…'},
  ko:{tagline:'돌리고. 찾고. 먹자.',intro:'오늘 밤 가장 중요한 결정:',question:'Hannah, 오늘 우리',eating:'뭐 먹지?',deliveryLocation:'배달 위치',placeholder:'도시, 동네 또는 우편번호',setLocation:'위치 설정',useLocation:'내 위치 사용',setThenSpin:'위치를 설정한 다음 돌려 보세요.',spin:'돌리기',forDinner:'저녁 메뉴',wheelAria:'음식 종류 선택 룰렛',wheelChose:'룰렛의 선택',findingRestaurants:'근처 식당을 찾는 중…',findingMore:'이 음식을 파는 근처 식당을 더 찾는 중…',newRound:'다시 돌리기',mapAria:'선택한 음식을 파는 근처 식당 지도',previous:'이전 식당 보기',next:'다음 식당 보기',looking:'근처를 검색하는 중…',contender:'오늘 밤의 후보',choosePlace:'식당을 골라 주세요',tapDetails:'번호가 있는 핀이나 식당 카드를 눌러 자세히 보세요.',selectPlace:'이 식당 선택',decided:'저녁 메뉴 결정 완료',notifying:'TJ에게 알리는 중…',retry:'알림 다시 보내기',source:'음식 종류와 배달 정보는 OpenStreetMap 기여자가 제공하며 완전하지 않을 수 있습니다. 주문 전에 식당에 확인해 주세요.',close:'닫기',japaneseAgain:'또 일식?',noRamen:'제발 라멘은 이제 그만.',ramenBody:'그래도 일식 옵션은 볼 수 있어요. 대신 스시도 꼭 생각해 봐요.',ramenContinue:'좋아, 일식 보여 줘',readyNear:'{place} 근처로 설정했어요.',usingApproximate:'인터넷 연결을 기반으로 대략적인 위치를 사용 중…',approximateUnavailable:'대략적인 위치를 사용할 수 없습니다. 도시나 우편번호를 입력해 주세요.',preciseUnavailable:'정확한 위치를 찾지 못해 {place}을(를) 사용합니다.',yourArea:'현재 지역',locationUnavailable:'위치 검색을 사용할 수 없습니다. 다시 시도해 주세요.',locationNotFound:'위치를 찾지 못했습니다. 도시, 동네 또는 우편번호를 입력해 주세요.',mapBusy:'식당 지도가 혼잡합니다. 새로 돌리거나 잠시 후 다시 시도해 주세요.',nearbyPlace:'근처에서 {cuisine} 맛집 {count}곳을 찾았어요.',place:'곳',places:'곳',noMatching:'근처에 일치하는 식당이 없습니다. 다시 돌려 보세요.',nothing:'이번에는 표시할 식당이 없습니다.',noTagged:'15km 안에서 이 음식을 파는 식당을 찾지 못했습니다. 다시 돌려 보세요.',nearbyServing:'근처에서 {cuisine}을(를) 파는 식당입니다.',cuisine:'음식 종류',distance:'거리',delivery:'배달',hours:'영업시간',deliveryOnly:'배달 전용',available:'배달 가능',confirm:'배달 여부 확인',kmAway:'{distance}km 거리',deliveryShort:'배달 가능',checkDelivery:'배달 확인',planTonight:'오늘 저녁은 {name}(으)로 정했어요.',notified:'TJ에게 알림을 보냈어요.',saved:'저녁 메뉴를 저장했어요.',notifyFailed:'오늘 저녁은 {name}(으)로 정했지만 TJ에게 GitHub 알림을 보내지 못했습니다. {error}',yourLocation:'내 위치',findingLocation:'위치를 찾는 중…',gettingLocation:'현재 위치를 가져오는 중…',locating:'위치 확인 중…'},
  fr:{tagline:'Tourne. Trouve. Mange.',intro:'La décision la plus importante de ce soir :',question:'Hannah, qu’est-ce qu’on',eating:'mange ?',deliveryLocation:'Votre adresse de livraison',placeholder:'Ville, quartier ou code postal',setLocation:'Choisir le lieu',useLocation:'Utiliser ma position',setThenSpin:'Choisissez un lieu, puis tournez la roue.',spin:'Tourner',forDinner:'pour le dîner',wheelAria:'Roue de sélection des cuisines',wheelChose:'La roue a choisi',findingRestaurants:'Recherche de restaurants à proximité…',findingMore:'Recherche d’autres restaurants proposant cette cuisine…',newRound:'Nouveau tour',mapAria:'Carte des restaurants à proximité proposant la cuisine choisie',previous:'Afficher le restaurant précédent',next:'Afficher le restaurant suivant',looking:'Recherche à proximité…',contender:'Le choix de ce soir',choosePlace:'Choisissez un restaurant',tapDetails:'Touchez un repère numéroté ou une fiche restaurant pour voir les détails.',selectPlace:'Choisir ce restaurant',decided:'Dîner décidé',notifying:'Notification de TJ…',retry:'Réessayer la notification',source:'Les informations sur la cuisine et la livraison proviennent des contributeurs OpenStreetMap et peuvent être incomplètes. Vérifiez leur disponibilité auprès du restaurant avant de commander.',close:'Fermer',japaneseAgain:'Encore japonais ?',noRamen:'Plus de ramen, s’il te plaît.',ramenBody:'On peut quand même regarder les options japonaises. Promets juste d’envisager les sushis.',ramenContinue:'D’accord, voir les restaurants japonais',readyNear:'Prêt près de {place}.',usingApproximate:'Utilisation d’une position approximative selon votre connexion…',approximateUnavailable:'La position approximative est indisponible. Saisissez une ville ou un code postal.',preciseUnavailable:'La position précise est indisponible ; nous utilisons {place}.',yourArea:'votre zone approximative',locationUnavailable:'La recherche de lieu est indisponible. Réessayez.',locationNotFound:'Lieu introuvable. Essayez une ville, un quartier ou un code postal.',mapBusy:'La carte des restaurants est occupée. Lancez un nouveau tour ou réessayez bientôt.',nearbyPlace:'{count} {places} à proximité proposant {cuisine}.',place:'restaurant',places:'restaurants',noMatching:'Aucun restaurant correspondant à proximité. Lancez un nouveau tour.',nothing:'Rien à afficher pour ce tour.',noTagged:'Aucun restaurant associé à cette cuisine trouvé dans un rayon de 15 km. Lancez un nouveau tour.',nearbyServing:'Un restaurant à proximité proposant {cuisine}.',cuisine:'Cuisine',distance:'Distance',delivery:'Livraison',hours:'Horaires',deliveryOnly:'Livraison uniquement',available:'Livraison disponible',confirm:'Confirmer la disponibilité',kmAway:'À {distance} km',deliveryShort:'livraison',checkDelivery:'vérifier la livraison',planTonight:'Ce soir, ce sera {name}.',notified:'TJ a été prévenu.',saved:'Le choix du dîner est enregistré.',notifyFailed:'Ce soir, ce sera {name}, mais la notification GitHub de TJ n’a pas été envoyée. {error}',yourLocation:'Votre position',findingLocation:'Recherche de ce lieu…',gettingLocation:'Récupération de votre position…',locating:'Localisation…'},
  ja:{tagline:'回して。見つけて。食べよう。',intro:'今夜いちばん大事な決断：',question:'Hannah、今夜は',eating:'何を食べる？',deliveryLocation:'配達先',placeholder:'市区町村、地域、郵便番号',setLocation:'場所を設定',useLocation:'現在地を使う',setThenSpin:'場所を設定してからルーレットを回してください。',spin:'回す',forDinner:'今夜のごはん',wheelAria:'料理ジャンル選択ルーレット',wheelChose:'ルーレットの結果',findingRestaurants:'近くのレストランを検索中…',findingMore:'この料理を提供する近くのお店をさらに検索中…',newRound:'もう一度',mapAria:'選択した料理を提供する近くのレストランの地図',previous:'前のレストランを表示',next:'次のレストランを表示',looking:'近くを検索中…',contender:'今夜の候補',choosePlace:'お店を選んでください',tapDetails:'番号付きのピンまたはレストランカードをタップすると詳細を確認できます。',selectPlace:'このお店に決める',decided:'今夜のお店が決まりました',notifying:'TJに通知中…',retry:'通知を再送する',source:'料理ジャンルと配達情報はOpenStreetMapの投稿者によるもので、不完全な場合があります。注文前にお店へ確認してください。',close:'閉じる',japaneseAgain:'また和食？',noRamen:'ラーメンはもう勘弁して。',ramenBody:'和食のお店を見てもいいけど、たまにはお寿司も考えてね。',ramenContinue:'わかった、和食を見る',readyNear:'{place}付近に設定しました。',usingApproximate:'接続情報からおおよその位置を使用中…',approximateUnavailable:'おおよその位置を取得できません。市区町村または郵便番号を入力してください。',preciseUnavailable:'正確な位置を取得できなかったため、{place}を使用します。',yourArea:'現在地付近',locationUnavailable:'場所の検索を利用できません。もう一度お試しください。',locationNotFound:'場所が見つかりません。市区町村、地域、郵便番号をお試しください。',mapBusy:'レストラン地図が混み合っています。もう一度回すか、しばらくしてからお試しください。',nearbyPlace:'近くに{cuisine}のお店が{count}{places}見つかりました。',place:'軒',places:'軒',noMatching:'近くに該当するレストランがありません。もう一度回してください。',nothing:'今回は表示できるお店がありません。',noTagged:'15km以内にこの料理のお店が見つかりません。もう一度回してください。',nearbyServing:'近くで{cuisine}を提供するお店です。',cuisine:'料理',distance:'距離',delivery:'配達',hours:'営業時間',deliveryOnly:'配達のみ',available:'配達可能',confirm:'配達可否を確認',kmAway:'{distance}km先',deliveryShort:'配達可能',checkDelivery:'配達を確認',planTonight:'今夜は{name}に決まりました。',notified:'TJに通知しました。',saved:'今夜のお店を保存しました。',notifyFailed:'今夜は{name}に決まりましたが、TJへのGitHub通知を送信できませんでした。{error}',yourLocation:'現在地',findingLocation:'場所を検索中…',gettingLocation:'現在地を取得中…',locating:'位置を確認中…'}
};

const cuisineTranslations={en:{Pizza:'Pizza',Japanese:'Japanese',Mexican:'Mexican',Indian:'Indian',Thai:'Thai',Chinese:'Chinese',Burgers:'Burgers',Mediterranean:'Mediterranean'},es:{Pizza:'Pizza',Japanese:'Japonesa',Mexican:'Mexicana',Indian:'India',Thai:'Tailandesa',Chinese:'China',Burgers:'Hamburguesas',Mediterranean:'Mediterránea'},zh:{Pizza:'披萨',Japanese:'日本料理',Mexican:'墨西哥菜',Indian:'印度菜',Thai:'泰国菜',Chinese:'中餐',Burgers:'汉堡',Mediterranean:'地中海菜'},ko:{Pizza:'피자',Japanese:'일식',Mexican:'멕시코 음식',Indian:'인도 음식',Thai:'태국 음식',Chinese:'중식',Burgers:'버거',Mediterranean:'지중해 음식'},fr:{Pizza:'Pizza',Japanese:'Japonais',Mexican:'Mexicain',Indian:'Indien',Thai:'Thaï',Chinese:'Chinois',Burgers:'Burgers',Mediterranean:'Méditerranéen'},ja:{Pizza:'ピザ',Japanese:'和食',Mexican:'メキシコ料理',Indian:'インド料理',Thai:'タイ料理',Chinese:'中華料理',Burgers:'ハンバーガー',Mediterranean:'地中海料理'}};
const photoNotes={en:'Food photos illustrate the selected cuisine and may not show this restaurant’s exact menu.',es:'Las fotos ilustran la cocina seleccionada y pueden no mostrar el menú exacto del restaurante.',zh:'食物照片仅展示所选菜系，可能并非该餐厅的实际菜品。',ko:'음식 사진은 선택한 음식 종류의 예시이며 해당 식당의 실제 메뉴와 다를 수 있습니다.',fr:'Les photos illustrent la cuisine choisie et peuvent ne pas montrer le menu exact du restaurant.',ja:'料理写真は選択したジャンルのイメージで、店舗の実際のメニューとは異なる場合があります。'};
const galleryTranslations={
  en:{eyebrow:'Food gallery',close:'Close photo gallery',previous:'Previous photo',next:'Next photo',choose:'Choose a photo',source:'View photo source',note:'These are cuisine examples and may not be this restaurant’s exact menu items.',view:'View food photos'},
  es:{eyebrow:'Galería de comida',close:'Cerrar galería',previous:'Foto anterior',next:'Foto siguiente',choose:'Elegir una foto',source:'Ver fuente de la foto',note:'Son ejemplos de esta cocina y pueden no ser platos exactos del restaurante.',view:'Ver fotos de comida'},
  zh:{eyebrow:'美食图库',close:'关闭图库',previous:'上一张',next:'下一张',choose:'选择照片',source:'查看照片来源',note:'这些是该菜系的示例，可能不是这家餐厅的实际菜品。',view:'查看美食照片'},
  ko:{eyebrow:'음식 사진',close:'사진 갤러리 닫기',previous:'이전 사진',next:'다음 사진',choose:'사진 선택',source:'사진 출처 보기',note:'선택한 음식 종류의 예시이며 해당 식당의 실제 메뉴와 다를 수 있습니다.',view:'음식 사진 보기'},
  fr:{eyebrow:'Galerie de plats',close:'Fermer la galerie',previous:'Photo précédente',next:'Photo suivante',choose:'Choisir une photo',source:'Voir la source',note:'Ces images illustrent cette cuisine et peuvent ne pas être les plats exacts du restaurant.',view:'Voir les plats'},
  ja:{eyebrow:'料理ギャラリー',close:'写真ギャラリーを閉じる',previous:'前の写真',next:'次の写真',choose:'写真を選ぶ',source:'写真の出典を見る',note:'料理ジャンルのイメージで、店舗の実際のメニューとは異なる場合があります。',view:'料理写真を見る'}
};
const reviewTranslations={
  en:{loading:'Loading Google Maps ratings…',reviews:'ratings',oneReview:'rating',read:'View on Google Maps',unavailable:'Google Maps ratings are not available for this restaurant.'},
  es:{loading:'Cargando valoraciones de Google Maps…',reviews:'valoraciones',oneReview:'valoración',read:'Ver en Google Maps',unavailable:'No hay valoraciones de Google Maps disponibles para este restaurante.'},
  zh:{loading:'正在加载 Google 地图评分…',reviews:'条评分',oneReview:'条评分',read:'在 Google 地图中查看',unavailable:'这家餐厅暂无 Google 地图评分。'},
  ko:{loading:'Google 지도 평점을 불러오는 중…',reviews:'개 평점',oneReview:'개 평점',read:'Google 지도에서 보기',unavailable:'이 식당의 Google 지도 평점을 확인할 수 없습니다.'},
  fr:{loading:'Chargement des notes Google Maps…',reviews:'notes',oneReview:'note',read:'Voir sur Google Maps',unavailable:'Les notes Google Maps ne sont pas disponibles pour ce restaurant.'},
  ja:{loading:'Google マップの評価を読み込み中…',reviews:'件の評価',oneReview:'件の評価',read:'Google マップで見る',unavailable:'このお店のGoogle マップ評価は利用できません。'}
};

let currentLanguage=(()=>{try{return translations[localStorage.getItem('roulette-language')]?localStorage.getItem('roulette-language'):'en';}catch{return'en';}})();
function tr(key,values={}){return Object.entries(values).reduce((text,[name,value])=>text.replaceAll(`{${name}}`,value),translations[currentLanguage][key]||translations.en[key]||key);}
function cuisineLabel(cuisine){return cuisineTranslations[currentLanguage][cuisine.name||cuisine]||cuisine.name||cuisine;}
function setResultTitle(cuisine){const title=$('#result-title'),label=cuisineLabel(cuisine);title.textContent=label;title.classList.toggle('long-title',cuisine.name==='Mediterranean'||[...label].length>10);}

const state={location:null,cuisine:null,restaurants:[],selected:null,map:null,locationMarker:null,markers:new Map(),rotation:0,requestId:0,galleryRestaurant:null,galleryIndex:0};
const cuisinePhotoCache=new Map();
const restaurantGalleryCache=new Map();
const photoOwners=new Map();
const $=(selector)=>document.querySelector(selector);
const locationForm=$('#location-form');
const locationInput=$('#location-input');
const locationStatus=$('#location-status');
const spinButton=$('#spin-button');
const wheel=$('#wheel');
const ramenDialog=$('#ramen-dialog');
const photoGalleryDialog=$('#photo-gallery-dialog');
const languageSelect=$('#language-select');
const NOTIFY_ENDPOINT=window.location.hostname.endsWith('.vercel.app')?'/api/notify':'https://menu-picker-notify.vercel.app/api/notify';
const REVIEW_ENDPOINT=window.location.hostname.endsWith('.vercel.app')?'/api/reviews':'https://menu-picker-notify.vercel.app/api/reviews';
const ROMANIZE_ENDPOINT=window.location.hostname.endsWith('.vercel.app')?'/api/romanize':'https://menu-picker-notify.vercel.app/api/romanize';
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

function restaurantDisplayName(restaurant){
  if(!restaurant)return'';
  const original=String(restaurant.name||'').trim();
  const tags=restaurant.tags||{};
  const normalized=(value)=>String(value||'').trim().toLocaleLowerCase().replace(/[\s’'".,·・_-]+/g,'');
  const differs=(value)=>value&&normalized(value)!==normalized(original);
  const englishName=tags['name:en']||tags['official_name:en']||tags['alt_name:en'];
  const englishAlready=(englishName&&!differs(englishName))||(!differs(englishName)&&/^[\x20-\x7E]+$/.test(original));
  if(englishAlready)return original;
  const languageKey=currentLanguage==='zh'?'zh':currentLanguage;
  const localized=currentLanguage!=='en'&&tags[`name:${languageKey}`];
  const phonetic=[localized,englishName,tags.int_name,tags['name:latin'],tags.romanized_name,tags['short_name:en'],restaurant.generatedPhonetic].find(differs);
  return phonetic?`${original} (${String(phonetic).trim()})`:original;
}

async function hydrateMissingPhoneticNames(restaurants){
  const nonLatinText=/[\u0370-\u052f\u0530-\u08ff\u0900-\u0fff\u1100-\u11ff\u2d00-\u2dff\u3040-\u30ff\u3100-\u318f\u3400-\u9fff\uac00-\ud7af\uf900-\ufaff]/i;
  const missing=restaurants.filter((restaurant)=>nonLatinText.test(restaurant.name)&&!restaurant.generatedPhonetic&&!restaurant.phoneticRequested);
  if(!missing.length)return false;
  missing.forEach((restaurant)=>{restaurant.phoneticRequested=true;});
  let changed=false;
  missing.filter((restaurant)=>/[\uac00-\ud7a3]/.test(restaurant.name)).forEach((restaurant)=>{
    restaurant.generatedPhonetic=romanizeKoreanName(restaurant.name);
    changed=Boolean(restaurant.generatedPhonetic)||changed;
  });
  const remoteNames=missing.filter((restaurant)=>!restaurant.generatedPhonetic);
  if(!remoteNames.length)return changed;
  try{
    const response=await fetch(ROMANIZE_ENDPOINT,{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({restaurants:remoteNames.map((restaurant)=>({
        id:restaurant.id,
        name:restaurant.name,
        lat:restaurant.lat,
        lon:restaurant.lon,
        language:restaurantNameLanguage(restaurant)
      }))})
    });
    if(!response.ok)return changed;
    const data=await response.json();
    remoteNames.forEach((restaurant)=>{
      const phonetic=String(data.names?.[restaurant.id]||'').trim();
      if(!phonetic)return;
      restaurant.generatedPhonetic=phonetic;
      changed=true;
    });
    return changed;
  }catch{return changed;}
}

function romanizeKoreanName(value){
  const initials=['g','kk','n','d','tt','r','m','b','pp','s','ss','','j','jj','ch','k','t','p','h'];
  const vowels=['a','ae','ya','yae','eo','e','yeo','ye','o','wa','wae','oe','yo','u','wo','we','wi','yu','eu','ui','i'];
  const finals=['','k','k','ks','n','nj','nh','t','l','lk','lm','lb','ls','lt','lp','lh','m','p','ps','t','t','ng','t','t','k','t','p','h'];
  const romanized=Array.from(value).map((character)=>{
    const code=character.codePointAt(0)-0xac00;
    if(code<0||code>11171)return character;
    return `${initials[Math.floor(code/588)]}${vowels[Math.floor((code%588)/28)]}${finals[code%28]}`;
  }).join('').replace(/\s+/g,' ').trim();
  return romanized?romanized.charAt(0).toUpperCase()+romanized.slice(1):'';
}

function restaurantNameLanguage(restaurant){
  const name=restaurant.name||'',tags=restaurant.tags||{};
  const taggedLanguages=['ja','zh','ko','ar','he','ru','uk','el','th','hi','bn','ka','hy'];
  const tagged=taggedLanguages.find((language)=>tags[`name:${language}`]===name);
  if(tagged)return tagged;
  if(/[\u3040-\u30ff]/.test(name))return'ja';
  if(/[\uac00-\ud7af\u1100-\u11ff]/.test(name))return'ko';
  if(/[\u0600-\u06ff]/.test(name))return'ar';
  if(/[\u0590-\u05ff]/.test(name))return'he';
  if(/[\u0400-\u052f]/.test(name))return'ru';
  if(/[\u0370-\u03ff]/.test(name))return'el';
  if(/[\u0e00-\u0e7f]/.test(name))return'th';
  return'';
}

function applyLanguage(persist=true){
  document.documentElement.lang=currentLanguage==='zh'?'zh-CN':currentLanguage;
  languageSelect.value=currentLanguage;
  $('#header-tagline').textContent=tr('tagline');
  $('.intro .eyebrow').textContent=tr('intro');
  if(currentLanguage==='ko'){
    const [name,...questionParts]=tr('question').split(',');
    $('#wheel-title').innerHTML=`${escapeHtml(name)}, <span class="korean-question">${escapeHtml(questionParts.join(',').trim())} <em>${escapeHtml(tr('eating'))}</em></span>`;
  }else $('#wheel-title').innerHTML=`${escapeHtml(tr('question'))} <em>${escapeHtml(tr('eating'))}</em>`;
  $('label[for="location-input"]').textContent=tr('deliveryLocation');
  locationInput.placeholder=tr('placeholder');
  $('#location-form button[type="submit"]').textContent=tr('setLocation');
  $('#use-my-location').textContent=tr('useLocation');
  wheel.setAttribute('aria-label',tr('wheelAria'));
  wheel.querySelectorAll('span').forEach((label,index)=>{label.textContent=cuisineLabel(cuisines[index]);});
  $('.spin-button span').textContent=tr('spin');
  $('.spin-button small').textContent=tr('forDinner');
  $('.result-header .eyebrow').textContent=tr('wheelChose');
  $('#new-round').textContent=tr('newRound');
  $('#restaurant-map').setAttribute('aria-label',tr('mapAria'));
  $('#previous-place').setAttribute('aria-label',tr('previous'));
  $('#next-place').setAttribute('aria-label',tr('next'));
  $('#map-loading p').textContent=tr('looking');
  $('#place-details .eyebrow').textContent=tr('contender');
  $('#select-place').textContent=tr('selectPlace');
  $('#alerted-message .eyebrow').textContent=tr('decided');
  $('#notification-retry').textContent=tr('retry');
  $('.source-note').textContent=tr('source');
  $('.photo-note').textContent=photoNotes[currentLanguage]||photoNotes.en;
  $('#ramen-close').setAttribute('aria-label',tr('close'));
  $('.ramen-dialog .eyebrow').textContent=tr('japaneseAgain');
  $('#ramen-title').textContent=tr('noRamen');
  $('.ramen-dialog>p:not(.eyebrow)').textContent=tr('ramenBody');
  $('#ramen-continue').textContent=tr('ramenContinue');
  const galleryText=galleryTranslations[currentLanguage]||galleryTranslations.en;
  $('#photo-gallery-eyebrow').textContent=galleryText.eyebrow;
  $('#photo-gallery-close').setAttribute('aria-label',galleryText.close);
  $('#photo-gallery-previous').setAttribute('aria-label',galleryText.previous);
  $('#photo-gallery-next').setAttribute('aria-label',galleryText.next);
  $('#photo-gallery-thumbnails').setAttribute('aria-label',galleryText.choose);
  $('#photo-gallery-source').textContent=galleryText.source;
  $('#photo-gallery-note').textContent=galleryText.note;
  if(photoGalleryDialog.open&&state.galleryRestaurant)renderGalleryPhoto();
  if(!state.location)locationStatus.textContent=tr('setThenSpin');
  else if($('#map-screen').hidden)locationStatus.textContent=tr('readyNear',{place:state.location.label.split(',').slice(0,2).join(',')});
  if(!state.selected){$('#place-name').textContent=tr('choosePlace');$('#place-description').textContent=tr('tapDetails');}
  if(state.cuisine){
    setResultTitle(state.cuisine);
    $('#result-subtitle').textContent=$('#map-loading').hidden?(state.restaurants.length?tr('nearbyPlace',{count:state.restaurants.length,places:tr(state.restaurants.length===1?'place':'places'),cuisine:cuisineLabel(state.cuisine).toLowerCase()}):tr('noMatching')):tr('findingMore');
    renderPlaces();
    if(state.selected)renderPlaceDetails(state.selected);
    refreshMarkerLabels();
  }else $('#result-subtitle').textContent=tr('findingRestaurants');
  if($('#place-sidebar').classList.contains('confirmed')&&$('#notification-icon').textContent==='✓'){$('#notification-title').textContent=tr('notified');$('#alerted-place').textContent=tr('planTonight',{name:restaurantDisplayName(state.selected)});}
  if(persist){try{localStorage.setItem('roulette-language',currentLanguage);}catch{/* The picker works without storage. */}}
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
  $('#use-my-location').textContent=tr('useLocation');
  locationStatus.classList.remove('error');
  locationStatus.textContent=tr('readyNear',{place:location.label.split(',').slice(0,2).join(',')});
}

async function useApproximateLocation(){
  locationStatus.textContent=tr('usingApproximate');
  const response=await fetch('https://ipin.pw/api/me',{headers:{Accept:'application/json'}});
  if(!response.ok)throw new Error(tr('approximateUnavailable'));
  const result=await response.json();
  if(!Number.isFinite(result.lat)||!Number.isFinite(result.lon))throw new Error(tr('approximateUnavailable'));
  setLocation({lat:Number(result.lat),lon:Number(result.lon),label:[result.city,result.state||result.country].filter(Boolean).join(', ')||tr('yourArea')});
  locationStatus.textContent=tr('preciseUnavailable',{place:[result.city,result.state].filter(Boolean).join(', ')||tr('yourArea')});
}

async function geocode(query){
  const key=`roulette-location:${query.trim().toLowerCase()}`;
  const cached=cacheRead(key,30*24*60*60*1000);
  if(cached)return cached;
  const url=new URL('https://nominatim.openstreetmap.org/search');
  url.search=new URLSearchParams({format:'jsonv2',limit:'1',q:query});
  const response=await fetch(url,{headers:{Accept:'application/json'}});
  if(!response.ok)throw new Error(tr('locationUnavailable'));
  const results=await response.json();
  if(!results.length)throw new Error(tr('locationNotFound'));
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
  const key=`roulette-restaurants-v3:${location.lat.toFixed(3)}:${location.lon.toFixed(3)}:${cuisine.name}`;
  const cached=cacheRead(key,30*60*1000);
  if(cached)return cached;
  const query=`[out:json][timeout:25];
    nwr(around:15000,${location.lat},${location.lon})["amenity"~"^(restaurant|fast_food|cafe)$"]["cuisine"~"${cuisine.regex}",i];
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
  if(!data?.elements)throw new Error(tr('mapBusy'));
  const seen=new Set();
  const restaurants=data.elements.map((element)=>{
    const lat=element.lat??element.center?.lat,lon=element.lon??element.center?.lon,tags=element.tags||{};
    if(!lat||!lon||!tags.name)return null;
    const identity=`${tags.name.toLowerCase()}:${Number(lat).toFixed(4)}:${Number(lon).toFixed(4)}`;
    if(seen.has(identity))return null;
    seen.add(identity);
    return{id:`${element.type}-${element.id}`,name:tags.name,lat:Number(lat),lon:Number(lon),tags,distance:distanceKm(location.lat,location.lon,Number(lat),Number(lon))};
  }).filter(Boolean).sort((a,b)=>a.distance-b.distance).slice(0,60);
  cacheWrite(key,restaurants);
  return restaurants;
}

async function hydrateCuisineFoodPhotos(restaurants,cuisine){
  if(!restaurants.length)return false;
  const searchTerms={Pizza:'pizza food dish',Japanese:'Japanese food sushi ramen',Mexican:'Mexican food tacos',Indian:'Indian food curry',Thai:'Thai food dish',Chinese:'Chinese food dumplings',Burgers:'hamburger food dish',Mediterranean:'Mediterranean food mezze'};
  const region=state.location?`${state.location.lat.toFixed(1)}:${state.location.lon.toFixed(1)}`:'global';
  const cacheKey=`${cuisine.name}:${region}`;
  let photos=cuisinePhotoCache.get(cacheKey);
  if(!photos){
    try{
      const requestedPhotos=80;
      const pageCount=Math.ceil(requestedPhotos/20);
      const stableHash=(value)=>{let hash=2166136261;for(const character of value){hash^=character.codePointAt(0);hash=Math.imul(hash,16777619);}return hash>>>0;};
      const loadPages=async(startPage)=>{
        const loaded=[];
        for(let offset=0;offset<pageCount;offset+=1){
          const page=startPage+offset;
          const url=new URL('https://api.openverse.org/v1/images/');
          url.search=new URLSearchParams({q:searchTerms[cuisine.name]||`${cuisine.name} food dish`,page_size:'20',page:String(page),license_type:'commercial'});
          const response=await fetch(url);
          if(!response.ok)return offset?loaded:null;
          const data=await response.json();
          loaded.push(...(data.results||[]));
          if(page>=Number(data.page_count||page))break;
        }
        return loaded;
      };
      const regionalStart=1+stableHash(cacheKey)%100;
      const results=await loadPages(regionalStart)||await loadPages(1);
      if(!results)return false;
      const excluded=/\b(logo|icon|map|flag|diagram|chart|sign|building|exterior|interior|restaurant)\b/i;
      const seenPhotos=new Set();
      photos=results.filter((image)=>{
        if(!image.thumbnail||!image.foreign_landing_url||excluded.test(image.title||''))return false;
        const identities=[image.id,image.url,image.thumbnail,image.foreign_landing_url].filter(Boolean).map(String);
        if(identities.some((identity)=>seenPhotos.has(identity)))return false;
        identities.forEach((identity)=>seenPhotos.add(identity));
        return true;
      }).map((image)=>({keys:[image.id,image.url,image.thumbnail,image.foreign_landing_url].filter(Boolean).map(String),url:image.thumbnail,source:image.foreign_landing_url,label:`${image.creator||'Food photo'} · ${(image.license||'CC').toUpperCase()}`,title:image.title||'Cuisine food photo'})).slice(0,requestedPhotos);
      cuisinePhotoCache.set(cacheKey,photos);
    }catch{return false;}
  }
  if(!photos.length)return false;
  restaurants.forEach((restaurant)=>{
    restaurant.gallery=(restaurantGalleryCache.get(restaurant.id)||[]).slice();
    restaurant.photo=restaurant.gallery[0]||null;
  });
  const unassigned=restaurants.filter((restaurant)=>!restaurantGalleryCache.has(restaurant.id));
  if(!unassigned.length)return true;
  const available=photos.filter((photo)=>photo.keys.every((key)=>!photoOwners.has(key)));
  available.forEach((photo,index)=>{
    const restaurant=unassigned[index%unassigned.length];
    if(restaurant.gallery.length<5)restaurant.gallery.push(photo);
  });
  unassigned.forEach((restaurant)=>{
    restaurant.photo=restaurant.gallery[0]||null;
    restaurantGalleryCache.set(restaurant.id,restaurant.gallery.slice());
    restaurant.gallery.forEach((photo)=>photo.keys.forEach((key)=>photoOwners.set(key,restaurant.id)));
  });
  return true;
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

function fitPlaceName(placeName){
  const details=placeName.closest('.place-details');
  placeName.style.removeProperty('font-size');
  placeName.classList.remove('fitted-name');
  details?.classList.remove('compact-name');
  const compactHeight=window.matchMedia('(max-width: 650px)').matches?64:56;
  const startingSize=parseFloat(getComputedStyle(placeName).fontSize);
  if(placeName.scrollHeight<=compactHeight)return;
  placeName.classList.add('fitted-name');
  details?.classList.add('compact-name');
  let low=16,high=startingSize;
  for(let step=0;step<8;step+=1){
    const size=(low+high)/2;
    placeName.style.fontSize=`${size}px`;
    if(placeName.scrollHeight>compactHeight)high=size;
    else low=size;
  }
  placeName.style.fontSize=`${low}px`;
}

function restaurantGallery(restaurant){
  if(Array.isArray(restaurant?.gallery)&&restaurant.gallery.length)return restaurant.gallery;
  return restaurant?.photo?[restaurant.photo]:[];
}

function renderGalleryPhoto(){
  const restaurant=state.galleryRestaurant;
  const gallery=restaurantGallery(restaurant);
  if(!restaurant||!gallery.length)return;
  state.galleryIndex=(state.galleryIndex+gallery.length)%gallery.length;
  const photo=gallery[state.galleryIndex];
  $('#photo-gallery-title').textContent=restaurantDisplayName(restaurant);
  const image=$('#photo-gallery-image');
  image.src=photo.url;
  image.alt=`${restaurantDisplayName(restaurant)}: ${photo.title||cuisineLabel(state.cuisine)}`;
  $('#photo-gallery-count').textContent=`${state.galleryIndex+1} / ${gallery.length}`;
  const source=$('#photo-gallery-source');
  source.href=photo.source;
  source.textContent=`${photo.label} · ${(galleryTranslations[currentLanguage]||galleryTranslations.en).source}`;
  source.title=photo.title||photo.label;
  $('#photo-gallery-thumbnails').innerHTML=gallery.map((item,index)=>`<button type="button" data-gallery-index="${index}" class="${index===state.galleryIndex?'active':''}" aria-label="${escapeHtml((galleryTranslations[currentLanguage]||galleryTranslations.en).choose)} ${index+1}"${index===state.galleryIndex?' aria-current="true"':''}><img src="${escapeHtml(item.url)}" alt="" loading="lazy"></button>`).join('');
  $('#photo-gallery-previous').disabled=gallery.length<2;
  $('#photo-gallery-next').disabled=gallery.length<2;
}

function openPhotoGallery(restaurant=state.selected,startIndex=0){
  const gallery=restaurantGallery(restaurant);
  if(!restaurant||!gallery.length)return;
  state.galleryRestaurant=restaurant;
  state.galleryIndex=Math.max(0,Math.min(startIndex,gallery.length-1));
  $('#photo-gallery-title').textContent=restaurantDisplayName(restaurant);
  renderGalleryPhoto();
  if(typeof photoGalleryDialog.showModal==='function')photoGalleryDialog.showModal();
  else photoGalleryDialog.setAttribute('open','');
}

function closePhotoGallery(){
  if(typeof photoGalleryDialog.close==='function'&&photoGalleryDialog.open)photoGalleryDialog.close();
  else photoGalleryDialog.removeAttribute('open');
}

function cycleGallery(direction){
  const gallery=restaurantGallery(state.galleryRestaurant);
  if(gallery.length<2)return;
  state.galleryIndex=(state.galleryIndex+direction+gallery.length)%gallery.length;
  renderGalleryPhoto();
}

let galleryTouchStart=null;
function startGallerySwipe(event){
  if(event.touches.length!==1){galleryTouchStart=null;return;}
  galleryTouchStart={x:event.touches[0].clientX,y:event.touches[0].clientY};
}

function finishGallerySwipe(event){
  if(!galleryTouchStart||!event.changedTouches.length)return;
  const dx=event.changedTouches[0].clientX-galleryTouchStart.x;
  const dy=event.changedTouches[0].clientY-galleryTouchStart.y;
  galleryTouchStart=null;
  if(Math.abs(dx)<45||Math.abs(dx)<=Math.abs(dy)*1.15)return;
  cycleGallery(dx<0?1:-1);
}

function renderReviewSummary(restaurant){
  const summary=$('#review-summary'),score=$('.review-score'),status=$('#review-status'),link=$('#review-link');
  const text=reviewTranslations[currentLanguage]||reviewTranslations.en;
  summary.hidden=false;
  summary.classList.toggle('loading',restaurant.reviewState==='loading');
  summary.classList.toggle('unavailable',restaurant.reviewState==='unavailable');
  if(restaurant.reviewState==='loading'){
    score.hidden=true;link.hidden=true;status.hidden=false;status.textContent=text.loading;
    return;
  }
  if(!restaurant.review){
    score.hidden=true;link.hidden=true;status.hidden=false;status.textContent=text.unavailable;
    return;
  }
  const locale=currentLanguage==='zh'?'zh-CN':currentLanguage;
  const count=restaurant.review.count;
  $('#review-rating').textContent=restaurant.review.rating.toFixed(1);
  $('#review-count').textContent=`(${new Intl.NumberFormat(locale).format(count)} ${count===1?text.oneReview:text.reviews})`;
  score.hidden=false;status.hidden=true;
  link.href=restaurant.review.url;
  link.textContent=text.read;
  link.hidden=false;
  summary.setAttribute('aria-label',`${restaurant.review.rating.toFixed(1)} out of 5, ${count} ${count===1?text.oneReview:text.reviews}`);
}

async function loadRestaurantReview(restaurant){
  if(!restaurant||restaurant.reviewState==='loaded'||restaurant.reviewState==='unavailable'||restaurant.reviewPromise)return;
  restaurant.reviewState='loading';
  if(state.selected?.id===restaurant.id)renderReviewSummary(restaurant);
  restaurant.reviewPromise=(async()=>{
    try{
      const response=await fetch(REVIEW_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:restaurant.name,lat:restaurant.lat,lon:restaurant.lon})});
      const data=await response.json().catch(()=>({}));
      if(!response.ok||!Number.isFinite(data.rating)||!Number.isFinite(data.count)||!data.url)throw new Error(data.error||'Reviews unavailable');
      restaurant.review={rating:Math.max(0,Math.min(5,data.rating)),count:Math.max(0,Math.round(data.count)),url:data.url,provider:data.provider||'Google Maps'};
      restaurant.reviewState='loaded';
    }catch{restaurant.review=null;restaurant.reviewState='unavailable';}
    finally{
      restaurant.reviewPromise=null;
      if(state.selected?.id===restaurant.id)renderReviewSummary(restaurant);
      renderPlaces();
    }
  })();
}

function renderPlaceDetails(restaurant){
  const tags=restaurant.tags;
  const address=[[tags['addr:housenumber'],tags['addr:street']].filter(Boolean).join(' '),tags['addr:city']].filter(Boolean).join(', ');
  const cuisine=tags.cuisine?tags.cuisine.replaceAll(';',' · ').replaceAll('_',' '):cuisineLabel(state.cuisine);
  const placeName=$('#place-name');
  placeName.textContent=restaurantDisplayName(restaurant);
  fitPlaceName(placeName);
  document.fonts?.ready.then(()=>fitPlaceName(placeName));
  $('#place-description').textContent=address||tr('nearbyServing',{cuisine});
  if(restaurant.reviewState)renderReviewSummary(restaurant);
  else loadRestaurantReview(restaurant);
  const deliveryStatus=tags.delivery==='only'?tr('deliveryOnly'):tags.delivery==='yes'?tr('available'):tr('confirm');
  const details=[[tr('cuisine'),cuisine],[tr('distance'),tr('kmAway',{distance:restaurant.distance.toFixed(1)})],[tr('delivery'),deliveryStatus],tags.opening_hours&&[tr('hours'),tags.opening_hours]].filter(Boolean);
  $('#place-meta').innerHTML=details.map(([label,value])=>`<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join('');
  $('#select-place').disabled=false;
}

function revealPlaceCard(restaurantId){
  const places=$('#places');
  const card=places.querySelector(`[data-place="${CSS.escape(restaurantId)}"]`);
  if(!card)return;
  const placesRect=places.getBoundingClientRect();
  const cardRect=card.getBoundingClientRect();
  const centeredLeft=places.scrollLeft+(cardRect.left-placesRect.left)-(placesRect.width-cardRect.width)/2;
  places.scrollTo({left:Math.max(0,centeredLeft),behavior:'smooth'});
}

function selectPlace(restaurant){
  state.selected=restaurant;
  $('#place-sidebar').classList.remove('confirmed');
  $('#alerted-message').setAttribute('aria-hidden','true');
  document.querySelectorAll('[data-place]').forEach((card)=>{
    const isActive=card.dataset.place===restaurant.id;
    card.classList.toggle('active',isActive);
    if(isActive)card.setAttribute('aria-current','true');
    else card.removeAttribute('aria-current');
  });
  revealPlaceCard(restaurant.id);
  state.restaurants.forEach((item,index)=>state.markers.get(item.id)?.setIcon(mapIcon(index+1,item.id===restaurant.id?'selected':'place')));
  state.map.flyTo([restaurant.lat,restaurant.lon],16,{duration:.7});
  state.markers.get(restaurant.id)?.openPopup();
  renderPlaceDetails(restaurant);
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
  const selectedName=restaurantDisplayName(state.selected);
  $('#notification-icon').textContent='…';
  $('#notification-title').textContent=tr('notifying');
  $('#alerted-place').textContent=tr('planTonight',{name:selectedName});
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
    $('#notification-title').textContent=tr('notified');
  }catch(error){
    $('#notification-icon').textContent='!';
    $('#notification-title').textContent=tr('saved');
    $('#alerted-place').textContent=tr('notifyFailed',{name:selectedName,error:error.message});
    $('#notification-retry').hidden=false;
  }finally{notificationPending=false;}
}

function renderMap(){
  initMap();
  if(state.locationMarker)state.locationMarker.remove();
  state.markers.forEach((marker)=>marker.remove());state.markers.clear();
  state.locationMarker=L.marker([state.location.lat,state.location.lon],{icon:mapIcon('⌂','home'),zIndexOffset:1000}).addTo(state.map).bindPopup(tr('yourLocation'));
  const bounds=L.latLngBounds([[state.location.lat,state.location.lon]]);
  state.restaurants.forEach((restaurant,index)=>{
    const marker=L.marker([restaurant.lat,restaurant.lon],{icon:mapIcon(index+1)}).addTo(state.map).bindPopup(markerPopupContent(restaurant));
    marker.on('click',()=>selectPlace(restaurant));
    state.markers.set(restaurant.id,marker);bounds.extend([restaurant.lat,restaurant.lon]);
  });
  state.map.fitBounds(bounds.pad(.14),{maxZoom:15});
  setTimeout(()=>state.map.invalidateSize(),100);
}

function markerPopupContent(restaurant){
  const markerCuisine=restaurant.tags.cuisine?.replaceAll(';',' · ')||cuisineLabel(state.cuisine);
  const galleryLabel=(galleryTranslations[currentLanguage]||galleryTranslations.en).view;
  const photo=restaurant.photo?`<button class="map-popup-photo" type="button" data-popup-gallery="${escapeHtml(restaurant.id)}" aria-label="${escapeHtml(`${galleryLabel}: ${restaurantDisplayName(restaurant)}`)}"><img src="${escapeHtml(restaurant.photo.url)}" alt="" loading="lazy"></button>`:'';
  return `${photo}<strong>${escapeHtml(restaurantDisplayName(restaurant))}</strong><br>${escapeHtml(markerCuisine)}<br>${escapeHtml(tr('kmAway',{distance:restaurant.distance.toFixed(1)}))}`;
}

function refreshMarkerLabels(){
  if(!state.map)return;
  state.restaurants.forEach((restaurant)=>{
    const marker=state.markers.get(restaurant.id);
    if(!marker)return;
    marker.setPopupContent(markerPopupContent(restaurant));
  });
}

function restaurantReviewLabel(restaurant){
  if(!restaurant.review)return'';
  const locale=currentLanguage==='zh'?'zh-CN':currentLanguage;
  const text=reviewTranslations[currentLanguage]||reviewTranslations.en;
  const count=restaurant.review.count;
  return `★ ${restaurant.review.rating.toFixed(1)} · ${new Intl.NumberFormat(locale).format(count)} ${count===1?text.oneReview:text.reviews}`;
}

function renderPlaces(){
  const places=$('#places');
  if(!state.restaurants.length){
    places.innerHTML=`<p>${escapeHtml(tr('noTagged'))}</p>`;
    updateMapArrows();
    return;
  }
  places.innerHTML=state.restaurants.map((restaurant,index)=>{const delivery=restaurant.tags.delivery==='yes'||restaurant.tags.delivery==='only'?tr('deliveryShort'):tr('checkDelivery');const cuisine=restaurant.tags.cuisine?.replaceAll(';',' · ')||cuisineLabel(state.cuisine);const active=restaurant.id===state.selected?.id?' active':'';const galleryLabel=(galleryTranslations[currentLanguage]||galleryTranslations.en).view;const displayName=restaurantDisplayName(restaurant);const photo=restaurant.photo?`<img class="place-card-photo" data-open-gallery src="${escapeHtml(restaurant.photo.url)}" alt="${escapeHtml(`${galleryLabel}: ${displayName}`)}" loading="lazy">`:'';const rating=restaurantReviewLabel(restaurant);return `<button class="place-card${active}" type="button" data-place="${restaurant.id}">${photo}<strong>${index+1}. ${escapeHtml(displayName)}</strong>${rating?`<span class="place-card-rating">${escapeHtml(rating)}</span>`:''}<span>${escapeHtml(tr('kmAway',{distance:restaurant.distance.toFixed(1)}))} · ${escapeHtml(cuisine)} · ${escapeHtml(delivery)}</span></button>`;}).join('');
  updateMapArrows();
}

async function showCuisine(cuisine){
  const requestId=++state.requestId;
  state.cuisine=cuisine;
  setResultTitle(cuisine);
  $('#result-subtitle').textContent=tr('findingMore');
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
    hydrateMissingPhoneticNames(restaurants).then((changed)=>{
      if(!changed||requestId!==state.requestId)return;
      const previousScroll=$('#places').scrollLeft;
      renderPlaces();
      $('#places').scrollLeft=previousScroll;
      refreshMarkerLabels();
      if(state.selected)renderPlaceDetails(state.selected);
      if(state.galleryRestaurant)renderGalleryPhoto();
    });
    hydrateCuisineFoodPhotos(restaurants,cuisine).then((changed)=>{
      if(!changed||requestId!==state.requestId)return;
      const previousScroll=$('#places').scrollLeft;
      renderPlaces();
      $('#places').scrollLeft=previousScroll;
      refreshMarkerLabels();
      if(state.selected)renderPlaceDetails(state.selected);
    });
    $('#result-subtitle').textContent=restaurants.length?tr('nearbyPlace',{count:restaurants.length,places:tr(restaurants.length===1?'place':'places'),cuisine:cuisineLabel(cuisine).toLowerCase()}):tr('noMatching');
  }catch(error){
    if(requestId!==state.requestId)return;
    state.restaurants=[];
    $('#result-subtitle').textContent=error.message;
    $('#places').innerHTML=`<p>${escapeHtml(tr('nothing'))}</p>`;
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
  locationStatus.classList.remove('error');locationStatus.textContent=tr('findingLocation');spinButton.disabled=true;
  try{setLocation(await geocode(query));}
  catch(error){locationStatus.classList.add('error');locationStatus.textContent=error.message;}
});

$('#use-my-location').addEventListener('click',async()=>{
  const button=$('#use-my-location');
  locationStatus.classList.remove('error');locationStatus.textContent=tr('gettingLocation');spinButton.disabled=true;button.disabled=true;button.textContent=tr('locating');
  const fallback=async()=>{
    try{await useApproximateLocation();}
    catch(error){button.disabled=false;button.textContent=tr('useLocation');locationStatus.classList.add('error');locationStatus.textContent=error.message;}
  };
  if(!navigator.geolocation){await fallback();return;}
  navigator.geolocation.getCurrentPosition(
    ({coords})=>setLocation({lat:coords.latitude,lon:coords.longitude,label:tr('yourLocation')}),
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

$('#restaurant-map').addEventListener('click',(event)=>{
  const trigger=event.target.closest('[data-popup-gallery]');
  if(!trigger)return;
  const restaurant=state.restaurants.find((item)=>item.id===trigger.dataset.popupGallery);
  if(restaurant)openPhotoGallery(restaurant);
});

$('#places').addEventListener('click',(event)=>{
  const card=event.target.closest('[data-place]');
  if(card){
    const restaurant=state.restaurants.find((item)=>item.id===card.dataset.place);
    if(event.target.closest('[data-open-gallery]')){event.preventDefault();openPhotoGallery(restaurant);return;}
    if(restaurant)selectPlace(restaurant);
  }
});
$('#places').addEventListener('error',(event)=>{if(event.target.classList?.contains('place-card-photo'))event.target.hidden=true;},true);

$('#photo-gallery-close').addEventListener('click',closePhotoGallery);
$('#photo-gallery-previous').addEventListener('click',()=>cycleGallery(-1));
$('#photo-gallery-next').addEventListener('click',()=>cycleGallery(1));
$('#photo-gallery-image').addEventListener('touchstart',startGallerySwipe,{passive:true});
$('#photo-gallery-image').addEventListener('touchend',finishGallerySwipe,{passive:true});
$('#photo-gallery-image').addEventListener('touchcancel',()=>{galleryTouchStart=null;},{passive:true});
$('#photo-gallery-thumbnails').addEventListener('click',(event)=>{const button=event.target.closest('[data-gallery-index]');if(button){state.galleryIndex=Number(button.dataset.galleryIndex);renderGalleryPhoto();}});
photoGalleryDialog.addEventListener('click',(event)=>{if(event.target===photoGalleryDialog)closePhotoGallery();});
photoGalleryDialog.addEventListener('keydown',(event)=>{if(event.key==='ArrowLeft')cycleGallery(-1);if(event.key==='ArrowRight')cycleGallery(1);});

$('#previous-place').addEventListener('click',()=>cyclePlace(-1));
$('#next-place').addEventListener('click',()=>cyclePlace(1));

$('#select-place').addEventListener('click',notifyTJ);
$('#notification-retry').addEventListener('click',notifyTJ);
languageSelect.addEventListener('change',()=>{currentLanguage=languageSelect.value;applyLanguage();});
let placeNameResizeTimer;
window.addEventListener('resize',()=>{
  clearTimeout(placeNameResizeTimer);
  placeNameResizeTimer=setTimeout(()=>{if(state.selected)fitPlaceName($('#place-name'));},120);
});
applyLanguage(false);
