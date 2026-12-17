// ===== اللغات =====
let currentLang = localStorage.getItem('darpro-lang') || 'ar';
const translations = {
  ar: {
    site_title:"دار برو ماركت - بيع واشترِ أرضك ومنزلك وأثاثك", logo_sub:"بيع واشترِ",
    nav_all:"الكل", nav_land:"🌍 أراضٍ", nav_house:"🏠 منازل وفيلات", nav_furniture:"🛋️ أثاث",
    btn_sell_top:"+ 🏷️ أريد أن أبيع", hero_title:"بِع واشترِ منزلك وأرضك وأثاثك", hero_sub:"أول سوق عقاري في المغرب - أراضٍ، منازل، وأثاث",
    search_ph:"🔍 ابحث عن: فيلا في مراكش، أرض في الدار البيضاء، صالون...",
    all_cities:"جميع المدن", all_prices:"جميع الأسعار", price1:"أقل من 5000 درهم", price2:"5000 - 100000 درهم", price3:"100 ألف - 1 مليون درهم", price4:"أكثر من 1 مليون درهم",
    btn_search:"بحث", btn_sell_big:"🏷️ هل تريد بيع أرض / منزل / أثاث؟ اضغط هنا - مجاناً", sell_note:"سيظهر إعلانك تلقائياً للأشخاص الذين يريدون الشراء 👇",
    cat_land:"🌍 أراضٍ", cat_house:"🏠 منازل وفيلات", cat_furniture:"🛋️ أثاث", fav:"❤️ مفضلتي",
    stat_ads:"إعلان", stat_sellers:"بائع", stat_cities:"مدن في كل المغرب",
    all_listings:"جميع الإعلانات", empty_title:"لم نجد أي إعلان", empty_sub:"جرّب مدينة أخرى أو سعراً آخر",
    how1_t:"1. انشر إعلانك", how1_d:"صوّر ما تريد بيعه، ضع السعر، وانشر في دقيقتين مجاناً.",
    how2_t:"2. أجب الناس", how2_d:"سيتواصل معك المشترون مباشرة على واتساب.",
    how3_t:"3. بِع", how3_d:"اتفق مع المشتري وبِع بدون وسيط وبدون عمولة.",
    cta_title:"عندك منزل أو أرض أو أثاث تريد بيعه؟", cta_sub:"انشره الآن مجاناً ودع آلاف الناس يرونه", cta_btn:"🏷️ انشر إعلاني الآن - مجاناً",
    footer_slogan:"من الأرض حتى المفتاح", footer_wa:"💬 تواصل معنا على واتساب", footer_rights:"© 2026 دار برو ماركت المغرب. جميع الحقوق محفوظة.",
    detail_wa:"💬 تحدث مع البائع على واتساب", detail_warn:"⚠️ نصيحة: لا ترسل أي مبلغ حتى ترى العقار بعينيك وتتأكد من الأوراق.",
    pub_title:"🏷️ ماذا تريد أن تبيع؟", pub_sub:"املأ المعلومات وسيظهر إعلانك الآن في الموقع",
    pub_what:"ماذا تبيع؟ *", pub_land:"🌍 أرض", pub_house:"🏠 منزل / فيلا / شقة", pub_furniture:"🛋️ أثاث",
    pub_title_label:"عنوان إعلانك *", pub_title_ph:"مثال: فيلا 220م² في مراكش / صالون مغربي جديد / أرض 300م² في بوسكورة",
    pub_price:"السعر الذي تريد البيع به (درهم) *", pub_price_ph:"مثال: 1250000", pub_city:"المدينة *",
    pub_area:"المساحة / القياس", pub_area_ph:"مثال: 220 م²", pub_district:"الحي", pub_district_ph:"مثال: كليز، المعاريف...",
    pub_rooms:"عدد الغرف", pub_bath:"الحمامات", state_new:"جديد", state_used:"مستعمل نظيف", state_renov:"يحتاج إصلاح",
    pub_photos:"صور ما تريد بيعه 📸", pub_link:"أو ضع رابط صورة (اختياري)", pub_phone:"رقم واتساب الخاص بك *", pub_phone_ph:"مثال: 0612345678",
    pub_desc:"الوصف - أعطِ كل التفاصيل", pub_desc_ph:"وصف: هل الأوراق كاملة؟ هل هو مفروش؟ لماذا تبيع؟ ...",
    pub_premium:"⭐ أريد أن يظهر إعلاني أولاً - مميز 99 درهم / أسبوع", pub_submit:"✅ انشر إعلاني الآن - يظهر في الموقع", pub_note:"بالضغط على نشر، سيظهر إعلانك تلقائياً في الصفحة الرئيسية",
    view:"شاهد ←", premium:"⭐ مميز", currency:"درهم", fav_title:"❤️ مفضلتي", alert_published:"✅ تم! تم نشر إعلانك في الموقع والناس الآن يرونه!"
  },
  fr: {
    site_title:"DarPro Market - Achetez & Vendez votre terrain, maison et meubles", logo_sub:"Achetez & Vendez",
    nav_all:"Tous", nav_land:"🌍 Terrains", nav_house:"🏠 Maisons & Villas", nav_furniture:"🛋️ Meubles",
    btn_sell_top:"+ 🏷️ Je veux vendre", hero_title:"Achetez & Vendez votre maison, terrain et meubles", hero_sub:"Le premier souk immobilier au Maroc - Terrains, Maisons & Meubles",
    search_ph:"🔍 Chercher: villa Marrakech, terrain Casa, salon...",
    all_cities:"Toutes les villes", all_prices:"Tous les prix", price1:"Moins de 5 000 MAD", price2:"5 000 - 100 000 MAD", price3:"100k - 1M MAD", price4:"Plus de 1M MAD",
    btn_search:"Rechercher", btn_sell_big:"🏷️ Vous voulez vendre terrain / maison / meuble ? Cliquez ici - Gratuit", sell_note:"Votre annonce apparaîtra automatiquement aux acheteurs 👇",
    cat_land:"🌍 Terrains", cat_house:"🏠 Maisons & Villas", cat_furniture:"🛋️ Meubles", fav:"❤️ Mes favoris",
    stat_ads:"Annonces", stat_sellers:"Vendeurs", stat_cities:"Villes partout au Maroc",
    all_listings:"Toutes les annonces", empty_title:"Aucune annonce trouvée", empty_sub:"Essayez une autre ville ou un autre prix",
    how1_t:"1. Publiez", how1_d:"Prenez des photos, mettez le prix et publiez en 2 minutes, gratuitement.",
    how2_t:"2. Répondez", how2_d:"Les acheteurs vous contactent directement sur WhatsApp.",
    how3_t:"3. Vendez", how3_d:"Négociez et vendez sans intermédiaire, sans commission.",
    cta_title:"Vous avez une maison, un terrain ou un meuble à vendre ?", cta_sub:"Publiez-le maintenant gratuitement et laissez des milliers de personnes le voir", cta_btn:"🏷️ Publier mon annonce - Gratuit",
    footer_slogan:"De la terre à la clé", footer_wa:"💬 Contactez-nous sur WhatsApp", footer_rights:"© 2026 DarPro Market Maroc. Tous droits réservés.",
    detail_wa:"💬 Contacter le vendeur sur WhatsApp", detail_warn:"⚠️ Conseil: Ne payez jamais avant de voir le bien et de vérifier les papiers.",
    pub_title:"🏷️ Que voulez-vous vendre ?", pub_sub:"Remplissez les infos et votre annonce apparaîtra maintenant",
    pub_what:"Que vendez-vous ? *", pub_land:"🌍 Terrain", pub_house:"🏠 Maison / Villa / Appartement", pub_furniture:"🛋️ Meuble",
    pub_title_label:"Titre de votre annonce *", pub_title_ph:"Ex: Villa 220m² à Marrakech / Salon marocain neuf / Terrain 300m² à Bouskoura",
    pub_price:"Prix de vente (MAD) *", pub_price_ph:"Ex: 1250000", pub_city:"Ville *",
    pub_area:"Surface", pub_area_ph:"Ex: 220 m²", pub_district:"Quartier", pub_district_ph:"Ex: Gueliz, Maarif...",
    pub_rooms:"Nombre de chambres", pub_bath:"Salles de bain", state_new:"Neuf", state_used:"Très bon état", state_renov:"À rénover",
    pub_photos:"Photos de ce que vous vendez 📸", pub_link:"Ou collez un lien photo (optionnel)", pub_phone:"Votre WhatsApp *", pub_phone_ph:"Ex: 0612345678",
    pub_desc:"Description - Donnez tous les détails", pub_desc_ph:"Description: papiers complets ? meublé ? pourquoi vous vendez ? ...",
    pub_premium:"⭐ Je veux que mon annonce apparaisse en premier - Premium 99 MAD / semaine", pub_submit:"✅ Publier mon annonce maintenant", pub_note:"En cliquant sur publier, votre annonce apparaîtra automatiquement sur la page d'accueil",
    view:"Voir →", premium:"⭐ Premium", currency:"MAD", fav_title:"❤️ Mes favoris", alert_published:"✅ Bravo ! Votre annonce est publiée !"
  },
  en: {
    site_title:"DarPro Market - Buy & Sell your land, house and furniture", logo_sub:"Buy & Sell",
    nav_all:"All", nav_land:"🌍 Lands", nav_house:"🏠 Houses & Villas", nav_furniture:"🛋️ Furniture",
    btn_sell_top:"+ 🏷️ I want to sell", hero_title:"Buy & Sell your house, land and furniture", hero_sub:"The first real estate souk in Morocco - Lands, Houses & Furniture",
    search_ph:"🔍 Search: villa Marrakech, land Casa, sofa...",
    all_cities:"All cities", all_prices:"All prices", price1:"Less than 5,000 MAD", price2:"5,000 - 100,000 MAD", price3:"100k - 1M MAD", price4:"More than 1M MAD",
    btn_search:"Search", btn_sell_big:"🏷️ Want to sell land / house / furniture? Click here - Free", sell_note:"Your ad will appear automatically to buyers 👇",
    cat_land:"🌍 Lands", cat_house:"🏠 Houses & Villas", cat_furniture:"🛋️ Furniture", fav:"❤️ My favorites",
    stat_ads:"Ads", stat_sellers:"Sellers", stat_cities:"Cities across Morocco",
    all_listings:"All ads", empty_title:"No ad found", empty_sub:"Try another city or another price",
    how1_t:"1. Publish", how1_d:"Take photos, set the price and publish in 2 minutes, for free.",
    how2_t:"2. Answer people", how2_d:"Buyers contact you directly on WhatsApp.",
    how3_t:"3. Sell", how3_d:"Agree with the buyer and sell without middleman, no commission.",
    cta_title:"Do you have a house, land or furniture to sell?", cta_sub:"Publish it now for free and let thousands see it", cta_btn:"🏷️ Publish my ad now - Free",
    footer_slogan:"From Land to Key", footer_wa:"💬 Contact us on WhatsApp", footer_rights:"© 2026 DarPro Market Morocco. All rights reserved.",
    detail_wa:"💬 Chat with seller on WhatsApp", detail_warn:"⚠️ Tip: Never send money before you see the property and check the papers.",
    pub_title:"🏷️ What do you want to sell?", pub_sub:"Fill the info and your ad will appear now on the site",
    pub_what:"What are you selling? *", pub_land:"🌍 Land", pub_house:"🏠 House / Villa / Apartment", pub_furniture:"🛋️ Furniture",
    pub_title_label:"Your ad title *", pub_title_ph:"Ex: Villa 220m² in Marrakech / New Moroccan salon / Land 300m² in Bouskoura",
    pub_price:"Selling price (MAD) *", pub_price_ph:"Ex: 1250000", pub_city:"City *",
    pub_area:"Area / Size", pub_area_ph:"Ex: 220 m²", pub_district:"District", pub_district_ph:"Ex: Gueliz, Maarif...",
    pub_rooms:"Rooms", pub_bath:"Bathrooms", state_new:"New", state_used:"Very good condition", state_renov:"Needs renovation",
    pub_photos:"Photos of what you sell 📸", pub_link:"Or paste a photo link (optional)", pub_phone:"Your WhatsApp *", pub_phone_ph:"Ex: 0612345678",
    pub_desc:"Description - Give all details", pub_desc_ph:"Description: papers complete? furnished? why selling? ...",
    pub_premium:"⭐ I want my ad first - Premium 99 MAD / week", pub_submit:"✅ Publish my ad now", pub_note:"By clicking publish, your ad will appear automatically on the homepage",
    view:"View →", premium:"⭐ Premium", currency:"MAD", fav_title:"❤️ My favorites", alert_published:"✅ Done! Your ad is published!"
  }
};

function setLang(lang){
  currentLang = lang;
  localStorage.setItem('darpro-lang', lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('.lang-btn').forEach(b=>b.classList.toggle('active', b.dataset.lang===lang));
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    let key = el.dataset.i18n;
    if(translations[lang][key]) el.textContent = translations[lang][key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{
    let key = el.dataset.i18nPlaceholder;
    if(translations[lang][key]) el.placeholder = translations[lang][key];
  });
  if(!showOnlyFav) document.getElementById('listTitle').textContent = currentCat==='all' ? translations[lang].all_listings : catLabel[currentCat];
  render();
}
function t(key){ return translations[currentLang][key] || key; }

// ===== الإعلانات =====
let listings = JSON.parse(localStorage.getItem('darpro-listings') || 'null') || [
  {id:1,cat:'terrain',title:'أرض 300م² في بوسكورة - محفظة',price:1050000,city:'الدار البيضاء',area:'300 م²',img:'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',phone:'212656202603',desc:'أرض محفظة، قابلة للبناء R+2، على بعد 5 دقائق من بوسكورة. الأوراق كاملة، مثالية لفيلا.',specs:['300 م²','محفظة','R+2'],premium:true},
  {id:2,cat:'maison',title:'فيلا عصرية 220م² في مراكش',price:2850000,city:'مراكش',area:'220 م²',img:'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',phone:'212656202603',desc:'فيلا جديدة، 4 غرف، 3 حمامات، مسبح، حديقة، مطبخ مجهز. حي هادئ وآمن.',specs:['4 غرف','220 م²','مسبح'],premium:true},
  {id:3,cat:'maison',title:'شقة 95م² في طنجة - تطل على البحر',price:950000,city:'طنجة',area:'95 م²',img:'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',phone:'212656202603',desc:'شقة مشمسة، غرفتان، صالون، شرفة تطل على البحر. العمارة فيها مصعد وموقف سيارات.',specs:['2 غرف','95 م²','موقف'],premium:false},
  {id:4,cat:'terrain',title:'أرض 500م² في أكادير - لفيلا',price:1100000,city:'أكادير',area:'500 م²',img:'https://images.unsplash.com/photo-1500076656116-558758c991c1?w=800&q=80',phone:'212656202603',desc:'أرض كبيرة ومسطحة، مثالية لفيلا مع مسبح. الماء والكهرباء بجانبها. لها رسم عقاري.',specs:['500 م²','مسطحة','محفظة'],premium:false},
  {id:5,cat:'meuble',title:'صالون مغربي كامل - جديد',price:12500,city:'الدار البيضاء',area:'صالون 7 مقاعد',img:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',phone:'212656202603',desc:'صالون مغربي جديد، قماش عالي الجودة، خشب صلب، مع طاولات وستائر. التوصيل ممكن في الدار البيضاء.',specs:['جديد','7 مقاعد','توصيل'],premium:true},
  {id:6,cat:'meuble',title:'غرفة نوم + خزانة - ما زالت نظيفة',price:4800,city:'الرباط',area:'غرفة نوم',img:'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80',phone:'212656202603',desc:'غرفة نوم كاملة، مرتبة ما زالت جديدة، خزانة 3 أبواب. سبب البيع: الانتقال. السعر قابل للتفاوض.',specs:['ما زالت نظيفة','مرتبة','قابل للتفاوض'],premium:false},
  {id:7,cat:'maison',title:'رياض تقليدي في فاس - يحتاج إصلاح',price:780000,city:'فاس',area:'180 م²',img:'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=800&q=80',phone:'212656202603',desc:'رياض أصيل، فناء، 5 غرف، زليج بلدي. يحتاج إصلاح، مثالي لمشروع Airbnb / دار ضيافة.',specs:['5 غرف','رياض','فناء'],premium:false},
  {id:8,cat:'meuble',title:'طاولة أكل + 6 كراسي - خشب',price:3200,city:'مراكش',area:'طاولة 6 مقاعد',img:'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80',phone:'212656202603',desc:'طاولة خشب صلب، متينة جداً، 6 كراسي مريحة. كأنها جديدة، استعملت سنة واحدة.',specs:['خشب صلب','6 كراسي','كأنها جديدة'],premium:false},
  {id:9,cat:'terrain',title:'أرض فلاحية 1000م² في الرباط',price:850000,city:'الرباط',area:'1000 م²',img:'https://images.unsplash.com/photo-1628624747186-a941c476b7ef?w=800&q=80',phone:'212656202603',desc:'أرض فلاحية فيها زيتون، بئر، على بعد 20 دقيقة من الرباط. مثالية لمزرعة أو مشروع.',specs:['1000 م²','زيتون','بئر'],premium:false},
];

let currentCat='all', showOnlyFav=false, favs=new Set(), currentDetail=null, tempImage="";
const catLabel={terrain:'🌍 أرض',maison:'🏠 منزل',meuble:'🛋️ أثاث'};
const defaultImg={terrain:'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',maison:'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',meuble:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80'};

function filterCat(c){currentCat=c;showOnlyFav=false;document.getElementById('listTitle').textContent=c==='all'?t('all_listings'):catLabel[c];render();}
function showFav(){showOnlyFav=true;document.getElementById('listTitle').textContent=t('fav_title');render();}

function render(){
  const q=document.getElementById('searchInput').value.toLowerCase();
  const city=document.getElementById('filterCity').value;
  const price=document.getElementById('filterPrice').value;
  let list=listings.filter(l=>{
    if(currentCat!=='all' && l.cat!==currentCat) return false;
    if(showOnlyFav && !favs.has(l.id)) return false;
    if(city!=='all' && !l.city.includes(city)) return false;
    if(q && !(l.title.toLowerCase().includes(q)||l.city.toLowerCase().includes(q)||l.desc.toLowerCase().includes(q))) return false;
    if(price!=='all'){let [min,max]=price.split('-').map(Number); if(l.price<min||l.price>max) return false;}
    return true;
  });
  list.sort((a,b)=>(b.premium?1:0)-(a.premium?1:0));
  document.getElementById('countTotal').textContent=listings.length;
  document.getElementById('listCount').textContent=list.length+' '+t('stat_ads');
  document.getElementById('favCount').textContent=favs.size;
  document.getElementById('empty').classList.toggle('hidden',list.length>0);
  document.getElementById('grid').innerHTML=list.map(l=>`
    <article class="card bg-white rounded-2xl overflow-hidden shadow" onclick="openDetail(${l.id})">
      <div class="relative"><img src="${l.img}" class="w-full h-52 object-cover"><span class="absolute top-3 right-3 bg-white px-2.5 py-1 rounded-full text-xs font-bold">${catLabel[l.cat]}</span>${l.premium?'<span class="absolute top-3 left-11 bg-[#D9A441] px-2.5 py-1 rounded-full text-xs font-bold">'+t('premium')+'</span>':''}<button onclick="event.stopPropagation();toggleFav(${l.id})" class="absolute top-3 left-3 bg-white w-8 h-8 rounded-full">${favs.has(l.id)?'❤️':'🤍'}</button></div>
      <div class="p-4"><h3 class="font-bold leading-tight">${l.title}</h3><p class="text-gray-500 text-sm mt-1">📍 ${l.city} • ${l.area}</p><div class="flex justify-between items-center mt-3"><span class="font-extrabold text-xl text-[#0F1E3A]">${l.price.toLocaleString()} ${t('currency')}</span><span class="bg-[#0F1E3A] text-white text-xs px-3 py-2 rounded-lg">${t('view')}</span></div></div>
    </article>`).join('');
}

function toggleFav(id){favs.has(id)?favs.delete(id):favs.add(id);render();}
function toggleFavFromDetail(){if(currentDetail) toggleFav(currentDetail.id);}
function openDetail(id){
  let l=listings.find(x=>x.id===id); currentDetail=l;
  document.getElementById('d-img').src=l.img; document.getElementById('d-badge').textContent=catLabel[l.cat];
  document.getElementById('d-title').textContent=l.title; document.getElementById('d-price').textContent=l.price.toLocaleString()+' '+t('currency');
  document.getElementById('d-loc').textContent='📍 '+l.city+' • '+l.area;
  document.getElementById('d-specs').innerHTML=l.specs.map(s=>`<div class="bg-gray-50 py-2 rounded-lg font-bold">${s}</div>`).join('');
  document.getElementById('d-desc').textContent=l.desc;
  document.getElementById('d-wa').href=`https://wa.me/${l.phone}?text=${encodeURIComponent('السلام عليكم، أريد أن أسأل عن هذا الإعلان: '+l.title+' - '+l.price+' درهم في دار برو ماركت')}`;
  document.getElementById('detailModal').classList.add('open');
}
function closeDetail(){document.getElementById('detailModal').classList.remove('open');}
function openPublish(){document.getElementById('publishModal').classList.add('open');}
function closePublish(){document.getElementById('publishModal').classList.remove('open');}
function previewImage(e){
  let file = e.target.files[0]; if(!file) return;
  let reader = new FileReader();
  reader.onload = function(ev){ tempImage = ev.target.result; let img=document.getElementById('p-preview'); img.src=tempImage; img.classList.remove('hidden'); };
  reader.readAsDataURL(file);
}
function updatePublishFields(){
  let cat = document.getElementById('p-cat').value;
  document.getElementById('extra-maison').style.display = cat==='maison' ? 'grid' : 'none';
}
function addListing(e){
  e.preventDefault();
  let cat=document.getElementById('p-cat').value;
  let phone=document.getElementById('p-phone').value.replace(/[^0-9]/g,'');
  if(phone.startsWith('0')) phone='212'+phone.slice(1);
  let quartier=document.getElementById('p-quartier').value;
  let desc=document.getElementById('p-desc').value||'إعلان نُشر في دار برو ماركت.';
  if(document.getElementById('p-chambres').value) desc = 'الغرف: '+document.getElementById('p-chambres').value+' | '+desc;
  let n={id:Date.now(),cat:cat,title:document.getElementById('p-title').value,price:parseInt(document.getElementById('p-price').value),city:document.getElementById('p-city').value + (quartier? ' - '+quartier:''),area:document.getElementById('p-area').value||'—',img:tempImage || document.getElementById('p-img').value || defaultImg[cat],phone:phone,desc:desc,specs:[document.getElementById('p-area').value||'—',document.getElementById('p-city').value,document.getElementById('p-etat')?document.getElementById('p-etat').value:'جديد'],premium:document.getElementById('p-premium').checked};
  listings.unshift(n);
  localStorage.setItem('darpro-listings', JSON.stringify(listings));
  closePublish(); e.target.reset(); tempImage=""; document.getElementById('p-preview').classList.add('hidden');
  currentCat='all'; showOnlyFav=false; render(); openDetail(n.id);
  alert(t('alert_published'));
}
setLang(currentLang);
render();

// ===== حسابي =====
let myPhone = localStorage.getItem('darpro-myphone') || '';
function openLogin(){
  document.getElementById('loginModal').classList.add('open');
  if(myPhone){
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('myAdsBox').classList.remove('hidden');
    document.getElementById('myPhoneText').textContent = 'نمرتك: ' + myPhone;
    let mine = listings.filter(l => l.phone === '212'+myPhone.slice(1) || l.phone === myPhone);
    document.getElementById('myAdsList').innerHTML = mine.length ? mine.map(l=>`<div class="flex justify-between items-center bg-gray-50 p-3 rounded-xl"><span class="text-sm font-bold">${l.title}</span><button onclick="deleteMyAd(${l.id})" class="bg-red-500 text-white px-3 py-1 rounded-lg text-xs">مسح 🗑️</button></div>`).join('') : '<p class="text-sm text-gray-500">مازال ما عندك حتى إعلان</p>';
  } else {
    document.getElementById('loginForm').classList.remove('hidden');
    document.getElementById('myAdsBox').classList.add('hidden');
  }
}
function closeLogin(){ document.getElementById('loginModal').classList.remove('open'); }
function doLogin(){
  let p = document.getElementById('loginPhone').value.replace(/[^0-9]/g,'');
  if(p.length < 9){ alert('عافاك دخل نمرة صحيحة'); return; }
  if(p.startsWith('0')) p = p.slice(1);
  myPhone = '0'+p;
  localStorage.setItem('darpro-myphone', myPhone);
  closeLogin(); openLogin();
}
function doLogout(){ localStorage.removeItem('darpro-myphone'); myPhone=''; closeLogin(); }
function deleteMyAd(id){
  if(!confirm('واش متأكدة بغيتي تمسحي هاد الإعلان؟')) return;
  listings = listings.filter(l=>l.id!==id);
  localStorage.setItem('darpro-listings', JSON.stringify(listings));
  render(); openLogin();
}