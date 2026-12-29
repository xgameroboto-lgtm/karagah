/* ===== آمار بازیکنان، لایک، دفتر یادداشت و ارتباط با ادمین =====
   برنامه‌نویسی و پشتیبانی کد: azm.molaie@gmail.com
   فقط شمارش‌ها، شکلک، لقب و متن یادداشت فرستاده می‌شود. معماها، جواب‌ها و جای گنج هرگز از دستگاه بیرون نمی‌روند.
   تا وقتی NET_URL خالی است یا اینترنت نیست، این بخش‌ها دیده نمی‌شوند و بازی عادی کار می‌کند. */
const NET_URL='__NET__',ADMIN_MAIL='xgameroboto@gmail.com';
const NET=(()=>{
  const K='karagah-net-1',FEW=20,q$=(s,e=document)=>e.querySelector(s),still=()=>document.body.classList.contains('calm')||matchMedia('(prefers-reduced-motion:reduce)').matches;
  const rid=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),x=>x.toString(16).padStart(2,'0')).join('');
  let st={id:rid(),played:0,find:0,liked:0,sent:0,q:[],note:0};
  try{Object.assign(st,JSON.parse(localStorage.getItem(K)||'{}'))}catch(e){}
  const keep=()=>{try{localStorage.setItem(K,JSON.stringify(st))}catch(e){}};
  const ready=/^https?:/.test(NET_URL);let N=null,chain=Promise.resolve(),shown=0;
  async function post(b,ms=14000){const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);
    try{const r=await fetch(NET_URL,{method:'POST',headers:{'content-type':'text/plain'},body:JSON.stringify(b),credentials:'omit',redirect:'follow',signal:c.signal}),j=await r.json();if(typeof j.p==='number')N={p:j.p,f:j.f,l:j.l};return j}finally{clearTimeout(t)}}
  /* صف: اگر اینترنت نبود، شمارش می‌ماند تا دفعهٔ بعد */
  async function drain(){
    while(st.q.length){const e=st.q[0],r=await post({...e,v:NET_V,id:st.id});if(!r.ok&&r.why!=='bad')throw 0;
      if(r.no)st.find=r.no;st.q=st.q.filter(x=>x.o!==e.o);keep()}
    if(st.liked!==st.sent){const w=st.liked;st.lo??=rid();const r=await post({a:'like',on:w,o:st.lo,v:NET_V,id:st.id});if(r.ok)st.sent=w;delete st.lo;keep();if(!r.ok)throw 0;if(st.liked!==w)return drain()}
    if(!N)await post({a:'get'})}
  const flush=()=>{if(!ready)return;chain=chain.then(drain).catch(()=>{}).then(fill)};
  const push=e=>{if(!ready)return;st.q.push({...e,o:rid()});if(st.q.length>20)st.q.splice(1,1);keep();flush()};
  const play=()=>{if(st.played||!ready)return;st.played=1;push({a:'play'})};
  const done=()=>{if(!ready)return;play();const first=!st.finder;st.finder=1;push({a:'done',first})};

  /* ===== نقش‌ها ===== */
  const H='M0 40C-52 4-44-38-18-38C-6-38 0-28 0-22C0-28 6-38 18-38C44-38 52 4 0 40Z';
  const seal=`<svg class="nseal" viewBox="-52 -48 104 98" aria-hidden="true"><defs><filter id="nink" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="3" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="9"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -7 4.700" result="m"/><feComposite in="d" in2="m" operator="in"/></filter></defs><path class="nghost" d="${H}"/><g class="nprint" filter="url(#nink)"><path d="${H}"/><path d="${H}" transform="translate(0 -1) scale(.84)" class="nl"/><circle cx="-4" cy="-8" r="12" class="nl"/><path d="M5 1L16 13" class="nl nh"/><path d="M-10-10Q-7-15-1-14" class="nl"/></g></svg>`;
  const heart=`<svg viewBox="-52 -48 104 98" aria-hidden="true"><path d="${H}"/></svg>`;
  const FN=['خنده','ذوق','عاشق','فکر','تعجب','گیج'],FC=['#ffd23f','#ffb03b','#ff8a80','#8fd3e8','#c7b2f0','#b9d98a'];
  const FP=['<path d="M-20-8Q-14-16-8-8M8-8Q14-16 20-8"/><path d="M-20 6Q0 34 20 6Z" fill="#3b2314"/>','<path d="M-14-20V-6M-21-13H-7M14-20V-6M7-13H21"/><path d="M-18 10Q0 26 18 10"/>','<path d="M-14-3C-30-14-20-24-14-16C-8-24 2-14-14-3ZM14-3C-2-14 8-24 14-16C20-24 30-14 14-3Z" fill="#c2261c" stroke="none"/><path d="M-14 12Q0 24 14 12"/>','<path d="M-20-18L-8-14M8-18Q14-23 20-18"/><circle cx="-13" cy="-6" r="3.500" fill="#3b2314"/><circle cx="14" cy="-8" r="3.500" fill="#3b2314"/><path d="M-6 16L12 12"/>','<circle cx="-14" cy="-10" r="5" fill="#3b2314"/><circle cx="14" cy="-10" r="5" fill="#3b2314"/><ellipse cy="16" rx="7" ry="10" fill="#3b2314"/>','<path d="M-20-16L-8-4M-8-16L-20-4"/><circle cx="14" cy="-9" r="7"/><path d="M-16 16Q-8 8 0 16T16 16"/>'];
  const face=i=>`<svg class="nface" viewBox="-42 -42 84 84" role="img" aria-label="${FN[i]}"><circle r="37" fill="${FC[i]}" stroke="#3b2314" stroke-width="5"/><g fill="none" stroke="#3b2314" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${FP[i]}</g></svg>`;
  const NICK=['روباه','جغد','گربه','خرس','خرگوش','لاک‌پشت','پلنگ','کلاغ'],READY=['خیلی خندیدیم','معماها سخت بود','باز هم بسازید','نقشه‌اش قشنگ بود'];

  /* ===== تکه‌هایی که در صفحه‌ها می‌نشینند ===== */
  const like=big=>`<button type="button" class="nlike ${big?'big':''}" data-nlike aria-pressed="false">${seal}<span><b class="nlt">${big?'مُهر دوستت دارم':'لایک'}</b><i data-nl></i></span></button>`;
  const open=`<button type="button" class="nopen" data-nopen>دفتر یادداشت کارآگاه‌ها</button>`;
  const mail=`<p class="nmail">ارتباط با ادمین: <a href="mailto:${ADMIN_MAIL}" dir="ltr">${ADMIN_MAIL}</a></p>`;
  const home=()=>`<section class="nt nhome" data-net hidden aria-label="آمار بازی"><p class="nplq" data-np></p><div class="nrow">${like(0)}${open}</div></section>`;
  const win=()=>`<section class="nt nwin" data-net hidden aria-label="نظر تو"><p class="nno" data-nw></p>${like(1)}<p class="nthx" role="status"></p>${open}</section>`;
  const num=()=>`<span data-net hidden data-nw></span>`;
  const likes=()=>N.l+(st.liked-st.sent);
  const count=(el,pre,n,post)=>{const put=k=>el.innerHTML=`${pre}<b>${fa(k)}</b>${post}`;if(still()||shown===n)return put(shown=n);const a=shown,t0=performance.now();shown=n;const f=t=>{if(!el.isConnected)return;const x=Math.min(1,Math.max(0,(t-t0)/1300));put(Math.round(a+(n-a)*(1-(1-x)**3)));if(x<1)requestAnimationFrame(f)};put(a);requestAnimationFrame(f)};
  function likeUI(){document.querySelectorAll('[data-nlike]').forEach(b=>{b.classList.toggle('on',!!st.liked);b.setAttribute('aria-pressed',!!st.liked);q$('[data-nl]',b).textContent=fa(Math.max(0,likes()));b.setAttribute('aria-label',`${st.liked?'پس گرفتن لایک':'لایک'}، ${fa(Math.max(0,likes()))} لایک`)})}
  function fill(){if(!N)return;
    document.querySelectorAll('[data-net]').forEach(e=>{if(!e.closest('.nwait'))e.hidden=false});
    const p=q$('[data-np]');if(p&&p.dataset.n!=N.p){p.dataset.n=N.p;if(N.p<FEW)p.textContent='از اولین کارآگاه‌های این ماجرا باش!';else{shown=p.dataset.up?shown:0;p.dataset.up=1;count(p,'تا امروز ',N.p,' کارآگاه وارد ماجرا شده‌اند')}}
    const w=q$('[data-nw]');if(w)w.innerHTML=N.p<FEW?'تو از اولین کارآگاه‌های این ماجرایی!':st.find?`تو کارآگاه شمارهٔ <b>${fa(st.find)}</b> هستی که گنج را پیدا کرد!`:'';
    likeUI()}
  function mount(root=document){
    root.querySelectorAll('[data-nlike]').forEach(b=>b.onclick=e=>{e.stopPropagation();stamp(b)});
    root.querySelectorAll('[data-nopen]').forEach(b=>b.onclick=e=>{e.stopPropagation();SFX.tap();board()});
    fill()}
  function stamp(b){st.liked=st.liked?0:1;keep();likeUI();const t=b.parentNode.querySelector('.nthx');
    if(st.liked){tone(120,0,.16,'sine',.3);tone(660,.1,.16,'sine',.1);tone(880,.2,.26,'sine',.1);
      if(!still()){b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit');for(let i=0;i<9;i++){const h=document.createElement('i');h.className='nhrt';h.innerHTML=heart;h.style.cssText=`--a:${Math.round((i-4)*26+Math.random()*12)}px;--h:${-60-Math.round(Math.random()*60)}px;--s:${(.6+Math.random()*.7).toFixed(2)};--d:${(i%3)*.05}s`;b.append(h);setTimeout(()=>h.remove(),1300)}}
      const m='ممنون کارآگاه! مُهرت ثبت شد';t?t.textContent=m:toast(m)}else{SFX.tap();if(t)t.textContent=''}
    flush()}

  /* ===== دفتر یادداشت: تختهٔ چوب‌پنبه ===== */
  const W=document.createElement('div');W.id='nb';W.hidden=true;W.setAttribute('role','dialog');W.setAttribute('aria-modal','true');W.setAttribute('aria-label','دفتر یادداشت کارآگاه‌ها');document.body.append(W);
  let back=null,F={e:-1,k:0,x:'',o:''};
  const shutB=()=>{if(W.hidden)return;W.hidden=true;for(const s of['#app','#top'])q$(s).inert=false;document.documentElement.classList.remove('nlock');back?.isConnected&&back.focus({preventScroll:true})};
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!W.hidden){e.stopPropagation();shutB()}},true);
  addEventListener('popstate',shutB);addEventListener('hashchange',shutB);
  const paper=(n,i)=>{const a=document.createElement('article');a.className='npap p'+i%4;a.innerHTML=`${face(n.e)}<b>کارآگاه ${NICK[n.k]}</b>`;if(n.x){const p=document.createElement('p');p.textContent=n.x;a.append(p)}if(n.r){const p=document.createElement('p');p.className='nrep';const h=document.createElement('small');h.textContent='پاسخ سازندهٔ بازی';p.append(h,n.r);a.append(p)}return a};
  async function board(){back=document.activeElement;W.innerHTML=`<div class="ncork"><header><h2>دفتر یادداشت کارآگاه‌ها</h2><button type="button" class="nx" aria-label="بستن دفتر">✕</button></header><div class="nact"><button type="button" class="nopen" data-w>یادداشت بنویس</button></div><div id="nform"></div><div class="npins"><p class="nmsg">کاغذها را می‌آورم...</p></div></div>`;
    W.hidden=false;for(const s of['#app','#top'])q$(s).inert=true;document.documentElement.classList.add('nlock');W.scrollTop=0;q$('.nx',W).onclick=()=>{SFX.tap();shutB()};q$('[data-w]',W).onclick=()=>{SFX.tap();write()};q$('.nx',W).focus({preventScroll:true});
    const box=q$('.npins',W);try{const r=await post({a:'notes'});if(!r.ok)throw 0;box.replaceChildren(...(r.notes.length?r.notes.filter(n=>FN[n.e]&&NICK[n.k]).map(paper):[Object.assign(document.createElement('p'),{className:'nmsg',textContent:'هنوز یادداشتی سنجاق نشده. اولین یادداشت مال تو باشد!'})]))}catch(e){if(box.isConnected)box.innerHTML='<p class="nmsg">الان به دفتر وصل نشدم. کمی بعد دوباره سر بزن.</p>'}}
  const PRIVN=/https?:|www\.|@|\d{5,}/i,flat=s=>s.replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/(\d)[\s\-_.()،,/*]+(?=\d)/g,'$1');
  const WHY={link:'لینک و نشانی اینترنتی را بردار، بعد بفرست.',phone:'به نظر می‌رسد شماره نوشته‌ای. آن را پاک کن.',word:'یک کلمهٔ نامناسب در متن هست. مهربان‌تر بنویس.',slow:'یک یادداشت تازه فرستاده‌ای. کمی صبر کن و دوباره بفرست.',full:'صندوق یادداشت‌ها فعلاً پر است. چند روز دیگر سر بزن.'};
  function write(){const f=q$('#nform',W);q$('.nact',W).hidden=true;
    f.innerHTML=`<form class="npap nw"><fieldset><legend>چه حسی داشتی؟</legend><div class="nfs">${FN.map((n,i)=>`<button type="button" data-e="${i}" aria-pressed="${F.e===i}">${face(i)}</button>`).join('')}</div></fieldset><label for="nx">اگر دوست داری، چیزی بنویس</label><div class="nrd">${READY.map(t=>`<button type="button" data-r>${t}</button>`).join('')}</div><textarea id="nx" rows="3" maxlength="200" aria-describedby="nsafe"></textarea><p class="nsafe" id="nsafe"><span>اسم، شماره، نشانی و جای جایزه را ننویس.</span><i id="nct"></i></p><fieldset><legend>لقب کارآگاهی‌ات</legend><div class="nrd">${NICK.map((n,i)=>`<button type="button" data-k="${i}" aria-pressed="${F.k===i}">کارآگاه ${n}</button>`).join('')}</div></fieldset><p class="nerr" role="alert"></p><div class="nrow"><button class="nopen" data-s>سنجاق کن</button><button type="button" class="nalt" data-c>بی‌خیال</button></div></form>`;
    const x=q$('#nx',f),err=q$('.nerr',f),go=q$('[data-s]',f),ct=()=>{F.x=x.value;q$('#nct',f).textContent=`${fa(x.value.length)} از ۲۰۰`};x.value=F.x;ct();
    x.oninput=()=>{ct();F.o='';err.textContent=''};const bad=t=>{SFX.no();err.textContent=t};
    f.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if('e'in d||'k'in d){const k='e'in d?'e':'k';F[k]=+d[k];F.o='';err.textContent='';SFX.tap();f.querySelectorAll(`[data-${k}]`).forEach(y=>y.setAttribute('aria-pressed',y===b))}
      if('r'in d){const t=(x.value.trim()?x.value.trim()+'، ':'')+b.textContent;if(t.length<=200&&!x.value.includes(b.textContent)){x.value=t;ct();F.o='';SFX.tap()}}if('c'in d){SFX.tap();f.innerHTML='';q$('.nact',W).hidden=false}};
    q$('form',f).onsubmit=async e=>{e.preventDefault();if(go.disabled)return;if(F.e<0)return bad('اول یک شکلک انتخاب کن.');const t=x.value.trim();if(PRIVN.test(flat(t)))return bad(/https?:|www|@/i.test(t)?WHY.link:WHY.phone);if(Date.now()-st.note<60000)return bad(WHY.slow);
      go.disabled=true;go.textContent='می‌فرستم...';F.o||=rid();
      try{const r=await post({a:'note',e:F.e,k:F.k,x:t,o:F.o,v:NET_V,id:st.id});if(!r.ok){if(r.why!=='busy'&&r.why!=='err')F.o='';throw WHY[r.why]||0}
        st.note=Date.now();keep();F={e:-1,k:F.k,x:'',o:''};SFX.yes();if(f.isConnected){f.innerHTML='<p class="npap nok" role="status" tabindex="-1">یادداشتت رسید! بعد از بررسی روی تخته سنجاق می‌شود.</p>';q$('.nok',f).focus({preventScroll:true})}}
      catch(m){if(!go.isConnected)return;go.disabled=false;go.textContent='سنجاق کن';bad(typeof m==='string'?m:'نرسید. اینترنت را ببین و دوباره بفرست. متنت پاک نشده است.')}};
    q$('[data-e]',f).focus({preventScroll:true});f.scrollIntoView({block:'nearest'})}
  addEventListener('online',flush);if(ready)setTimeout(flush,400);
  return{home,win,num,mail,mount,play,done}})();
