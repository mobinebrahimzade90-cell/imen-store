const nav=document.querySelector('.nav-links');
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.querySelectorAll('a').forEach(link=>link.classList.remove('active'));a.classList.add('active')}));


const form=document.getElementById('contactForm');const feedback=document.getElementById('formFeedback');form?.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const name=String(data.get('name')).trim();const phone=String(data.get('phone')).trim();const message=String(data.get('message')).trim();const subject=encodeURIComponent('درخواست مشاوره از وب‌سایت ایمن');const body=encodeURIComponent('نام: '+name+'\nشماره تماس: '+phone+'\nپیام: '+message);feedback.className='form-feedback';feedback.textContent='در حال آماده‌سازی پیام شما…';window.location.href='mailto:imenstore083@gmail.com?subject='+subject+'&body='+body;setTimeout(()=>{feedback.textContent='برنامه ایمیل برای ارسال پیام باز شد. متن فرم تا زمان ارسال در همین صفحه باقی می‌ماند.'},700)});

/* IMEN STORE — searchable demo catalog, product viewer, wishlist and cart */
(()=>{
const grid=document.getElementById('productGrid');if(!grid)return;
const brands=[
 {id:'aria',name:'آریا کوپلینگ',mark:'AC',color:'#e85c49'},
 {id:'zitex',name:'زیتکس',mark:'ZX',color:'#d99b37'},
 {id:'zarsim',name:'زرسیم',mark:'ZS',color:'#438ebc'},
 {id:'toosdoor',name:'توس درب',mark:'TD',color:'#718ba9'},
 {id:'aplenix',name:'اپلنیکس',mark:'AP',color:'#9579c8'},
 {id:'toos cable',name:'توس کابل',mark:'TC',color:'#319b9c'},
 {id:'simaran',name:'سیماران',mark:'SM',color:'#9b78c5'},
 {id:'classic',name:'کلاسیک',mark:'CL',color:'#55966b'}
];
const products=[
 ['aria-1','aria','کوپلینگ آتش‌نشانی آلومینیومی','اتصال شیلنگ آتش‌نشانی','اتصال نمونه برای نمایش در ویترین فروشگاه؛ مناسب معرفی گروه اتصالات و متعلقات شبکه آبرسانی آتش‌نشانی.',['بدنه آلومینیومی','اتصال سریع','کاربری آتش‌نشانی'],2450000,'coupling'],
 ['aria-2','aria','قرقره شیلنگ آتش‌نشانی','تجهیزات اطفای حریق','نمونه نمایشی قرقره شیلنگ برای آشنایی با گروه تجهیزات اطفای حریق و ملزومات نصب.',['قرقره دیواری','شیلنگ جمع‌شونده','نمونه نمایشی'],6850000,'reel'],
 ['zitex-1','zitex','دتکتور دود متعارف','تجهیزات اعلام حریق','نمونه نمایشی آشکارساز دود برای معرفی تجهیزات تشخیص زودهنگام حریق در سامانه‌های اعلام حریق.',['تشخیص دود','نصب سقفی','نمونه متعارف'],890000,'detector'],
 ['zitex-2','zitex','مرکز کنترل اعلام حریق','پنل اعلام حریق','نمونه پنل مرکزی برای نمایش گروه تجهیزات کنترل و مدیریت سیستم اعلام حریق.',['پنل مرکزی','نمایشگر وضعیت','نمونه نمایشی'],7950000,'panel'],
 ['zarsim-1','zarsim','کابل مقاوم در برابر حریق','سیم و کابل تخصصی','نمونه نمایشی کابل مقاوم حریق؛ مشخصات واقعی از جمله سطح مقطع و استاندارد باید هنگام انتخاب بررسی شود.',['ساختار چندرشته‌ای','روکش تخصصی','مشخصات قابل انتخاب'],185000,'cable'],
 ['zarsim-2','zarsim','قرقره کابل قدرت','کابل قدرت','نمونه نمایشی قرقره کابل برای معرفی گروه کابل‌های قدرت و کاربردهای صنعتی.',['کابل قدرت','قرقره صنعتی','نمونه نمایشی'],3250000,'drum'],
 ['toosdoor-1','toosdoor','درب فلزی ضدحریق','درب‌های ایمنی','نمونه نمایشی درب فلزی؛ درجه مقاومت حریق و گواهی عملکرد باید برای مدل واقعی استعلام شود.',['چهارچوب فلزی','یراق‌آلات تخصصی','ابعاد سفارشی'],24500000,'door'],
 ['toosdoor-2','toosdoor','درب دو لنگه ضدحریق','درب‌های تخصصی','نمونه نمایشی درب دو لنگه برای نمایش محصولات ورودی‌های عریض و مسیرهای خروج.',['دو لنگه','قابل سفارش در ابعاد مختلف','نمونه نمایشی'],38900000,'doubledoor'],
 ['aplenix-1','aplenix','محصول نمونه شماره ۱','معرفی در انتظار تأیید','این کارت صرفاً برای نمایش چیدمان فروشگاه ساخته شده است؛ نوع محصول اپلنیکس تا زمان دریافت کاتالوگ یا تأیید شما مشخص نشده است.',['اطلاعات فنی تأیید نشده','تصویر شماتیک','نمونه آزمایشی'],0,'placeholder'],
 ['aplenix-2','aplenix','محصول نمونه شماره ۲','معرفی در انتظار تأیید','این محصول ساختگی نیست؛ فقط جایگاه نمایشی برای تکمیل ویترین است و پس از مشخص شدن حوزه فعالیت برند جایگزین می‌شود.',['اطلاعات فنی تأیید نشده','تصویر شماتیک','نمونه آزمایشی'],0,'placeholder'],
 ['toos-1','toos cable','کابل اعلام حریق','سیم و کابل تخصصی','نمونه نمایشی کابل مورد استفاده در مدارهای اعلام حریق؛ انتخاب نهایی به مشخصات فنی پروژه وابسته است.',['کاربری اعلام حریق','ساختار چندرشته‌ای','نمونه نمایشی'],215000,'cable'],
 ['toos-2','toos cable','کابل ابزار دقیق','کابل صنعتی','نمونه نمایشی کابل ابزار دقیق برای انتقال سیگنال در کاربردهای کنترلی و صنعتی.',['انتقال سیگنال','کاربری صنعتی','نمونه نمایشی'],295000,'coil'],
 ['simaran-1','simaran','پنل مرکزی اعلام حریق','تجهیزات اعلام حریق','نمونه نمایشی پنل مرکزی برای معرفی تجهیزات پایش و مدیریت سامانه اعلام حریق.',['کنترل مرکزی','نمایش وضعیت','نمونه نمایشی'],6350000,'panel'],
 ['simaran-2','simaran','شستی اعلام حریق','تجهیزات اعلام حریق','نمونه شستی اعلام حریق برای معرفی تجهیزات فعال‌سازی دستی هشدار در ساختمان.',['فعال‌سازی دستی','نصب دیواری','نمونه نمایشی'],780000,'callpoint'],
 ['classic-1','classic','پنل دزدگیر اماکن','تجهیزات حفاظتی','نمونه نمایشی پنل مرکزی سیستم حفاظتی؛ امکانات و سازگاری باید بر اساس مدل واقعی بررسی شود.',['مرکز کنترل','ورودی حسگرها','نمونه نمایشی'],4250000,'panel'],
 ['classic-2','classic','تلفن‌کننده سیم‌کارتی','تجهیزات هشدار','نمونه نمایشی تلفن‌کننده برای معرفی گروه تجهیزات ارسال هشدار؛ قابلیت‌های واقعی به مدل محصول بستگی دارد.',['ارتباط سیم‌کارتی','ارسال هشدار','نمونه نمایشی'],2980000,'dialer']
].map(p=>({id:p[0],brandId:p[1],name:p[2],category:p[3],description:p[4],specs:p[5],price:p[6],type:p[7]}));
const faNum=n=>new Intl.NumberFormat('fa-IR').format(n);
const money=n=>n?faNum(n)+' تومان':'استعلام پس از تأیید';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function productSvg(p,variant=0){
 const bg=['#e9eff5','#e7edf2','#eef1f4'][variant%3],accent=brands.find(b=>b.id===p.brandId)?.color||'#e74732';
 let shape='';
 switch(p.type){
 case 'coupling':shape='<g fill="#c6d0d9" stroke="#718091" stroke-width="4"><path d="M125 95h170v150H125z"/><path d="M105 115h30v110h-30zM285 115h30v110h-30z"/><path d="M150 80h120v180H150z" fill="#e1e7ec"/><path d="M170 80v-18h80v18M170 260v18h80v-18" fill="none"/></g>';break;
 case 'reel':shape='<g stroke="#536579" stroke-width="9" fill="none"><circle cx="210" cy="170" r="98"/><circle cx="210" cy="170" r="70"/><circle cx="210" cy="170" r="20" fill="#aab7c4"/><path d="M210 72v196M112 170h196M141 101l138 138M279 101 141 239"/></g><path d="M302 173c42 2 35 65 3 65" fill="none" stroke="#e64b3b" stroke-width="17" stroke-linecap="round"/>';break;
 case 'detector':shape='<ellipse cx="210" cy="190" rx="112" ry="78" fill="#fff" stroke="#aab7c4" stroke-width="8"/><ellipse cx="210" cy="188" rx="80" ry="50" fill="#e1e7ec"/><circle cx="210" cy="183" r="18" fill="'+accent+'"/><path d="M145 221h130" stroke="#9eabb8" stroke-width="6" stroke-linecap="round"/>';break;
 case 'panel':shape='<rect x="115" y="58" width="190" height="230" rx="18" fill="#f9fbfd" stroke="#8292a3" stroke-width="8"/><rect x="140" y="85" width="140" height="72" rx="8" fill="#253b50"/><rect x="155" y="100" width="110" height="42" rx="4" fill="#8bc7bd"/><g fill="'+accent+'"><circle cx="160" cy="190" r="11"/><circle cx="205" cy="190" r="11"/><circle cx="250" cy="190" r="11"/></g><g stroke="#9aa8b5" stroke-width="7" stroke-linecap="round"><path d="M150 235h120M150 255h75"/></g>';break;
 case 'cable':case 'coil':shape='<g fill="none" stroke-linecap="round"><path d="M100 175c0-90 220-90 220 0s-220 90-220 0Z" stroke="#25374a" stroke-width="32"/><path d="M118 175c0-64 184-64 184 0s-184 64-184 0Z" stroke="'+accent+'" stroke-width="22"/><path d="M140 175c0-39 140-39 140 0s-140 39-140 0Z" stroke="#25374a" stroke-width="17"/></g>';break;
 case 'drum':shape='<g><ellipse cx="210" cy="100" rx="90" ry="35" fill="#c7d1db" stroke="#77899a" stroke-width="7"/><path d="M120 100v150c0 25 180 25 180 0V100" fill="#aab8c6" stroke="#77899a" stroke-width="7"/><ellipse cx="210" cy="250" rx="90" ry="35" fill="#dbe2e9" stroke="#77899a" stroke-width="7"/><path d="M120 135h180M120 210h180" stroke="#77899a" stroke-width="7"/></g>';break;
 case 'door':case 'doubledoor':shape='<rect x="115" y="45" width="190" height="260" rx="5" fill="#9ba9b7" stroke="#536579" stroke-width="9"/><rect x="132" y="62" width="156" height="226" fill="#cbd4dc" stroke="#718294" stroke-width="5"/><path d="M210 65v220" stroke="#8493a2" stroke-width="5"/><circle cx="270" cy="178" r="7" fill="'+accent+'"/>';break;
 case 'callpoint':shape='<rect x="145" y="65" width="130" height="220" rx="14" fill="#f8fafc" stroke="#8a9aaa" stroke-width="8"/><rect x="165" y="100" width="90" height="95" rx="8" fill="'+accent+'"/><path d="M182 145h56" stroke="#fff" stroke-width="8" stroke-linecap="round"/><rect x="178" y="220" width="64" height="25" rx="5" fill="#d9e1e8"/>';break;
 case 'dialer':shape='<rect x="125" y="58" width="170" height="240" rx="24" fill="#f9fbfd" stroke="#8494a4" stroke-width="8"/><rect x="150" y="82" width="120" height="65" rx="8" fill="#253b50"/><g fill="#aab7c4"><circle cx="170" cy="180" r="11"/><circle cx="210" cy="180" r="11"/><circle cx="250" cy="180" r="11"/><circle cx="170" cy="220" r="11"/><circle cx="210" cy="220" r="11"/><circle cx="250" cy="220" r="11"/></g>';break;
 default:shape='<rect x="110" y="70" width="200" height="200" rx="26" fill="#fff" stroke="#9aa9b8" stroke-width="8"/><path d="M150 170h120M210 110v120" stroke="'+accent+'" stroke-width="14" stroke-linecap="round"/>';
 }
 const angle=variant===1?'rotate(-5 210 180)':variant===2?'rotate(5 210 180)':'';
 return 'data:image/svg+xml;charset=UTF-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 340"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="'+bg+'"/><stop offset="1" stop-color="#d7e0e9"/></linearGradient><filter id="s"><feDropShadow dx="0" dy="15" stdDeviation="13" flood-color="#27384a" flood-opacity=".18"/></filter></defs><rect width="420" height="340" rx="26" fill="url(#g)"/><circle cx="350" cy="65" r="65" fill="'+accent+'" opacity=".08"/><circle cx="65" cy="280" r="85" fill="'+accent+'" opacity=".06"/><g filter="url(#s)" transform="'+angle+'">'+shape+'</g><text x="210" y="319" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#7b8998" letter-spacing="3">IMEN • SAMPLE</text></svg>');
}
let activeBrand='all',query='',activeProduct=null,slide=0;
const validProductIds=new Set(products.map(product=>product.id));
const readSavedList=key=>{
 try{
  const value=JSON.parse(localStorage.getItem(key)||'[]');
  if(!Array.isArray(value))return[];
  if(key==='imenDemoCart')return value.filter(item=>item&&validProductIds.has(item.id)).map(item=>({id:item.id,qty:Math.max(1,Math.min(99,Math.floor(Number(item.qty)||1)))}));
  return [...new Set(value.filter(id=>typeof id==='string'&&validProductIds.has(id)))];
 }catch{return[]}
};
let cart=readSavedList('imenDemoCart'),wishlist=readSavedList('imenDemoWish');
const filterBox=document.getElementById('brandFilters'),search=document.getElementById('productSearch'),count=document.getElementById('shopResultCount'),empty=document.getElementById('shopEmpty');
filterBox.innerHTML='<button class="brand-filter active" data-brand="all" type="button">همه برندها <span>۱۶</span></button>'+brands.map(b=>'<button class="brand-filter" data-brand="'+b.id+'" type="button"><i style="--filter-color:'+b.color+'">'+b.mark+'</i>'+b.name+'</button>').join('');
function render(){
 const list=products.filter(p=>(activeBrand==='all'||p.brandId===activeBrand)&&(!query||(p.name+' '+p.category+' '+brands.find(b=>b.id===p.brandId).name).toLowerCase().includes(query)));
 grid.innerHTML=list.map(p=>{const b=brands.find(x=>x.id===p.brandId),isWish=wishlist.includes(p.id);return '<article class="product-card" data-product="'+p.id+'" style="--product-accent:'+b.color+'"><button class="product-open" data-open-product="'+p.id+'" type="button" aria-label="مشاهده '+esc(p.name)+'"><span class="product-visual"><img loading="lazy" decoding="async" src="'+productSvg(p)+'" alt="تصویر شماتیک '+esc(p.name)+'"><span class="product-brand-chip">'+b.name+'</span><span class="product-quick">مشاهده جزئیات <b>↙</b></span></span><span class="product-card-info"><small>'+esc(p.category)+'</small><strong>'+esc(p.name)+'</strong><span class="product-card-price">'+money(p.price)+'</span></span></button><div class="product-card-actions"><button type="button" class="mini-action wish-toggle '+(isWish?'selected':'')+'" data-wish="'+p.id+'" aria-label="افزودن به علاقه‌مندی" aria-pressed="'+(isWish?'true':'false')+'">♡</button><button type="button" class="mini-action cart-toggle" data-cart="'+p.id+'">افزودن به سبد <span>＋</span></button></div></article>'}).join('');
 if(count)count.textContent=faNum(list.length)+' محصول';empty.hidden=!!list.length;
}
function persist(){try{localStorage.setItem('imenDemoCart',JSON.stringify(cart));localStorage.setItem('imenDemoWish',JSON.stringify(wishlist));}catch(error){console.warn('ذخیره‌سازی محلی در این مرورگر در دسترس نیست.',error);}}
function updateCart(){
 document.getElementById('cartCount').textContent=faNum(cart.reduce((s,x)=>s+x.qty,0));
 const items=document.getElementById('cartItems');items.innerHTML=cart.length?cart.map(x=>{const p=products.find(z=>z.id===x.id);return '<div class="cart-item"><img src="'+productSvg(p)+'" alt=""><div><b>'+esc(p.name)+'</b><small>'+esc(brands.find(b=>b.id===p.brandId).name)+'</small><strong>'+money(p.price)+'</strong><div class="cart-qty"><button data-qty="'+p.id+'" data-delta="-1">−</button><span>'+faNum(x.qty)+'</span><button data-qty="'+p.id+'" data-delta="1">+</button><button class="cart-remove" data-remove="'+p.id+'">حذف</button></div></div></div>'}).join(''):'<div class="cart-empty">سبد خریدت هنوز خالی است.<br><small>از بین محصولات نمونه، موردی را اضافه کن.</small></div>';
 const total=cart.reduce((s,x)=>s+(products.find(p=>p.id===x.id)?.price||0)*x.qty,0);
 document.getElementById('cartTotal').textContent=money(total);
}
function addCart(id){if(!validProductIds.has(id))return;const x=cart.find(x=>x.id===id);if(x)x.qty=Math.min(99,x.qty+1);else cart.push({id,qty:1});persist();updateCart();}
function toggleWish(id){wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];persist();render();if(activeProduct?.id===id)document.getElementById('modalAddWish').classList.toggle('selected',wishlist.includes(id));}
const modal=document.getElementById('productModal');
let lastFocusedElement=null;
function openProduct(id){if(document.getElementById('cartDrawer').classList.contains('open'))closeCart();lastFocusedElement=document.activeElement;activeProduct=products.find(p=>p.id===id);if(!activeProduct)return;slide=0;const b=brands.find(x=>x.id===activeProduct.brandId);document.getElementById('modalBrand').textContent=b.name+' • '+activeProduct.category;document.getElementById('modalProductTitle').textContent=activeProduct.name;document.getElementById('modalDescription').textContent=activeProduct.description;document.getElementById('modalSpecs').innerHTML=activeProduct.specs.map(s=>'<span>'+esc(s)+'</span>').join('');document.getElementById('modalPrice').textContent=money(activeProduct.price);document.getElementById('modalAddWish').classList.toggle('selected',wishlist.includes(id));document.getElementById('modalAddWish').textContent=wishlist.includes(id)?'♥ ذخیره شده':'♡ علاقه‌مندی';document.getElementById('modalAddCart').onclick=()=>addCart(id);modal.inert=false;modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.classList.add('shop-modal-open');renderGallery();modal.querySelector('.modal-close')?.focus();}
function renderGallery(){document.getElementById('modalMainImage').innerHTML='<img src="'+productSvg(activeProduct,slide)+'" alt="نمای '+(slide+1)+' از '+esc(activeProduct.name)+'">';document.getElementById('galleryDots').innerHTML=[0,1,2].map(i=>'<button type="button" data-slide="'+i+'" class="'+(i===slide?'active':'')+'" aria-label="تصویر '+(i+1)+'"></button>').join('');}
function closeModal(){if(!modal.classList.contains('open'))return;modal.classList.remove('open');modal.setAttribute('aria-hidden','true');modal.inert=true;document.body.classList.toggle('shop-modal-open',document.getElementById('cartDrawer').classList.contains('open'));if(lastFocusedElement?.isConnected)lastFocusedElement.focus();}
let lastCartFocus=null;
function openCart(){if(modal.classList.contains('open'))closeModal();const drawer=document.getElementById('cartDrawer');lastCartFocus=document.activeElement;drawer.inert=false;drawer.classList.add('open');drawer.setAttribute('aria-hidden','false');document.body.classList.add('shop-modal-open');drawer.querySelector('.cart-head button')?.focus();}
function closeCart(){const drawer=document.getElementById('cartDrawer');if(!drawer.classList.contains('open'))return;drawer.classList.remove('open');drawer.setAttribute('aria-hidden','true');drawer.inert=true;document.body.classList.toggle('shop-modal-open',modal.classList.contains('open'));if(lastCartFocus?.isConnected)lastCartFocus.focus();}
let searchFrame=0;search.addEventListener('input',()=>{if(searchFrame)cancelAnimationFrame(searchFrame);searchFrame=requestAnimationFrame(()=>{query=search.value.trim().toLowerCase();render();searchFrame=0;});},{passive:true});
filterBox.addEventListener('click',e=>{const b=e.target.closest('[data-brand]');if(!b)return;activeBrand=b.dataset.brand;filterBox.querySelectorAll('.brand-filter').forEach(x=>x.classList.toggle('active',x===b));render();});
document.getElementById('clearBrandFilter').addEventListener('click',()=>{activeBrand='all';query='';search.value='';filterBox.querySelectorAll('.brand-filter').forEach(x=>x.classList.toggle('active',x.dataset.brand==='all'));render();});
grid.addEventListener('click',e=>{const open=e.target.closest('[data-open-product]');const wish=e.target.closest('[data-wish]');const add=e.target.closest('[data-cart]');if(open){openProduct(open.dataset.openProduct);return;}if(wish){toggleWish(wish.dataset.wish);return;}if(add){addCart(add.dataset.cart);add.classList.add('added');add.textContent='اضافه شد ✓';setTimeout(()=>{if(add.isConnected){add.classList.remove('added');add.innerHTML='افزودن به سبد <span>＋</span>'}},1200);}});
document.getElementById('modalAddWish').addEventListener('click',()=>{toggleWish(activeProduct.id);document.getElementById('modalAddWish').textContent=wishlist.includes(activeProduct.id)?'♥ ذخیره شده':'♡ علاقه‌مندی';});
document.getElementById('galleryNext').addEventListener('click',()=>{slide=(slide+1)%3;renderGallery();});document.getElementById('galleryPrev').addEventListener('click',()=>{slide=(slide+2)%3;renderGallery();});
document.getElementById('galleryDots').addEventListener('click',e=>{const b=e.target.closest('[data-slide]');if(b){slide=Number(b.dataset.slide);renderGallery();}});
modal.addEventListener('click',e=>{if(e.target.matches('[data-close-modal]'))closeModal();});
document.getElementById('openCart').addEventListener('click',openCart);document.getElementById('cartDrawer').addEventListener('click',e=>{if(e.target.matches('[data-close-cart]'))closeCart();});
document.getElementById('cartItems').addEventListener('click',e=>{const q=e.target.closest('[data-qty]'),r=e.target.closest('[data-remove]');if(q){const x=cart.find(x=>x.id===q.dataset.qty);if(!x)return;x.qty=Math.max(0,Math.min(99,x.qty+Number(q.dataset.delta)));if(x.qty<1)cart=cart.filter(y=>y.id!==x.id);}if(r)cart=cart.filter(x=>x.id!==r.dataset.remove);persist();updateCart();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(modal.classList.contains('open'))closeModal();else if(document.getElementById('cartDrawer').classList.contains('open'))closeCart();}const activeDialog=modal.classList.contains('open')?modal:(document.getElementById('cartDrawer').classList.contains('open')?document.getElementById('cartDrawer'):null);if(activeDialog&&e.key==='Tab'){const nodes=[...activeDialog.querySelectorAll('button:not([disabled]),a[href],input,textarea,select,[tabindex]:not([tabindex="-1"])')].filter(node=>node.getClientRects().length);const first=nodes[0],last=nodes[nodes.length-1];if(!nodes.length)return;if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}if(modal.classList.contains('open')&&e.key==='ArrowRight'){slide=(slide+1)%3;renderGallery();}if(modal.classList.contains('open')&&e.key==='ArrowLeft'){slide=(slide+2)%3;renderGallery();}});
render();updateCart();
})();
