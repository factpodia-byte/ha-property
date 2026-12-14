{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr=n=>n.toLocaleString('en-IN');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const cur=document.querySelector('.cur');
let io;

/* ---------- listings (sample inventory) ---------- */
const L=[
 {id:'courtyard-villa',k:'villa',n:'The Courtyard Villa',loc:'Whitefield',area:'Off Varthur Road, Whitefield',bhk:'4 BHK',sq:4650,cr:7.6,st:'Ready to move',img:['villa-dusk','living','bedroom-sky','villa-garden'],
  story:'Built around an old eucalyptus that was there long before the house, this villa turns its back on the road and opens every room to the garden. Double-height living, a timber-lined pavilion for evening dinners, and a separate guest suite with its own entrance.',
  feat:['Plot of 5,400 sq ft, east facing','Double-height living with clerestory light','Private lap pool and pavilion deck','Home office on the first floor','Two covered car parks plus EV point','Solar and rainwater harvesting'],
  near:[['International schools in Whitefield','10 to 15 min'],['ITPL and Whitefield tech parks','15 min'],['Kempegowda International Airport','about 70 min'],['Phoenix Marketcity','20 min']]},
 {id:'lakeview-villa',k:'villa',n:'Lakeview Garden Villa',loc:'North Bengaluru',area:'Off Bellary Road, near Hebbal',bhk:'5 BHK',sq:6200,cr:11.4,st:'Ready to move',img:['villa-pool','living-sky','villa-white','bedroom-sky'],
  story:'A corner villa in a low-density gated enclave on the airport side of the city. Long sliding walls fold the living room into the pool terrace, and the upper level holds four suites, each with a private balcony.',
  feat:['Corner plot inside a 40-villa enclave','Pool terrace with outdoor kitchen','Five en-suite bedrooms','Staff quarters with separate access','Home theatre in the lower level','Clubhouse and 24-hour security'],
  near:[['Hebbal flyover and ORR','10 min'],['Kempegowda International Airport','about 35 min'],['Manyata Tech Park','15 min'],['Mall of Asia, Yelahanka','20 min']]},
 {id:'timber-house',k:'villa',n:'The Timber House',loc:'Sarjapur Road',area:'Dommasandra, Sarjapur Road',bhk:'4 BHK',sq:4200,cr:5.4,st:'Possession 2027',img:['house-timber','house-facade','living','villa-garden'],
  story:'An architect-led villa wrapped in vertical timber, set on a quiet internal road of a plotted community. The ground floor is one long room from kitchen to deck; the bedrooms sit above, sheltered from the afternoon sun.',
  feat:['Architect-designed, single owner','Deck and lawn facing west','Open kitchen with scullery','Three bedrooms plus study','Rooftop terrace with garden','Under construction, staged payment plan'],
  near:[['Wipro Sarjapur campus','10 min'],['Schools on Sarjapur Road','5 to 15 min'],['Outer Ring Road, Bellandur','25 min'],['Kempegowda International Airport','about 90 min']]},
 {id:'white-villa',k:'villa',n:'The White Villa',loc:'Whitefield',area:'Siddapura, Whitefield',bhk:'4 BHK',sq:3900,cr:6.2,st:'Ready to move',img:['villa-white','villa-sunlit','living-sky','bedroom-sky'],
  story:'Clean lines, a plunge pool and a planted boundary that gives the house real privacy. Bought for the plan: every bedroom gets cross ventilation, which matters in a Bengaluru summer more than any air-conditioning brochure.',
  feat:['Plunge pool with sun deck','Cross-ventilated bedrooms','Covered terrace off the master suite','Landscaped front court','Gated community of 60 villas','Ready to move, OC received'],
  near:[['Whitefield metro station','10 min'],['International schools','10 min'],['ITPL','15 min'],['Kempegowda International Airport','about 75 min']]},
 {id:'pool-villa',k:'villa',n:'The Pool Villa',loc:'North Bengaluru',area:'Bagalur Road, North Bengaluru',bhk:'5 BHK',sq:5600,cr:9.2,st:'Ready to move',img:['villa-wood','villa-sunlit','living','bedroom-sky'],
  story:'Teak soffits, an infinity-edge pool and a ground floor that can be opened completely. Fifteen minutes from the airport, it suits families who travel often and want a house that looks after itself.',
  feat:['Infinity-edge pool','Teak soffits and stone flooring','Five suites, two with walk-in wardrobes','Outdoor barbecue counter','Elevator shaft provisioned','Gated layout with clubhouse'],
  near:[['Kempegowda International Airport','about 20 min'],['Aerospace Park','15 min'],['Schools on Bagalur Road','10 min'],['Hebbal','35 min']]},
 {id:'sky-residence',k:'residence',n:'Sky Residence, 32nd Floor',loc:'North Bengaluru',area:'Hebbal lakefront',bhk:'4 BHK',sq:4100,cr:8.8,st:'Possession 2027',img:['living-sky','bedroom-sky','blr-tower','living'],
  story:'Two apartments to a floor, with a private lift lobby and a wraparound deck facing the lake. On a clear evening you can see the airport flight path lights from the living room.',
  feat:['Two units per floor, private lift lobby','Wraparound sun deck','Four bedrooms with en-suite baths','Three covered car parks','Clubhouse with lap pool and spa','Karnataka RERA registered project'],
  near:[['Hebbal flyover','5 min'],['Manyata Tech Park','15 min'],['Kempegowda International Airport','about 35 min'],['Cubbon Park','30 min']]},
 {id:'garden-penthouse',por:1,k:'residence',n:'The Garden Penthouse',loc:'Central Bengaluru',area:'Off Lavelle Road',bhk:'5 BHK duplex',sq:5800,cr:19.5,st:'Ready to move',img:['bedroom-sky','living','blr-skyline','living-sky'],
  story:'A duplex penthouse with a planted roof garden, five minutes from UB City and Cubbon Park. Supply this central is almost non-existent; most homes like this change hands privately, which is how this one came to us.',
  feat:['Duplex with internal stair','Private roof garden of 1,200 sq ft','Five bedrooms, staff room','Four reserved car parks','Walk to Cubbon Park and UB City','Offered privately, not advertised'],
  near:[['UB City','5 min'],['Cubbon Park','5 min'],['MG Road metro','10 min'],['Kempegowda International Airport','about 60 min']]},
 {id:'avenue-plot',k:'plot',n:'Avenue Plot, Phase II',loc:'North Bengaluru',area:'Devanahalli, airport corridor',bhk:'40 × 60 plot',sq:2400,cr:1.45,st:'Approved layout',img:['land-aerial','land-sunset','blr-night'],
  story:'A clear-title plot on a tree-lined avenue inside an approved gated layout, ten minutes from the airport. Roads, underground cabling and the clubhouse are complete, so you can start construction straight away.',
  feat:['Approved residential layout','DC-converted land, clear title','Underground power and water lines','Clubhouse and 24-hour security','Avenue trees already mature','Ready for construction'],
  near:[['Kempegowda International Airport','about 10 min'],['Devanahalli town','10 min'],['Aerospace Park','15 min'],['Hebbal','45 min']]},
 {id:'corner-plot',k:'plot',n:'Corner Plot, Clubhouse Facing',loc:'Sarjapur Road',area:'Off Sarjapur Main Road',bhk:'50 × 80 plot',sq:4000,cr:3.6,st:'Approved layout',img:['land-sunset','land-aerial','house-timber'],
  story:'A rare 4,000 sq ft corner plot facing the clubhouse park in an established gated community. Large enough for a proper courtyard villa, with neighbours already built on both sides.',
  feat:['Corner plot, two road frontages','Faces the central park','Approved layout with A-khata','Neighbouring villas complete','Walking track and clubhouse','Builder references available'],
  near:[['Wipro Sarjapur campus','10 min'],['Schools on Sarjapur Road','10 min'],['Outer Ring Road','25 min'],['Electronic City','35 min']]}
];
const LBL={villa:'Villa',plot:'Gated plot',residence:'Apartment'};
const pic=(n,s)=>`img/${n}${s?'-s':''}.jpg`;
const card=x=>`<a class="card rv up" href="property.html#${x.id}"><div class="ph"><img src="${pic(x.img[0],1)}" alt="${esc(x.n)}" loading="lazy"><span class="tag">${LBL[x.k]} · ${esc(x.st)}</span></div><div class="meta"><h3>${esc(x.n)}</h3><span class="pr">${x.por?'Price on request':'₹'+x.cr+' Cr*'}</span></div><div class="sub">${esc(x.area)}</div><div class="sp"><span>${esc(x.bhk)}</span><span>${inr(x.sq)} sq ft</span></div><div class="rera">${x.k==='plot'||x.st.startsWith('Possession')?'RERA: PRM/KA/RERA/1251/XXX (sample)':'Occupancy certificate received'}</div></a>`;

/* ---------- header ---------- */
const hd=$('.hd');
if(hd){
  let last=0;const hero=hd.classList.contains('over');
  const on=()=>{const y=scrollY;if(hero)hd.classList.toggle('solid',y>60);hd.classList.toggle('hide',y>last&&y>400&&!document.body.classList.contains('menu-open'));last=y};
  addEventListener('scroll',on,{passive:true});on();
}
const bg=$('.burger');
if(bg)bg.addEventListener('click',()=>{const o=document.body.classList.toggle('menu-open');bg.setAttribute('aria-expanded',o)});

/* ---------- page transitions ---------- */
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');if(!a||reduce)return;
  const h=a.getAttribute('href');
  if(!h||h.startsWith('#')||h.startsWith('http')||h.startsWith('mailto')||h.startsWith('tel')||a.target||e.metaKey||e.ctrlKey)return;
  const same=h.split('#')[0]===location.pathname.split('/').pop();
  if(same){return}
  e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>location.href=h,450);
});
addEventListener('pageshow',e=>{if(e.persisted)document.body.classList.remove('leaving')});

/* ---------- home: hero slideshow ---------- */
const sl=$$('.hero .slide');
if(sl.length>1&&!reduce){let i=0;setInterval(()=>{sl[i].classList.remove('on');i=(i+1)%sl.length;sl[i].classList.add('on');const c=$('.hero .count b');if(c)c.textContent=String(i+1).padStart(2,'0')},6000)}

/* ---------- home: featured carousel ---------- */
const fc=$('#featured');
if(fc){
  fc.innerHTML=['courtyard-villa','garden-penthouse','lakeview-villa','avenue-plot','sky-residence','timber-house'].map(id=>card(L.find(x=>x.id===id))).join('');
  const step=d=>{const c=fc.querySelector('.card');fc.scrollBy({left:d*(c.offsetWidth+24),behavior:reduce?'auto':'smooth'})};
  $('#fprev').addEventListener('click',()=>step(-1));$('#fnext').addEventListener('click',()=>step(1));
  fc.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
}

/* ---------- properties page ---------- */
const grid=$('#grid');
if(grid){
  const st={t:'all',loc:'all',bud:'all',sort:'feat'};
  const pre={villas:'villa',plots:'plot',residences:'residence'}[location.hash.slice(1)];if(pre)st.t=pre;
  const draw=()=>{
    const [lo,hi]=st.bud==='all'?[0,1e9]:st.bud.split('-').map(Number);
    let r=L.filter(x=>(st.t==='all'||x.k===st.t)&&(st.loc==='all'||x.loc===st.loc)&&x.cr>=lo&&x.cr<hi);
    if(st.sort==='lo')r=[...r].sort((a,b)=>a.cr-b.cr);if(st.sort==='hi')r=[...r].sort((a,b)=>b.cr-a.cr);if(st.sort==='sz')r=[...r].sort((a,b)=>b.sq-a.sq);
    $('#n').textContent=r.length===1?'1 property':r.length+' properties';
    grid.innerHTML=r.length?r.map(card).join(''):`<div class="empty"><h3>Nothing listed that matches, yet.</h3><p class="lede" style="margin:12px auto 24px">Around a third of what we sell never reaches this page. Tell us the brief and we will look privately.</p><a class="btn" href="contact.html"><span>Share your brief</span><span class="ar">→</span></a></div>`;
    $$('.chips button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===st.t));
    observe();cursorBind();
  };
  $('.chips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;st.t=b.dataset.t;history.replaceState(null,'',b.dataset.h?'#'+b.dataset.h:location.pathname);draw()});
  [['#f-loc','loc'],['#f-bud','bud'],['#f-sort','sort']].forEach(([s,k])=>$(s).addEventListener('change',e=>{st[k]=e.target.value;draw()}));
  draw();
}

/* ---------- property detail ---------- */
const pd=$('#pd');
if(pd){
  const show=()=>{
    const x=L.find(p=>p.id===location.hash.slice(1))||L[0];
    document.title=x.n+' · HA Property';
    const per=Math.round(x.cr*1e7/x.sq);
    $('#p-title').innerHTML=`<span class="mask"><span>${esc(x.n)}</span></span>`;
    $('#p-area').textContent=x.area;
    $('#p-tag').textContent=LBL[x.k]+' · '+x.st;
    $('#p-price').textContent=x.por?'Price on request':'₹'+x.cr+' Cr*';
    $('#p-facts').innerHTML=[['Configuration',x.bhk],[x.k==='plot'?'Plot area':'Built-up area',inr(x.sq)+' sq ft'],x.k==='plot'||x.st.startsWith('Possession')?['RERA no.','PRM/KA/RERA/1251/XXX']:['Approvals','OC received'],['Status',x.st]].map(([a,b])=>`<div><span>${a}</span><b>${esc(b)}</b></div>`).join('');
    $('#p-gal').innerHTML=x.img.map((m,i)=>`<button class="g${i===0?' big':''}" data-i="${i}" aria-label="Open photo ${i+1}"><img src="${pic(m,i>0)}" alt="${esc(x.n)}, photo ${i+1}"></button>`).join('')+`<span class="gcount">${x.img.length} photos</span>`;
    $('#p-gal').dataset.n=x.img.length;
    $('#p-story').textContent=x.story;
    $('#p-feat').innerHTML=x.feat.map(f=>`<li>${esc(f)}</li>`).join('');
    $('#p-near').innerHTML=x.near.map(([a,b])=>`<li><span>${esc(a)}</span><b>${esc(b)}</b></li>`).join('');
    $('#p-msg').value='I would like to view '+x.n+' ('+x.area+').';
    $('#p-more').innerHTML=L.filter(p=>p.id!==x.id&&p.k===x.k).concat(L.filter(p=>p.k!==x.k)).slice(0,3).map(card).join('');
    pd.dataset.cur=x.id;observe();cursorBind();
  };
  show();addEventListener('hashchange',()=>{show();scrollTo(0,0)});
  /* lightbox */
  const lb=$('#lb');let li=0;
  const open=i=>{const x=L.find(p=>p.id===pd.dataset.cur);li=(i+x.img.length)%x.img.length;$('#lb img').src=pic(x.img[li]);$('#lb .lc').textContent=(li+1)+' / '+x.img.length;lb.hidden=false;$('#lb .x').focus()};
  $('#p-gal').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)open(+b.dataset.i)});
  $('#lb .x').addEventListener('click',()=>lb.hidden=true);
  $('#lb .pv').addEventListener('click',()=>open(li-1));$('#lb .nx').addEventListener('click',()=>open(li+1));
  document.addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')lb.hidden=true;if(e.key==='ArrowRight')open(li+1);if(e.key==='ArrowLeft')open(li-1)});
  /* viewing days */
  const d=new Date(),days=[];for(let i=1;days.length<6;i++){const t=new Date(d);t.setDate(d.getDate()+i);if(t.getDay()!==0)days.push(t)}
  $('#days').innerHTML=days.map((t,i)=>`<button type="button" aria-pressed="${i===0}"><small>${t.toLocaleDateString('en-IN',{weekday:'short'})}</small><b>${t.getDate()}</b><small>${t.toLocaleDateString('en-IN',{month:'short'})}</small></button>`).join('');
  $('#days').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('#days button').forEach(x=>x.setAttribute('aria-pressed',x===b))});
}

/* ---------- forms ---------- */
$$('form[data-enq]').forEach(f=>f.addEventListener('submit',e=>{
  e.preventDefault();const ok=$('.ok',f),n=$('[name=name]',f).value.trim(),p=$('[name=phone]',f).value.replace(/\D/g,'');
  ok.style.display='block';
  ok.textContent=!n||p.length<10?'Please add your name and a 10-digit mobile number.':'Thank you, '+n+'. Your request is ready to send. (Preview site: connect a form endpoint to receive enquiries.)';
}));

/* ---------- reveal on scroll ---------- */
function observe(){
  if(!('IntersectionObserver' in window)||reduce){$$('.rv').forEach(e=>e.classList.add('in'));return}
  io=io||new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{rootMargin:'0px 0px -8% 0px'});
  $$('.rv:not(.in)').forEach(e=>io.observe(e));
}
observe();

/* ---------- parallax ---------- */
const px=$$('[data-px]');
if(px.length&&!reduce){
  const run=()=>{px.forEach(el=>{const r=el.parentElement.getBoundingClientRect();const p=(r.top+r.height/2-innerHeight/2)/innerHeight;el.style.transform=`translate3d(0,${(p*-parseFloat(el.dataset.px||10)).toFixed(2)}%,0)`});};
  let tk=false;addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(()=>{run();tk=false})}},{passive:true});run();
}

/* ---------- cursor ---------- */
function cursorBind(){if(!cur)return;$$('.card').forEach(c=>{if(c.dataset.cb)return;c.dataset.cb=1;c.addEventListener('mouseenter',()=>cur.classList.add('on'));c.addEventListener('mouseleave',()=>cur.classList.remove('on'))})}
if(cur){addEventListener('mousemove',e=>{cur.style.left=e.clientX+'px';cur.style.top=e.clientY+'px'},{passive:true});cursorBind()}

/* ---------- bars ---------- */
$$('[data-bar]').forEach(b=>b.style.setProperty('--w',b.dataset.bar+'%'));
}
