// Misseto Bonsai Club — shared script.
// TO ADD A TREE: put two photos in /images (name.jpg large, name-s.jpg small) and add a line below.
// c = 'ever' (evergreen), 'dec' (deciduous) or 'det' (close-up)
{
const TREES=[
{id:'holly',n:'Winterberry holly',l:'Ilex verticillata',c:'dec',s:'Multi-trunk',d:'A native deciduous holly. After its leaves drop, the bare branches stay loaded with red berries through early winter.'},
{id:'juniper',n:'Juniper',l:'Juniperus',c:'ever',s:'Informal upright',d:'A twisting silver trunk and one long, low branch reaching out to the right give this tree its windswept feel.'},
{id:'juniper-roots',n:'Juniper roots',l:'Close-up of the juniper',c:'det',s:'Nebari',d:'The spreading surface roots (nebari) of the same juniper, set in moss. Strong roots make a tree look old and settled.'},
{id:'maple-forest',n:'Japanese maple forest',l:'Acer palmatum',c:'dec',s:'Group planting (yose-ue)',d:'Many trunks in one shallow oval pot, planted as a small grove and caught here in full autumn colour.'},
{id:'cedar-spire',n:'Eastern white cedar',l:'Thuja occidentalis',c:'ever',s:'Informal upright with jin',d:'A tall, bleached spire of deadwood (jin) rises through wide, layered branches.'},
{id:'dawn-redwood',n:'Dawn redwood',l:'Metasequoia glyptostroboides',c:'dec',s:'Informal upright, with accent plant',d:'A deciduous conifer in its copper autumn colour, shown with a small accent planting on its own stand.'},
{id:'hinoki',n:'Hinoki cypress',l:'Chamaecyparis obtusa',c:'ever',s:'Informal upright',d:'A small cypress with tidy, layered foliage pads along a gently curving trunk.'},
{id:'japanese-maple',n:'Japanese maple',l:'Acer palmatum',c:'dec',s:'Informal upright',d:'A single trunk with fine branching and delicate leaves, in a green glazed oval pot.'},
{id:'juniper-rosewood',n:'Juniper',l:'Juniperus',c:'ever',s:'Formal upright (chokkan)',d:'Dense foliage pads, bright deadwood accents and white sand around the base, shown on a rosewood stand.'},
{id:'maple-sculptural',n:'Maple',l:'Acer, likely sugar maple',c:'dec',s:'In a sculptural container',d:'A native maple in autumn yellows, planted in an unusual folded-slab container with moss and stone.'},
{id:'pine',n:'Pine',l:'Pinus, likely mugo or Scots',c:'ever',s:'Informal upright',d:'An old, deeply textured trunk with layered branches and short, dense needles.'}
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);


// Home page: hero slideshow with show placard
const slides=$('slides');
if(slides){
  const pick=['holly','maple-forest','juniper','dawn-redwood','cedar-spire','maple-sculptural'].map(id=>TREES.find(t=>t.id===id));
  slides.innerHTML=pick.map((t,i)=>`<img src="${t.id}.jpg" alt="${esc(t.n)} bonsai" ${i?'loading="lazy"':'fetchpriority="high"'} class="${i?'':'on'}">`).join('');
  const dots=$('dots');dots.innerHTML=pick.map((t,i)=>`<button aria-label="Show ${esc(t.n)}" aria-current="${i===0}"></button>`).join('');
  const imgs=[...slides.children],bs=[...dots.children];let k=0,timer=null;
  const show=i=>{k=(i+pick.length)%pick.length;imgs.forEach((m,j)=>m.classList.toggle('on',j===k));bs.forEach((b,j)=>b.setAttribute('aria-current',j===k));const t=pick[k];$('pname').textContent=t.n;$('plat').textContent=t.l;$('plink').href=`gallery.html#${t.id}`};
  const still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const go=()=>{clearInterval(timer);if(!still)timer=setInterval(()=>show(k+1),5500)};
  bs.forEach((b,i)=>b.addEventListener('click',()=>{show(i);go()}));
  show(0);go();
}
// Home page: rolling strip of every tree (doubled so it loops)
const track=$('track');
if(track){const h=TREES.map(t=>`<a href="gallery.html#${t.id}" aria-label="${esc(t.n)}"><img src="${t.id}-s.jpg" onerror="this.onerror=null;this.src='${t.id}.jpg'" alt="" loading="lazy"></a>`).join('');track.innerHTML=h+h}

// Home page: featured trees link into the gallery
const feat=$('featured');
if(feat){feat.innerHTML=['holly','juniper','maple-forest'].map(id=>{const t=TREES.find(x=>x.id===id);return `<a class="card" href="gallery.html#${t.id}"><img src="${t.id}-s.jpg" onerror="this.onerror=null;this.src='${t.id}.jpg'" alt="${esc(t.n)} bonsai" loading="lazy"><div><h3>${esc(t.n)}</h3><p>${esc(t.s)}</p></div></a>`}).join('')}

// Gallery page
const grid=$('grid'),dlg=$('dlg');
if(grid&&dlg){
  let shown=TREES.slice(),cur=0;
  const render=f=>{shown=f==='all'?TREES.slice():TREES.filter(t=>t.c===f);grid.innerHTML=shown.map((t,i)=>`<button class="card" data-i="${i}" aria-label="Open ${esc(t.n)}"><span class="no">No. ${String(TREES.indexOf(t)+1).padStart(2,'0')}</span><img src="${t.id}-s.jpg" onerror="this.onerror=null;this.src='${t.id}.jpg'" alt="${esc(t.n)} bonsai" loading="lazy"><div><h3>${esc(t.n)}</h3><p>${esc(t.s)}</p></div></button>`).join('')};
  const setChip=f=>document.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',x.dataset.f===f));
  render('all');
  if($('count'))$('count').textContent=`${TREES.length} trees from our latest show`;
  document.querySelectorAll('.chip').forEach(b=>b.addEventListener('click',()=>{setChip(b.dataset.f);render(b.dataset.f)}));
  const fill=()=>{const t=shown[cur];$('dimg').src=`${t.id}.jpg`;$('dimg').alt=`${t.n} bonsai`;$('dtag').textContent=t.s;$('dname').textContent=t.n;$('dlat').textContent=t.l;$('dnote').textContent=t.d;$('dcount').textContent=`${cur+1} of ${shown.length}`};
  const openAt=i=>{cur=i;fill();if(!dlg.open){try{dlg.showModal()}catch(e){dlg.setAttribute('open','')}}};
  const step=d=>{cur=(cur+d+shown.length)%shown.length;fill()};
  grid.addEventListener('click',e=>{const c=e.target.closest('.card');if(c)openAt(+c.dataset.i)});
  $('prev').addEventListener('click',()=>step(-1));$('next').addEventListener('click',()=>step(1));
  $('close').addEventListener('click',()=>dlg.close());
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
  document.addEventListener('keydown',e=>{if(!dlg.open)return;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
  let sx=null;$('dimg').addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});
  $('dimg').addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)step(dx<0?1:-1);sx=null});
  // open a tree straight from a link like gallery.html#holly
  const fromHash=()=>{const id=location.hash.slice(1);const i=TREES.findIndex(t=>t.id===id);if(i>=0){setChip('all');render('all');openAt(i)}};
  fromHash();window.addEventListener('hashchange',fromHash);
}

// Contact page. Paste your Formspree link into the form's action in contact.html.
const f=$('f');
if(f){f.addEventListener('submit',e=>{const ok=$('ok'),nm=$('nm').value.trim(),em=$('em').value.trim();
  if(!nm||!/^\S+@\S+\.\S+$/.test(em)){e.preventDefault();ok.style.display='block';ok.textContent='Please add your name and a valid email address.';return}
  if(f.action.includes('YOUR_FORM_ID')){e.preventDefault();ok.style.display='block';ok.textContent=`Thanks, ${nm}! The form isn't connected yet. Please email us directly for now.`}
});}
}
