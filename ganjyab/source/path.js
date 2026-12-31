/* ===== مسیر مرحله به مرحله. همین پرونده در «گنج‌یاب» و «پروندهٔ سری» به کار می‌رود. پشتیبانی کد: azm.molaie@gmail.com =====
   صفحهٔ اول یک مسیر است: آموزش کارآگاه، اولین گنج، و ادامهٔ راه. پیشرفت در S.path می‌ماند.
   به لینک مأموریت‌ها ربطی ندارد و چیزی در آن‌ها عوض نمی‌کند. */
const PATH=(()=>{
  const got=()=>S.path??={},bot=()=>`<svg viewBox="-12 -12 784 784" class="robo" aria-hidden="true">${roboArt()}</svg>`;
  const coach=(t,x='')=>`<div class="coach">${bot()}<div class="cb"><p>${t}</p>${x}</div></div>`;
  const box=(b,v='-62 -108 124 116')=>`<svg viewBox="${v}" aria-hidden="true">${b}</svg>`;
  const TICK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l5 5L20 6" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const LOCK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.600"/><path d="M4 11H20V22H4Z" fill="currentColor"/></svg>';
  const SHORT=['چیستان','رمز عددی','حروف درهم','جدول حرف‌ها','حرکت اسب'],SAY=['یک چیستان آسان حل کن.','عددها را به حرف تبدیل کن.','حرف‌ها را مرتب کن.','اسم پنهان را در جدول پیدا کن.','با اسب شطرنج حرف‌ها را جمع کن.'];
  const lessons=(pre,hard)=>SHORT.map((n,i)=>({id:pre+i,name:n,say:SAY[i],art:()=>typeSVG(i),L:{t:i,hard}}));
  const units=()=>[
    {name:'آموزش کارآگاه',sub:'پنج درس کوتاه، بدون چاپ و تنهایی',nodes:lessons('a',0)},
    {name:'اولین گنج',sub:'یک گنج واقعی برای یک نفر پنهان کن',nodes:[
      {id:'b1',name:'ماجرا را بساز',say:'حالا نوبت گنج واقعی است. چند انتخاب ساده، و ماجرا آماده می‌شود.',art:()=>gd.chest(true)},
      {id:'b2',name:'تکه‌ها را پنهان کن',say:'نقشه را چاپ کن یا بکش و تکه‌هایش را پنهان کن.',art:()=>gd.piece(0)},
      {id:'b3',name:'برای کارآگاه بفرست',say:'همه‌چیز آماده است. مأموریت را به کارآگاه برسان.',art:()=>gd.env()}]},
    V2?{name:'ده دنیای ماجرا',sub:'از هر دنیا دو سؤال',nodes:THEMES.slice(3).map((t,i)=>({id:'c'+t.id,name:t.name,say:`دنیای «${t.name}» را امتحان کن.`,art:()=>box(ICON[t.id][0]),L:{th:i+3}}))}
      :{name:'کارآگاه ماهر',sub:'همان معماها، کمی سخت‌تر',nodes:lessons('c',1)}];
  /* پیشرفت کسانی که پیش از ساخته شدن مسیر، گنج ساخته‌اند */
  const drafts=()=>V2?S.drafts:S.draft?[S.draft]:[],last=()=>[...drafts()].sort((a,b)=>(b.t||0)-(a.t||0))[0];
  function sync(){const g=got();if(drafts().some(d=>d.ready))g.b1=g.b2=1;for(const d of drafts())if(d.step>=7)g.b1=1}
  function mark(d){const g=got(),k=d.step>=9?['b1','b2']:d.step>=7?['b1']:[];let n=0;k.forEach(i=>{if(!g[i]){g[i]=1;n=1}});if(n)save()}
  const sent=()=>{got().b3=1;save()};
  const now=()=>{for(const u of units())for(const n of u.nodes)if(!got()[n.id])return n;return null};
  const find=id=>units().flatMap(u=>u.nodes).find(n=>n.id===id);

  /* ===== صفحهٔ اول ===== */
  const GAP=138,X=i=>Math.round(66*Math.sin(i*1.05));
  function trail(u,c){
    const g=got(),N=u.nodes,P=N.map((_,i)=>[160+X(i),i*GAP+78]),seg=(a,b)=>`M${a[0]} ${a[1]}C${a[0]} ${a[1]+62} ${b[0]} ${b[1]-62} ${b[0]} ${b[1]}`;
    return`<ol class="pway" style="height:${N.length*GAP+44}px"><svg class="pl" viewBox="0 0 320 ${N.length*GAP+44}" aria-hidden="true">${P.slice(1).map((p,i)=>`<path d="${seg(P[i],p)}" class="${g[N[i].id]?'on':''}"/>`).join('')}</svg>${N.map((n,i)=>{
      const st=g[n.id]?'done':c&&c.id===n.id?'now':!i||g[N[i-1].id]?'open':'lock',w={done:'انجام شد',now:'نوبت این است',open:'باز',lock:'قفل'}[st];
      return`<li style="top:${i*GAP+38}px;left:calc(50% + ${X(i)}px)"><button class="nd ${st}" data-node="${n.id}" ${st==='lock'?'aria-disabled="true"':''} ${st==='now'?'aria-current="step"':''} aria-label="${n.name}، ${w}">${st==='now'?'<em>شروع</em>':''}<span class="${n.L&&!n.L.th?'ty0':''}">${n.art()}</span>${st==='done'?`<i>${TICK}</i>`:st==='lock'?`<i>${LOCK}</i>`:''}</button><b>${n.name}</b></li>`}).join('')}</ol>`}
  const cnt=u=>u.nodes.filter(n=>got()[n.id]).length;
  function home(name,age,on){
    sync();const c=now(),g=got(),first=!Object.keys(g).length,fresh=g.new;delete g.new;if(fresh)save();
    const t=on?'یک مأموریت نیمه‌کاره داری. از همان‌جا ادامه بده.':first?`سلام! من ربات این ماجرا هستم. دکمهٔ قرمز را بزن، بقیه را قدم به قدم نشانت می‌دهم.`:c?(fresh?'آفرین! ':'')+c.say:'همهٔ مسیر را رفتی! حالا یک گنج تازه برای کسی پنهان کن.';
    const b=on?`<button class="btn big" data-go="resume" data-resume>ادامهٔ مأموریت</button>`:c?`<button class="btn big" data-node="${c.id}">${first?'شروع':'ادامه'}: ${c.name}</button>`:'<button class="btn big" data-make>گنج تازه بساز</button>';
    return`<header class="phead"><small class="fam">کارآگاه نقشهٔ گمشده</small><h1>${name}</h1>${age}</header>${coach(t,b)}<div class="units">${units().map((u,i)=>{const k=cnt(u),n=u.nodes.length,full=k===n,h=`<span class="un">${fa(i+1)}</span><span class="ut"><b>${u.name}</b><small>${full?'کامل شد':u.sub}</small></span><span class="uc">${fa(k)} از ${fa(n)}</span>`;
      return full&&c?`<details class="unit full"><summary class="uh">${h}</summary>${trail(u,on?null:c)}</details>`:`<section class="unit"><h2 class="uh">${h}</h2>${trail(u,on?null:c)}</section>`}).join('')}</div>${tgCard(V2?'base':'home')}`}

  /* ===== منوی پایین ===== */
  const I={home:'<path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7Zm0 4.500a2.500 2.500 0 1 0 0 5a2.500 2.500 0 0 0 0-5Z" fill="currentColor" fill-rule="evenodd"/>',make:'<path d="M3 11h18v10H3ZM4 9.500a5 5 0 0 1 5-5.500h6a5 5 0 0 1 5 5.500Z" fill="currentColor"/><path d="M12 11v5" stroke="var(--tb)" stroke-width="3"/>',enter:'<path d="M2 5H22V20H2Z" fill="currentColor"/><path d="M3 6l9 7 9-7" fill="none" stroke="var(--tb)" stroke-width="2.200"/>',cases:'<path d="M2 5h7l2 2h11v13H2Z" fill="currentColor"/>',more:'<circle cx="5" cy="12" r="2.600" fill="currentColor"/><circle cx="12" cy="12" r="2.600" fill="currentColor"/><circle cx="19" cy="12" r="2.600" fill="currentColor"/>'};
  const TABS=[['home','مسیر'],['make','گنج بساز'],['enter','لینک دارم'],...(V2?[['cases','پرونده‌ها']]:[]),['more','بیشتر']];
  const OF={home:'home',enter:'enter',cases:'cases',more:'more',album:'more',practice:'more',daily:'more',surprise:'more',settings:'more'};
  function tabs(){const a=OF[view];document.body.classList.toggle('has-tabs',!!a);if(!a)return;
    $('#app').insertAdjacentHTML('beforeend',`<nav class="ptabs" aria-label="بخش‌های بازی">${TABS.map(([k,n])=>`<button data-tab="${k}" class="${a===k?'on':''}" ${a===k?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg><span>${n}</span></button>`).join('')}</nav>`)}

  /* ===== درس کوتاه: دو معما، بدون کاغذ ===== */
  let L=null;const ROUNDS=2,rn=n=>Math.floor(Math.random()*n);
  const HOW=['','هر حرف یک عدد دارد. حرفی را بزن که عددش بالای جای خالی است.','این حرف‌ها یک وسیلهٔ خانه می‌سازند. به ترتیب رویشان بزن.','یک کلمه در یک خط راست پنهان شده. روی همهٔ حرف‌هایش بزن.','اسب دو خانه مستقیم و یک خانه به پهلو می‌پرد. با هر پرش یک حرف بگیر تا کلمه کامل شود.'];
  const EASY=[0,1,3,4,6,7];
  function draw(){const c=L.n.L;L.hint=0;L.won=false;
    if(c.th){const age=S.age>2?3:2;L.q=newQ(c.th,age,0,L.qs);L.qs.push(L.q);L.Q=makeQ(c.th,age,L.q);return}
    let p;do p=c.hard?rn(8):EASY[rn(6)];while(p===L.p);L.p=p;const age=V2?1:c.hard?1:0,seed=rn(256);
    L.Q=V2?makePuzzle2(spotOf({p}),c.t,age,seed,SPOTS.map(s=>s[1])):makePuzzle(p,c.t,age,seed);
    if(!c.t)L.opts=shuffle(Math.random,[p,...shuffle(Math.random,PLACES.map((_,i)=>i).filter(i=>i!==p)).slice(0,V2?3:2)])}
  function start(n){L={n,r:0,qs:[],p:-1};draw();D=M=null;go('lesson')}
  function how(){const c=L.n.L;return c.th?'جواب درست را بزن. اشتباه هم شد، دوباره امتحان کن.':c.t?HOW[c.t]:'سرنخ را بخوان. دربارهٔ کدام وسیله است؟ روی عکسش بزن.'}
  const barH=(k,n,t)=>`<div class="lbar" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${k}" aria-label="${t}"><i style="width:${Math.max(4,k/n*100)}%"></i></div>`;
  function lesson(){const c=L.n.L,body=`<div id="pz"></div><div class="hints"><ol id="hl"></ol><button class="btn alt" data-lhint>راهنمایی</button></div>`;
    return`<div class="ltop">${barH(L.r,ROUNDS,'پیشرفت درس')}<p>${L.n.name}، معمای ${fa(L.r+1)} از ${fa(ROUNDS)}</p></div>${coach(how())}${c.th?card(c.th,L.r,ROUNDS,'q',body):`<div class="${V2?'slip':'paper'} lcard">${body}</div>`}`}
  function wireL(){const c=L.n.L,Q=L.Q,pz=$('#pz'),mem={get:()=>[],set(){}};
    if(c.th){pz.innerHTML=qHTML(Q);wireQ($('.qz',pz),Q,mem,won,false);return}
    if(c.t){pz.innerHTML=puzzleHTML(Q);V2?wire($('.pz',pz),Q,mem,won,'درست است!'):wire($('.pz',pz),Q,won,'درست است!');return}
    pz.innerHTML=`<div class="pz"><blockquote>${esc(Q.text)}</blockquote><div class="lops" style="--c:${V2?2:3}">${L.opts.map(i=>`<button data-l="${i}">${gd.thing(i)}<b>${PLACES[i]}</b></button>`).join('')}</div><p class="say" aria-live="polite"></p></div>`;
    pz.onclick=e=>{const b=e.target.closest('[data-l]');if(!b||b.disabled||L.won)return;const s=$('.say',pz);if(+b.dataset.l===L.p){b.classList.add('v');SFX.yes();s.className='say good';s.textContent='درست است!';won()}else{b.disabled=true;SFX.no();s.className='say bad';s.textContent='این نیست. سرنخ را یک بار دیگر بخوان.'}}}
  function won(){if(!L||L.won)return;L.won=true;const end=L.r===ROUNDS-1;$('#pz').inert=true;$('.hints').hidden=true;$('.lbar i').style.width=(L.r+1)/ROUNDS*100+'%';
    $('#app').insertAdjacentHTML('beforeend',`<div class="lend" role="status">${bot()}<div><b>${end?'درس تمام شد!':'آفرین!'}</b>${L.Q.fact?`<p>${esc(L.Q.fact)}</p>`:`<p>${end?'مرحلهٔ بعد روی مسیر باز شد.':'یکی دیگر مانده.'}</p>`}</div><button class="btn" data-lnext>${end?'برگشت به مسیر':'معمای بعدی'}</button></div>`);
    document.body.classList.add('has-lend');if(end){const g=got();if(!g[L.n.id])g.new=L.n.id;g[L.n.id]=1;save()}$('[data-lnext]').focus({preventScroll:true})}
  function hint(){const h=L.Q.hints||[];if(L.hint<h.length)L.hint++;$('#hl').innerHTML=h.slice(0,L.hint).map(x=>`<li>${esc(x)}</li>`).join('');$('[data-lhint]').hidden=L.hint>=h.length}

  /* ===== ساختن گنج ===== */
  function make(){const d=last();if(V2){if(d&&!d.ready&&d.char!==null)return ask('<h2>یک گنج نیمه‌کاره داری</h2><p>ادامه‌اش بدهیم یا یکی تازه بسازیم؟</p>',[['ادامهٔ همان',()=>openDraft(d)],['یکی تازه',()=>startNew()]]);return startNew()}
    if(d&&d.ready)return ask('یک مأموریت آماده داری. جواب‌ها داخلش هستند، پس کارآگاه نباید آن را ببیند.',[['مأموریت تازه می‌سازم',()=>startDesigner(true)],['خودم طراحم، نشانم بده',()=>startDesigner()],['برگشت']]);startDesigner()}
  function node(id){const n=find(id);if(!n)return;const u=units().find(u=>u.nodes.some(x=>x.id===id)),i=u.nodes.findIndex(x=>x.id===id),g=got();
    if(i&&!g[id]&&!g[u.nodes[i-1].id]){SFX.no();return toast(`اول «${u.nodes[i-1].name}» را تمام کن.`)}
    if(n.L)return start(n);const d=last();if(id==='b1'){if(!g.b1&&d)return V2?openDraft(d):startDesigner();return make()}
    if(!d)return make();V2?openDraft(d):startDesigner()}
  /* یک خط زیر عنوان هر مرحله و پیشرفت ساختن */
  const step=(s,n)=>`<p class="stepn">مرحلهٔ ${fa(s)} از ${fa(n)}، ${s<7?'ساختن ماجرا':s<9?'پنهان کردن':'فرستادن'}</p>`;
  /* سه کار کارآگاه برای هر تکه */
  const jobs=(k,n,a,L)=>`<div class="jobs">${barH(k,n,`${fa(k)} تکه از ${fa(n)} تکه پیدا شده`)}<ol>${L.map((t,i)=>`<li class="${i<a?'past':i===a?'now':''}" ${i===a?'aria-current="step"':''}><i>${i<a?TICK:fa(i+1)}</i>${t}</li>`).join('')}</ol></div>`;
  const jobTo=a=>$$('.jobs li').forEach((e,i)=>{e.className=i<a?'past':i===a?'now':'';$('i',e).innerHTML=i<a?TICK:fa(i+1);i===a?e.setAttribute('aria-current','step'):e.removeAttribute('aria-current')});
  function click(d){
    if('node'in d){node(d.node);return true}if('make'in d){make();return true}if('lhint'in d){hint();return true}
    if('lnext'in d){if(L.r<ROUNDS-1){L.r++;draw();go('lesson')}else{L=null;go('home')}return true}
    if('tab'in d){D=M=null;d.tab==='make'?make():go(d.tab);return true}
    if('full'in d){guideFull('maker');return true}
    if('fin'in d){sent();D=null;go('home');return true}return false}
  const more=T=>`<h1 class="${V2?'ttl':''}">بیشتر</h1><div class="tiles">${T.map(([k,n,art])=>`<button ${k}><span>${art}</span><b>${n}</b></button>`).join('')}</div>${NET.home()}${tgCard(V2?'base':'menu')}${NET.mail}`;
  const book=()=>box('<path d="M-46-92Q-20-100 0-84Q20-100 46-92V-10Q20-18 0-4Q-20-18-46-10Z" fill="#fffaf0" stroke="#6b4a26" stroke-width="6"/><path d="M0-84V-4" stroke="#6b4a26" stroke-width="6"/><text x="-23" y="-36" font-size="40" font-weight="800" text-anchor="middle" fill="#a8322a" font-family="Vazir">؟</text>');
  return{home,tabs,lesson,wire:wireL,on:()=>!!L,theme:()=>L&&L.n.L.th||null,coach,step,jobs,jobTo,mark,sent,click,more,book,make}})();
