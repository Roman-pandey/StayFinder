'use strict';
/* ---------- Data ---------- */
const CATS=[['all','<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>','All stays'],['views','<path d="M3 19l6-10 4 6 3-4 5 8z"/><circle cx="17" cy="6" r="1.5"/>','Amazing views'],['cabins','<path d="M3 12l9-8 9 8M6 10v10h12V10M10 20v-5h4v5"/>','Cabins'],['beach','<path d="M3 20c3-2 6 2 9 0s6 2 9 0M12 17V8M12 8c-4-3-7-1-8 1M12 8c4-3 7-1 8 1"/>','Beachfront'],['farms','<path d="M4 20V10l8-5 8 5v10zM9 20v-6h6v6M4 10h16"/>','Farms'],['pools','<path d="M3 18c3-2 6 2 9 0s6 2 9 0M7 14V6a2 2 0 014 0M15 14V6a2 2 0 014 0M7 9h8"/>','Amazing pools'],['country','<path d="M12 21v-6M12 15c-4 0-6-3-6-6 0-3 3-6 6-6s6 3 6 6c0 3-2 6-6 6z"/>','Countryside'],['trending','<path d="M12 3c1 4 5 5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/>','Trending'],['tiny','<path d="M3 20h18M5 20V11l7-6 7 6v9M10 20v-4h4v4"/>','Tiny homes'],['parks','<path d="M12 3l5 8h-3l4 6H6l4-6H7zM12 17v4"/>','National parks']];
const P=[
 [1,'Himalayan glass cabin','Manali','Himachal Pradesh',['views','cabins','trending'],8400,4.96,'12 km from Old Manali','Dec 20 – 25',1,210,'cabin',3,'Cedar-clad cabin with floor-to-ceiling windows facing the Pir Panjal range. Wood stove, hot tub and breakfast hamper included.',['Mountain view','Hot tub','Wi-Fi','Fireplace','Kitchen','Free parking']],
 [2,'Palm-fringed beach villa','Candolim','Goa',['beach','pools','trending'],18500,4.92,'80 m from the beach','Jan 3 – 8',1,150,'beach',4,'Four-bedroom villa steps from the sand with a private pool, outdoor shower and a caretaker on site.',['Beach access','Private pool','Air conditioning','Wi-Fi','Kitchen','Chef on request']],
 [3,'Lakeview haveli suite','Udaipur','Rajasthan',['views','pools','trending'],12900,4.89,'1 km from City Palace','Dec 18 – 23',1,190,'pool',2,'Restored 19th-century haveli suite with a rooftop pool overlooking Lake Pichola.',['Lake view','Rooftop pool','Breakfast','Wi-Fi','Air conditioning','Heritage walk']],
 [4,'Tea estate bungalow','Munnar','Kerala',['country','farms','views'],6700,4.91,'6 km from Munnar town','Dec 22 – 27',0,120,'farm',3,'Colonial bungalow set inside a working tea estate. Guided plantation walks every morning.',['Garden','Fireplace','Breakfast','Wi-Fi','Free parking','Plantation tour']],
 [5,'Tiny A-frame in the pines','Kasol','Himachal Pradesh',['tiny','cabins','parks'],3900,4.84,'4 km from Kasol market','Dec 16 – 21',0,95,'tiny',1,'A compact A-frame with a loft bed and a deck above the Parvati river.',['River view','Heater','Wi-Fi','Kitchenette','Deck','Bonfire pit']],
 [6,'Desert camp with stargazing deck','Jaisalmer','Rajasthan',['country','trending','views'],7200,4.78,'40 km from the fort','Jan 5 – 9',0,70,'view',2,'Canvas suites among the dunes with camel rides and folk music at dusk.',['Dinner included','Camel ride','Heater','Bonfire','Stargazing','Private bath']],
 [7,'Backwater houseboat','Alleppey','Kerala',['views','trending'],9800,4.93,'Moored at Punnamada','Dec 24 – 27',1,260,'beach',2,'Two-bedroom kettuvallam with a crew, meals and a sun deck on the backwaters.',['Crew & cook','Meals included','Air conditioning','Sun deck','Fishing','Wi-Fi']],
 [8,'Forest cottage near Corbett','Ramnagar','Uttarakhand',['parks','cabins','country'],5400,4.87,'3 km from park gate','Dec 19 – 24',0,88,'cabin',2,'Stone cottage on the edge of Jim Corbett National Park with safari bookings arranged.',['Safari booking','Garden','Wi-Fi','Kitchen','Fireplace','Free parking']],
 [9,'Organic farm stay','Pushkar','Rajasthan',['farms','country'],4300,4.82,'7 km from Pushkar lake','Dec 17 – 22',0,64,'farm',2,'Mud-brick rooms on a working organic farm. Join the harvest or just read in the hammock.',['Farm meals','Garden','Bicycles','Wi-Fi','Yoga deck','Free parking']],
 [10,'Cliffside infinity pool house','Varkala','Kerala',['pools','beach','views'],15200,4.97,'200 m from Papanasam','Jan 10 – 15',1,310,'pool',3,'Open-plan home on the laterite cliff with an infinity pool facing the Arabian Sea.',['Sea view','Infinity pool','Air conditioning','Wi-Fi','Kitchen','Beach access']],
 [11,'Pine-valley tiny house','Shoja','Himachal Pradesh',['tiny','views'],3200,4.8,'Remote setting','Dec 21 – 26',0,55,'tiny',1,'One-room timber house with a wraparound deck and a view down the Tirthan valley.',['Valley view','Heater','Kitchenette','Deck','Wi-Fi','Free parking']],
 [12,'Pink-city courtyard home','Jaipur','Rajasthan',['country','pools'],10400,4.9,'2 km from Hawa Mahal','Dec 26 – 30',1,175,'pool',3,'Courtyard house with a plunge pool, hand-painted walls and a rooftop terrace.',['Plunge pool','Rooftop','Breakfast','Wi-Fi','Air conditioning','Cook on request']],
 [13,'Treehouse above the coffee','Coorg','Karnataka',['cabins','farms','trending'],7600,4.95,'9 km from Madikeri','Jan 2 – 7',1,132,'cabin',2,'Elevated treehouse over a shade-grown coffee estate with a bathtub on the deck.',['Estate tour','Bathtub','Breakfast','Wi-Fi','Heater','Free parking']],
 [14,'Beach shack by the rocks','Gokarna','Karnataka',['beach','tiny'],3600,4.76,'On the beach','Dec 18 – 23',0,99,'beach',1,'Bamboo shack with a hammock porch, shared kitchen and sunsets to match.',['Beach access','Hammock','Shared kitchen','Wi-Fi','Fan','Surf lessons']],
 [15,'Ranthambore safari lodge','Sawai Madhopur','Rajasthan',['parks','country'],11300,4.85,'5 km from Zone 1','Jan 6 – 10',0,76,'view',2,'Eco-lodge with game-drive packages and a naturalist on the property.',['Safari included','Pool','Dining room','Wi-Fi','Air conditioning','Naturalist']],
 [16,'Snow-line log house','Auli','Uttarakhand',['cabins','views','parks'],9100,4.9,'600 m from the ski lift','Dec 28 – Jan 2',1,108,'cabin',3,'Log house with a peak view of Nanda Devi. Heated floors and a ski room.',['Peak view','Heated floors','Fireplace','Wi-Fi','Ski storage','Kitchen']]
].map(a=>({id:a[0],title:a[1],city:a[2],state:a[3],cats:a[4],price:a[5],rating:a[6],dist:a[7],avail:a[8],fav:!!a[9],reviews:a[10],kind:a[11],guests:a[12]*2,desc:a[13],am:a[14]}));
const NEAR=[['Shimla','2 hr drive',200],['Rishikesh','3.5 hr drive',100],['Dharamshala','4 hr drive',20],['Mussoorie','1.5 hr drive',40],['Pondicherry','45 min flight',180],['Hampi','2 hr drive',30],['Ooty','5 hr drive',130],['Kochi','1 hr drive',160]];
const POP=['Goa','Manali','Udaipur','Munnar','Jaipur','Alleppey','Varkala','Coorg','Jaisalmer','Auli'];

/* ---------- Helpers ---------- */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const inr=n=>'₹'+n.toLocaleString('en-IN');
const store={get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const SLUG={1:'manali',2:'goa',3:'udaipur',4:'munnar',5:'kasol',6:'jaisalmer',7:'alleppey',8:'ramnagar',9:'pushkar',10:'varkala',11:'shoja',12:'jaipur',13:'coorg',14:'gokarna',15:'ranthambore',16:'auli'};
const IMG_DIR='assets/images/';
/* Local photos: assets/images/<slug>-1.webp … -4.webp. Each file is checked with the browser's load/error events; only files that exist are used. */
const probe=u=>new Promise(r=>{const i=new Image();i.onload=()=>r(u);i.onerror=()=>r(null);i.src=u});
const loadPhotos=()=>Promise.all(P.map(async p=>{p.imgs=(await Promise.all([1,2,3,4].map(n=>probe(`${IMG_DIR}${SLUG[p.id]}-${n}.webp`)))).filter(Boolean)}));
const ph=p=>`<div class="ph"><svg viewBox="0 0 24 24"><path d="M3 12l9-8 9 8M6 10v10h12V10M10 20v-5h4v5"/></svg><span>${p.city}</span></div>`;
function fb(i){i.onerror=null;const s=document.createElement('span');s.className='th';s.textContent=(i.alt||'S')[0];i.replaceWith(s)}
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2200)}

/* ---------- State ---------- */
const saved=store.get('sf_prefs',{});
const S={cat:'all',q:saved.q||'',cin:saved.cin||'',cout:saved.cout||'',g:saved.g||{adults:1,children:0,infants:0},price:30000,rate:0,sort:'rec',wishOnly:false};
let wish=new Set(store.get('sf_wish',[]));
const savePrefs=()=>store.set('sf_prefs',{q:S.q,cin:S.cin,cout:S.cout,g:S.g});
const guestTotal=()=>S.g.adults+S.g.children;

/* ---------- Render ---------- */
const heartSvg='<svg viewBox="0 0 32 32"><path d="M16 28C7 22 2 16 2 11 2 7 5 4 9 4c3 0 5 2 7 4 2-2 4-4 7-4 4 0 7 3 7 7 0 5-5 11-14 17z"/></svg>';
function card(p,eager){
  const n=p.imgs.length,vs=[...Array(n).keys()];
  return `<article class="card" data-id="${p.id}" tabindex="0" aria-label="${p.title}, ${p.city}">
   <div class="media" data-n="${n}"><div class="track">${n?vs.map(v=>`<img src="${p.imgs[v]}" alt="${p.title} photo ${v+1}" width="800" height="600" loading="${eager&&v==0?'eager':'lazy'}" onerror="fb(this)">`).join(''):ph(p)}</div>
    ${p.fav?'<span class="badge">Guest favourite</span>':''}
    <button class="heart ${wish.has(p.id)?'on':''}" data-heart="${p.id}" aria-label="Save to wishlist" aria-pressed="${wish.has(p.id)}">${heartSvg}</button>
    ${n>1?'<button class="nv p" data-nav="-1" aria-label="Previous photo" disabled>‹</button><button class="nv n" data-nav="1" aria-label="Next photo">›</button>':''}
    <div class="dots">${n>1?vs.map((v,i)=>`<i class="${i?'':'on'}"></i>`).join(''):''}</div></div>
   <div class="info"><div class="l1"><span>${p.city}, ${p.state}</span><span>★ ${p.rating.toFixed(2)}</span></div>
   <div class="l2">${p.dist}</div><div class="l2">${p.avail}</div>
   <div class="l3"><b>${inr(p.price)}</b> night</div></div></article>`;
}
function filtered(){
  const q=S.q.trim().toLowerCase();
  let r=P.filter(p=>(S.cat=='all'||p.cats.includes(S.cat))&&(!q||(p.city+' '+p.state+' '+p.title).toLowerCase().includes(q))&&p.price<=S.price&&p.rating>=S.rate&&p.guests>=guestTotal()&&(!S.wishOnly||wish.has(p.id)));
  if(S.sort=='lo')r.sort((a,b)=>a.price-b.price);else if(S.sort=='hi')r.sort((a,b)=>b.price-a.price);else if(S.sort=='rate')r.sort((a,b)=>b.rating-a.rating);
  return r;
}
function render(){
  const r=filtered(),cat=CATS.find(c=>c[0]==S.cat)[2];
  const tags=[];
  if(S.q)tags.push(['q','“'+S.q+'”']);if(S.cat!='all')tags.push(['cat',cat]);if(S.wishOnly)tags.push(['wish','Wishlist']);
  if(S.price<30000)tags.push(['price','Up to '+inr(S.price)]);if(S.rate>0)tags.push(['rate',S.rate+'+ rating']);
  if(guestTotal()>1)tags.push(['g',guestTotal()+' guests']);
  const title=S.wishOnly?'Your wishlist':S.q?`${r.length} stay${r.length==1?'':'s'} in ${S.q}`:S.cat!='all'?`${cat} · ${r.length} stays`:'Stays for your next trip';
  $('#rhead').innerHTML=`<h1>${title}</h1><div class="tags">${tags.map(t=>`<button class="tag" data-rm="${t[0]}">${t[1]} ✕</button>`).join('')}</div>`;
  $('#grid').innerHTML=r.length?r.map((p,i)=>card(p,i<4)).join(''):`<div class="empty"><h3>${S.wishOnly?'Nothing saved yet':'No exact matches'}</h3><p>${S.wishOnly?'Tap the heart on any stay to save it here.':'Try changing or removing some of your filters, or search a different destination.'}</p><button class="btn" data-act="home">${S.wishOnly?'Browse stays':'Clear all filters'}</button></div>`;
  $('#wishN').textContent=wish.size;
}
function renderStatic(){
  $('#cats').innerHTML=CATS.map(c=>`<button class="cat ${c[0]==S.cat?'on':''}" role="tab" aria-selected="${c[0]==S.cat}" data-cat="${c[0]}"><svg class="e" viewBox="0 0 24 24">${c[1]}</svg>${c[2]}</button>`).join('');
  $('#places').innerHTML=[...new Set(P.map(p=>p.city).concat(P.map(p=>p.state)))].map(c=>`<option value="${c}">`).join('');
  $('#popularChips').innerHTML=POP.map(c=>`<button class="chip" data-q="${c}">${c}</button>`).join('');
  $('#trendRow').innerHTML=P.filter(p=>p.cats.includes('trending')).map(p=>card(p)).join('');
  $('#recRow').innerHTML=P.filter(p=>p.fav).sort((a,b)=>b.rating-a.rating).map(p=>card(p)).join('');
  $('#nearGrid').innerHTML=NEAR.map(n=>`<button class="nt" data-q="${n[0]}"><img alt="${n[0]}" loading="lazy" src="${IMG_DIR}nearby-${n[0].toLowerCase()}.webp" onerror="fb(this)"><span><b>${n[0]}</b><small>${n[1]}</small></span></button>`).join('');
}
const refreshCats=()=>$$('.cat').forEach(b=>{const on=b.dataset.cat==S.cat;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
function guestUI(){
  for(const k in S.g){$('#v-'+k).textContent=S.g[k];}
  $$('[data-g]').forEach(b=>{const k=b.dataset.g,d=+b.dataset.d;b.disabled=d<0?S.g[k]<=(k=='adults'?1:0):S.g[k]>=(k=='adults'?12:8)});
  const t=guestTotal(),i=S.g.infants;
  $('#whoTxt').textContent=(t>1||i)?`${t} guest${t>1?'s':''}${i?`, ${i} infant${i>1?'s':''}`:''}`:'Add guests';
}
function setSearch(q){S.q=q;$('#dest').value=q;S.wishOnly=false;savePrefs();render();$('#rhead').scrollIntoView({behavior:'smooth'})}

/* ---------- Events ---------- */
document.addEventListener('click',e=>{
  const t=e.target,c=s=>t.closest(s);
  if(!c('#menu')&&!c('#menuBtn'))$('#menu').hidden=true,$('#menuBtn').setAttribute('aria-expanded',false);
  if(!c('#whoBox'))$('#whoPop').hidden=true;
  let el;
  if(el=c('[data-heart]')){e.stopPropagation();const id=+el.dataset.heart;wish.has(id)?wish.delete(id):wish.add(id);store.set('sf_wish',[...wish]);
    $$(`[data-heart="${id}"]`).forEach(h=>{h.classList.toggle('on',wish.has(id));h.setAttribute('aria-pressed',wish.has(id))});
    $('#wishN').textContent=wish.size;toast(wish.has(id)?'Saved to wishlist':'Removed from wishlist');if(S.wishOnly)render();const mh=$('#mHeart');if(mh)mh.textContent=wish.has(id)?'♥ Saved':'♡ Save';return}
  if(el=c('[data-nav]')){e.stopPropagation();const m=el.closest('.media'),tr=m.querySelector('.track'),n=+m.dataset.n;let i=(+m.dataset.i||0)+ +el.dataset.nav;i=Math.max(0,Math.min(n-1,i));m.dataset.i=i;tr.style.transform=`translateX(-${i*100}%)`;
    m.querySelectorAll('.dots i').forEach((d,j)=>d.classList.toggle('on',j==i));m.querySelector('.p').disabled=i==0;m.querySelector('.n').disabled=i==n-1;return}
  if(el=c('[data-scroll]')){const [id,d]=el.dataset.scroll.split(':'),r=document.getElementById(id);r.scrollBy({left:d*r.clientWidth*.9,behavior:'smooth'});return}
  if(el=c('.card')){openModal(+el.dataset.id);return}
  if(el=c('[data-cat]')){S.cat=el.dataset.cat;refreshCats();render();return}
  if(el=c('[data-q]')){e.preventDefault();setSearch(el.dataset.q);return}
  if(el=c('[data-rm]')){const k=el.dataset.rm;if(k=='q'){S.q='';$('#dest').value=''}if(k=='cat'){S.cat='all';refreshCats()}if(k=='wish')S.wishOnly=false;
    if(k=='price'){S.price=30000;$('#price').value=30000;$('#pTxt').textContent=inr(30000)}if(k=='rate'){S.rate=0;$('#rate').value=0}if(k=='g'){S.g={adults:1,children:0,infants:0};guestUI()}savePrefs();render();return}
  if(el=c('[data-act]')){const a=el.dataset.act;$('#menu').hidden=true;
    if(a=='wish'){S.wishOnly=true;render();$('#rhead').scrollIntoView({behavior:'smooth'})}
    if(a=='home')resetAll();return}
  if(c('#hostBtn')||c('#hostLink')){e.preventDefault();toast('Hosting is coming soon to this demo')}
});
document.addEventListener('keydown',e=>{
  if(e.key=='Escape'){closeModal();$('#whoPop').hidden=true;$('#menu').hidden=true}
  if((e.key=='Enter'||e.key==' ')&&e.target.classList.contains('card')){e.preventDefault();openModal(+e.target.dataset.id)}
});
$('#menuBtn').onclick=()=>{const m=$('#menu');m.hidden=!m.hidden;$('#menuBtn').setAttribute('aria-expanded',!m.hidden)};
$('#whoBtn').onclick=()=>{$('#whoPop').hidden=!$('#whoPop').hidden};
$('#whoPop').onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;S.g[b.dataset.g]+=+b.dataset.d;guestUI();savePrefs();render()};
$('#searchForm').onsubmit=e=>{e.preventDefault();S.q=$('#dest').value;S.cin=$('#cin').value;S.cout=$('#cout').value;S.wishOnly=false;$('#whoPop').hidden=true;savePrefs();render();$('#rhead').scrollIntoView({behavior:'smooth'})};
$('#cin').onchange=e=>{$('#cout').min=e.target.value;if($('#cout').value&&$('#cout').value<=e.target.value)$('#cout').value='';S.cin=e.target.value;S.cout=$('#cout').value;savePrefs()};
$('#cout').onchange=e=>{S.cout=e.target.value;savePrefs()};
$('#filtBtn').onclick=()=>{const p=$('#fpanel');p.hidden=!p.hidden;$('#filtBtn').setAttribute('aria-expanded',!p.hidden)};
$('#price').oninput=e=>{S.price=+e.target.value;$('#pTxt').textContent=inr(S.price);render()};
$('#rate').onchange=e=>{S.rate=+e.target.value;render()};
$('#sort').onchange=e=>{S.sort=e.target.value;render()};
$('#reset').onclick=()=>resetAll();
function resetAll(){Object.assign(S,{cat:'all',q:'',price:30000,rate:0,sort:'rec',wishOnly:false,g:{adults:1,children:0,infants:0}});
  $('#dest').value='';$('#price').value=30000;$('#pTxt').textContent=inr(30000);$('#rate').value=0;$('#sort').value='rec';refreshCats();guestUI();savePrefs();render()}

/* ---------- Modal ---------- */
function nights(){if(!S.cin||!S.cout)return 0;return Math.max(0,Math.round((new Date(S.cout)-new Date(S.cin))/864e5))}
function openModal(id){
  const p=P.find(x=>x.id==id),n=nights();
  $('#mBody').innerHTML=`${p.imgs[0]?`<img class="mimg" src="${p.imgs[0]}" alt="${p.title}" onerror="fb(this)">`:ph(p).replace('class="ph"','class="ph mimg"')}
  <div class="mcols"><div><h2 id="mTitle">${p.title}</h2><p class="sub">${p.city}, ${p.state} · up to ${p.guests} guests · ${p.dist}</p>
   <p>★ <b>${p.rating.toFixed(2)}</b> · ${p.reviews} reviews${p.fav?' · <b>Guest favourite</b>':''}</p><hr><p>${p.desc}</p><hr>
   <h3 style="margin-bottom:12px">What this place offers</h3><div class="am">${p.am.map(a=>`<span>✓ ${a}</span>`).join('')}</div></div>
  <aside class="book"><div class="pr">${inr(p.price)} <small>night</small></div><p class="l2" style="margin:6px 0">${n?`${S.cin} → ${S.cout} · ${n} night${n>1?'s':''}`:'Add dates in the search bar to see a total'}</p>
   ${n?`<div class="tot"><span>Total before taxes</span><span>${inr(n*p.price)}</span></div>`:''}
   <button class="btn c1" id="reserve">Reserve</button><button class="btn ghost" id="mHeart" data-heart="${p.id}">${wish.has(p.id)?'♥ Saved':'♡ Save'}</button></aside></div>`;
  $('#modal').hidden=false;document.body.style.overflow='hidden';
  $('#reserve').onclick=()=>{if(!n)return toast('Pick check-in and check-out dates first');if(guestTotal()>p.guests)return toast('This stay sleeps up to '+p.guests);closeModal();toast('Request sent for '+p.title)};
}
function closeModal(){$('#modal').hidden=true;document.body.style.overflow=''}
$('#mClose').onclick=closeModal;$('#modal').onclick=e=>{if(e.target.id=='modal')closeModal()};

/* ---------- Init ---------- */
function fixSticky(){document.documentElement.style.setProperty('--hh',$('#hdr').offsetHeight+'px')}
(function init(){
  const today=new Date().toISOString().slice(0,10);$('#cin').min=today;$('#cout').min=today;
  $('#dest').value=S.q;$('#cin').value=S.cin;$('#cout').value=S.cout;
  fixSticky();loadPhotos().then(()=>{renderStatic();guestUI();render();fixSticky()});
  addEventListener('resize',fixSticky);
})();
