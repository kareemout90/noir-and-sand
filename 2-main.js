const products=[
 {id:1,n:'Crochet Knit Top',p:890,c:'women',i:'p1',b:'New'},
 {id:2,n:'Sage Cotton Tee',p:420,c:'men',i:'p2'},
 {id:3,n:'Colour Tee Pack (3)',p:1190,c:'men',i:'p3',b:'Best seller'},
 {id:4,n:'Street Graphic Tee',p:540,c:'women',i:'p4'},
 {id:5,n:'Denim & Knit Winter Set',p:1450,c:'women',i:'p5',b:'New'},
 {id:6,n:'Rust Bomber Jacket',p:1390,c:'men',i:'p6'}
];
const $=s=>document.querySelector(s);
let filter='all';
let cart=JSON.parse(localStorage.getItem('ns_cart')||'[]');
const fmt=n=>n.toLocaleString('en-US')+' EGP';

function renderGrid(){
  $('#grid').innerHTML=products.filter(x=>filter==='all'||x.c===filter).map(x=>`
   <article class="card">
     <div class="imgwrap"><img src="img/${x.i}.jpg" alt="${x.n}" >
       ${x.b?`<span class="badge">${x.b}</span>`:''}
       <button class="add" data-add="${x.id}">Add to bag</button></div>
     <div class="mt-3 flex justify-between gap-2"><div><h3 class="font-medium text-sm md:text-base">${x.n}</h3><p class="text-xs text-noir/50 capitalize">${x.c}</p></div>
     <p class="font-semibold text-sm md:text-base whitespace-nowrap">${fmt(x.p)}</p></div>
   </article>`).join('');
}
function setFilter(f){
  filter=f;
  document.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c.dataset.filter===f));
  renderGrid();
}
$('#filters').onclick=e=>{const b=e.target.closest('.chip');if(b)setFilter(b.dataset.filter)};
document.querySelectorAll('.navlink').forEach(a=>a.addEventListener('click',()=>setFilter(a.dataset.filter)));

function save(){localStorage.setItem('ns_cart',JSON.stringify(cart));renderCart()}
function renderCart(){
  const count=cart.reduce((a,b)=>a+b.q,0);
  $('#cartCount').textContent=count;
  const total=cart.reduce((a,b)=>a+b.q*products.find(p=>p.id===b.id).p,0);
  $('#total').textContent=fmt(total);
  $('#items').innerHTML=cart.length?cart.map(it=>{const p=products.find(x=>x.id===it.id);return `
   <div class="flex gap-4"><img src="img/${p.i}.jpg" alt="" class="w-20 h-24 object-cover rounded-xl">
     <div class="flex-1"><p class="font-medium text-sm">${p.n}</p><p class="text-sm text-noir/60">${fmt(p.p)}</p>
       <div class="mt-2 flex items-center gap-3"><button class="qbtn" data-q="-1" data-id="${p.id}">-</button><span class="text-sm">${it.q}</span><button class="qbtn" data-q="1" data-id="${p.id}">+</button>
       <button class="ml-auto text-xs underline text-noir/50" data-rm="${p.id}">Remove</button></div></div></div>`}).join(''):'<p class="text-noir/50 text-center mt-16">Your bag is empty.</p>';
}
function toast(t){const e=$('#toast');e.textContent=t;e.style.opacity=1;clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.opacity=0,1800)}
function openCart(o){if(o){const t=$('#toast');clearTimeout(toast.t);t.style.opacity=0}$('#drawer').classList.toggle('translate-x-full',!o);$('#overlay').classList.toggle('hidden',!o)}

$('#grid').addEventListener('click',e=>{
  const b=e.target.closest('[data-add]');if(!b)return;
  const id=+b.dataset.add,it=cart.find(x=>x.id===id);
  it?it.q++:cart.push({id,q:1});save();toast('Added to bag');
});
$('#items').addEventListener('click',e=>{
  const q=e.target.closest('[data-q]'),r=e.target.closest('[data-rm]');
  if(q){const it=cart.find(x=>x.id==q.dataset.id);it.q+=+q.dataset.q;if(it.q<1)cart=cart.filter(x=>x!==it);save()}
  if(r){cart=cart.filter(x=>x.id!=r.dataset.rm);save()}
});
$('#cartBtn').onclick=()=>openCart(true);
$('#closeCart').onclick=$('#overlay').onclick=()=>openCart(false);
$('#checkout').onclick=()=>{
  if(!cart.length){toast('Your bag is empty');return}
  cart=[];save();openCart(false);toast('Demo order placed. No payment taken.');
};
$('#news').addEventListener('submit',e=>{
  e.preventDefault();const v=$('#email').value.trim(),m=$('#newsMsg');
  m.textContent=/^\S+@\S+\.\S+$/.test(v)?'You are on the list. (Demo, nothing is stored.)':'Please enter a valid email.';
});
renderGrid();renderCart();
