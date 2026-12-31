/* ===== کارآگاه نقشهٔ گمشده، نسخهٔ کودکان. برنامه‌نویسی و پشتیبانی کد: azm.molaie@gmail.com ===== */
/* ===== وضعیت و ذخیره ===== */
const NET_V='k';
const ONLINE='__ONLINE__',KEY='karagah-kids-1';
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const framed=window.top!==window.self||!!window.claude;
const blank=()=>({step:1,age:null,char:2,world:0,items:[],prize:null,gold:null,hid:[],seed:Math.floor(Math.random()*4096)});
let S={mute:false,D:null,M:null,P:null};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
let view='home',D=S.D||blank(),busy=false,timer=0;

/* ===== صدا: فقط آواهای کوتاه شاد. موسیقی نداریم تا صدای والد شنیده شود ===== */
let AC=null;
function tone(f,t=0,d=.2,type='triangle',v=.12){if(!AC||S.mute)return;const o=AC.createOscillator(),a=AC.createGain(),s=AC.currentTime+t;o.type=type;o.frequency.value=f;a.gain.setValueAtTime(0,s);a.gain.linearRampToValueAtTime(v,s+.015);a.gain.exponentialRampToValueAtTime(.0008,s+d);o.connect(a).connect(AC.destination);o.start(s);o.stop(s+d+.03)}
const SFX={tap:()=>tone(520,0,.08,'sine',.07),soft:()=>{tone(392,0,.16,'sine',.09);tone(440,.12,.2,'sine',.08)},yes:()=>[523,659,784].forEach((f,i)=>tone(f,i*.1,.3)),open:()=>[392,523,659,784,1047].forEach((f,i)=>tone(f,i*.11,.4)),win:()=>[523,523,523,698,880,784,698,880,1047].forEach((f,i)=>tone(f,[0,.14,.28,.42,.7,.9,1.04,1.2,1.42][i],.5,'triangle',.15))};
document.addEventListener('pointerdown',()=>{try{AC??=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}});

/* ===== بلندگو: فقط وقتی دستگاه صدای فارسی دارد ===== */
let TT=null,FV=null;
const voices=()=>{try{FV=speechSynthesis.getVoices().find(v=>/^fa/i.test(v.lang))||null}catch(e){}spk()};
const spk=()=>$$('[data-say]').forEach(b=>b.hidden=!(TT||FV));
try{speechSynthesis.addEventListener('voiceschanged',voices);voices()}catch(e){}
if(window.claude?.use)claude.use('tts').then(t=>{TT=t;spk()}).catch(()=>{});
function hush(){try{TT?.stop();speechSynthesis.cancel()}catch(e){}}
function say(t){hush();if(TT)return TT.speak(t,{language:'fa',rate:.9}).catch(e=>{if(e?.code==='not_granted'){TT=null;spk()}});if(FV){const u=new SpeechSynthesisUtterance(t);u.voice=FV;u.lang=FV.lang;u.rate=.85;speechSynthesis.speak(u)}}

/* ===== تصویرها ===== */
const pic=(id,cls='')=>`<svg class="pic1 ${cls}" viewBox="0 0 32 32" aria-hidden="true">${PIC[id]}</svg>`;
const inPic=(id,x,y,s)=>`<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 32 32">${PIC[id]}</svg>`;
const IC={mute:'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l6 5V4L7 9Z" fill="currentColor"/><path d="M16 9l5 6m0-6l-5 6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',on:'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l6 5V4L7 9Z" fill="currentColor"/><path d="M16 8.500q3 3.500 0 7M18.500 6q5 6 0 12" stroke="currentColor" stroke-width="2.200" fill="none" stroke-linecap="round"/></svg>',home:'<svg viewBox="0 0 24 24"><path d="M12 3L2 12h3v9h5v-6h4v6h5v-9h3Z" fill="currentColor"/></svg>',ok:'<svg viewBox="0 0 24 24"><path d="M4 13l5 5L20 6" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
/* نقشه با نشان‌ها. signs برای چاپ، lit تعداد تکه‌های روشن */
function kidMap(w,items,{lit=items.length,signs=false,fresh=-1,label='نقشهٔ گنج'}={}){
  const n=items.length,Q=rect4(n);
  const badge=(q,g,s)=>{const[x,y]=center(q);return`<circle cx="${x}" cy="${y}" r="${s}" fill="#fff" stroke="#3b2314" stroke-width="7"/>${inPic(SIGNS[g],x-s*.68,y-s*.68,s*1.36)}`};
  const fog=signs?'':Q.map((q,i)=>i<lit&&i!==fresh?'':`<g class="${i===fresh?'fly':''}"><path d="${piecePath(q)}" fill="#ecd6a2" stroke="#8a5a30" stroke-width="7"/>${badge(q,items[i].g,82)}</g>`).join('');
  const cuts=signs?`<g fill="none">${Q.map(q=>`<path d="${piecePath(q)}" stroke="#fff" stroke-width="9"/>`).join('')}${Q.map(q=>`<path d="${piecePath(q)}" stroke="#3b2314" stroke-width="4" stroke-dasharray="16 11"/>`).join('')}</g>${Q.map((q,i)=>badge(q,items[i].g,92)).join('')}`:'';
  return`<svg class="map" viewBox="0 0 1200 800" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${mapArt(w,n)}${fog}${cuts}</svg>`}
function thumb(w,items,i){const q=rect4(items.length)[i],u='t'+(++UID),[x,y]=center(q);return`<svg viewBox="${q[0]-14} ${q[1]-14} ${q[2]-q[0]+28} ${q[3]-q[1]+28}" aria-hidden="true"><defs><clipPath id="${u}"><path d="${piecePath(q)}"/></clipPath></defs><g clip-path="url(#${u})">${mapArt(w,items.length)}</g><path d="${piecePath(q)}" fill="none" stroke="#3b2314" stroke-width="9"/><circle cx="${x}" cy="${y}" r="112" fill="#fff" stroke="#3b2314" stroke-width="8"/>${inPic(SIGNS[items[i].g],x-78,y-78,156)}</svg>`}
const whereArt=k=>`<svg class="pic1" viewBox="0 0 32 32" aria-hidden="true">${{on:inPic('chair',5,10,22)+inPic('soccer-ball',11.5,8.500,9),under:inPic('chair',5,7,23)+inPic('soccer-ball',12.2,22.5,8.6),by:inPic('chair',0,7,23)+inPic('soccer-ball',21.5,20,9)}[k]}</svg>`;
const optArt=o=>o.where?whereArt(o.where):o.count?`<span class="many m${o.count}">${pic(o.id).repeat(o.count)}</span>`:`<span class="one" style="--z:${o.size||1}">${pic(o.id)}</span>`;
const figArt=f=>f.shade?`<div class="fig">${pic(f.shade,'shade')}</div>`:f.row?`<div class="fig row1">${f.row.map(x=>pic(x)).join('')}<b class="what">؟</b></div>`:`<div class="fig">${pic(f.one)}<b>${f.name}</b></div>`;

/* ===== قاب ===== */
let bgNow=-1;
const world=()=>view==='home'?0:view==='setup'?D.world:S.M?S.M.world:0;
function paint(){const w=world();if(w!==bgNow){bgNow=w;$('#bg').innerHTML=scene(w);const r=document.documentElement.style,W=WORLDS[w];r.setProperty('--acc',W.accent);r.setProperty('--deep',W.deep);r.setProperty('--sea',W.sea[1])}}
const kidView=()=>!['home','setup','ready'].includes(view);
function bar(){const m=$('#mute');m.innerHTML=S.mute?IC.mute:IC.on;m.setAttribute('aria-label',S.mute?'وصل کردن صدا':'قطع صدا');const h=$('#homeb');h.innerHTML=IC.home;h.hidden=view==='home';h.classList.toggle('hold',kidView());h.setAttribute('aria-label',kidView()?'خروج، والد دکمه را نگه دارد':'صفحهٔ شروع')}
function toast(t){const e=$('#toast');e.textContent=t;e.className='on';clearTimeout(toast.t);toast.t=setTimeout(()=>e.className='',3200)}
let back=null;
function ask(html,opts){const d=$('#dlg');back=document.activeElement;d.innerHTML=`<div class="paper">${html}<div class="row">${opts.map((o,i)=>`<button class="btn ${i?'alt':''}" data-k="${i}">${o[0]}</button>`).join('')}</div></div>`;d.hidden=false;$('button',d).focus();d.onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;d.hidden=true;SFX.tap();opts[b.dataset.k][1]?.()}}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#dlg').hidden){$('#dlg').hidden=true;back?.focus?.()}});
$('#mute').onclick=()=>{S.mute=!S.mute;save();bar();SFX.soft()};
/* خروج از صفحهٔ کودک فقط با نگه داشتن دکمه */
{const h=$('#homeb');let t=0,done=false;const stop=()=>{clearTimeout(t);h.classList.remove('press')};
 h.onpointerdown=()=>{done=false;if(!kidView())return;h.classList.add('press');t=setTimeout(()=>{done=true;stop();go('home')},1100)};
 h.onpointerup=h.onpointerleave=h.onpointercancel=stop;h.oncontextmenu=e=>e.preventDefault();
 h.onclick=e=>{if(done)return;if(!kidView())return go('home');if(e.detail===0)return ask('<p>والد: از بازی بیرون برویم؟ بازی همین‌جا ذخیره می‌ماند.</p>',[['ادامهٔ بازی'],['بیرون برویم',()=>go('home')]]);toast('والد: برای خروج، دکمه را نگه دار.')}}
let since=0;
function go(v){since=Date.now();clearTimeout(timer);hush();busy=false;view=v;paint();bar();const a=$('#app');a.className='v-'+v;a.innerHTML=V[v]();scrollTo(0,0);spk();after[v]?.();NET.mount()}

/* ===== آماده‌سازی والد ===== */
const HEAD=['کارآگاه کوچولو چند ساله است؟','نقشه مال کدام دنیاست؟','تکه‌های نقشه را کجا قایم می‌کنی؟','جایزه چیست و کجاست؟','نقشه را چاپ کن و قایم کن'];
const NEED=()=>[3,4,5][D.age??0];
const can=i=>[0,D.age!==null,true,D.items.length>=3,D.prize!==null&&D.gold!==null,true][i];
const reach=()=>{let k=1;while(k<5&&can(k))k++;return k};
const freeSign=()=>SIGNS.map((_,i)=>i).find(i=>!D.items.some(q=>q.g===i));
const STEP=[0,
 ()=>`<div class="pics three">${['۳ سال','۴ سال','۵ سال'].map((t,i)=>`<button class="pic age ${D.age===i?'on':''}" data-age="${i}" aria-pressed="${D.age===i}"><span class="ageh" style="--s:${[.7,.85,1][i]}">${hero(D.char)}</span><b>${t}</b><small>${['۲ عکس برای جواب، ۳ تکه','۳ عکس برای جواب، ۴ تکه','۴ عکس برای جواب، ۵ تکه'][i]}</small></button>`).join('')}</div><div class="chars"><span>شکل کارآگاه:</span>${CHARS.map((c,i)=>`<button class="chr ${D.char===i?'on':''}" data-char="${i}" aria-pressed="${D.char===i}" aria-label="${['دختر','پسر','روباه'][i]}">${hero(i,{glass:false})}</button>`).join('')}</div><p class="note">بین دو سن مانده‌ای؟ سن کمتر را انتخاب کن. بازی آسان، بازی شادتری است.</p>`,
 ()=>`<div class="pics worlds">${WORLDS.map((w,i)=>`<button class="pic ${D.world===i?'on':''}" data-world="${i}" aria-pressed="${D.world===i}">${mapSVG(i,3,{label:w.name})}<b>${w.name}</b></button>`).join('')}</div>`,
 ()=>`<p class="lead">روی ${fa(NEED())} جا بزن که همین حالا در خانه دارید و دست کودک به آن می‌رسد. برای این سن ${fa(NEED())} تکه مناسب است. حداقل ۳ و حداکثر ۵ تکه می‌شود.</p><div class="room kroom">${PLACES.map((p,i)=>{const k=D.items.findIndex(q=>q.p===i);return`<button class="ob ${k>=0?'on':''}" data-place="${i}" aria-pressed="${k>=0}">${pic(p[0],'obj')}<b>${NAME[p[0]]}</b>${k>=0?`<i>${fa(k+1)}</i>`:''}</button>`}).join('')}</div>`,
 ()=>`<div class="paper kp"><h2>جایزه</h2><div class="sm6">${PRIZES.map((p,i)=>`<button class="tile ${D.prize===i?'on':''}" data-prize="${i}" aria-pressed="${D.prize===i}">${pic(p[0])}<b>${p[1]}</b></button>`).join('')}</div><h2>جایزه را کجا می‌گذاری؟</h2><p class="note">اگر جایزه‌ات بغل یا پارک است، یک نقاشی از آن را آنجا بگذار.</p><div class="sm6 g7">${PLACES.map((p,i)=>D.items.some(q=>q.p===i)?'':`<button class="tile ${D.gold===i?'on':''}" data-gold="${i}" aria-pressed="${D.gold===i}">${pic(p[0])}<b>${NAME[p[0]]}</b></button>`).join('')}</div><p class="note">جایزهٔ قطعه‌ریز نگذار. اگر بچهٔ زیر ۳ سال هم در خانه است، بیشتر مراقب باش.</p></div>`,
 ()=>`<div class="sheetv">${kidMap(D.world,D.items,{signs:true,label:'نقشهٔ چاپی با نشان هر تکه'})}</div><div class="row">${framed?'<button class="btn" data-dl="html">فایل چاپ برای کامپیوتر</button><button class="btn alt" data-dl="png">عکس نقشه برای موبایل</button>':'<button class="btn" data-print>چاپ نقشه</button>'}</div><details class="paper"><summary>چاپگر ندارم</summary><p>${fa(D.items.length)} تکه کاغذ بردار و روی هر کدام یکی از این نشان‌ها را بزرگ بکش. کودک هم می‌تواند رنگشان کند.</p><div class="draw">${D.items.map(q=>pic(SIGNS[q.g])).join('')}</div></details><p class="lead">از روی خط‌چین ببر. هر تکه را که گذاشتی، رویش بزن.</p><div class="hides">${D.items.map((q,i)=>`<button class="hide ${D.hid.includes(i)?'on':''}" data-hid="${i}" aria-pressed="${D.hid.includes(i)}"><span class="th">${thumb(D.world,D.items,i)}</span><span class="tx">تکهٔ <b>${NAME[SIGNS[q.g]]}</b><br>برود <b>${PLACES[q.p][1]}</b></span>${pic(PLACES[q.p][0],'obj')}<i>${D.hid.includes(i)?IC.ok:''}</i></button>`).join('')}<div class="hide gold"><span class="th">${pic(PRIZES[D.prize][0])}</span><span class="tx"><b>${PRIZES[D.prize][1]}</b><br>برود <b>${PLACES[D.gold][1]}</b></span>${pic(PLACES[D.gold][0],'obj')}</div></div><p class="note">کمی از گوشهٔ کاغذ بیرون بماند تا کودک خودش پیدایش کند. جای بلند، داغ، برقی یا نزدیک دارو و مواد شوینده نگذار.</p>`
];
function setup(){const s=D.step,mx=reach();return`<nav class="trail" aria-label="مرحله‌ها">${HEAD.map((t,i)=>`<button data-step="${i+1}" class="${i+1===s?'now':i+1<s?'past':''}" ${i+1>mx?'disabled':''} aria-label="مرحلهٔ ${fa(i+1)}: ${t}"><span>${i+1<s?IC.ok:fa(i+1)}</span></button>`).join('')}</nav><p class="stepn">مرحلهٔ ${fa(s)} از ۵</p><h1>${HEAD[s-1]}</h1><section class="stage">${STEP[s]()}</section><div class="foot">${s>1?'<button class="btn alt" data-back>برگشت</button>':''}<button class="btn" data-next ${can(s)?'':'disabled'}>${s<5?'ادامه':'قایم کردم، ادامه'}</button></div>`}
function redraw(){const y=scrollY,f=document.activeElement?.dataset,k=f&&Object.keys(f)[0],v=k&&f[k];S.D=D;save();paint();$('#app').innerHTML=setup();scrollTo(0,y);if(k)$(`[data-${k}="${v}"]`)?.focus({preventScroll:true})}
const mission=()=>({age:D.age,world:D.world,char:D.char,prize:D.prize,gold:D.gold,seed:D.seed,items:D.items});
const link=c=>(/^https?:$/.test(location.protocol)&&!framed?location.href.split('#')[0]:ONLINE)+'#k-'+c;
const freshP=()=>({i:0,ph:'story',re:0});
function start(m){S.M=m;S.P=freshP();save();go('ready')}

/* ===== چاپ ===== */
const sheet=()=>`<section class="sheet">${kidMap(D.world,D.items,{signs:true})}<p>از روی خط‌چین ببر و تکه‌ها را قایم کن.</p></section>`;
async function dl(kind){let d=null;try{d=await Promise.race([claude.use('downloads'),new Promise(r=>setTimeout(r,8000))])}catch(e){}
  if(!d)return toast('اینجا گرفتن فایل ممکن نیست. «چاپگر ندارم» را ببین.');
  try{if(kind==='html')await d.save({filename:'naghshe-kids.html',data:`<!DOCTYPE html><html lang="fa" dir="rtl"><meta charset="utf-8"><title>نقشهٔ گنج</title><style>${$('#css').textContent}body{background:#fff;overflow:auto}#print{display:block}</style><body><div id="print">${sheet()}</div><script>onload=()=>print()<\/script></body></html>`});
    else{const s=kidMap(D.world,D.items,{signs:true}).replace('<svg ','<svg width="2400" height="1600" '),im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);await im.decode();const c=document.createElement('canvas');c.width=2400;c.height=1600;c.getContext('2d').drawImage(im,0,0,2400,1600);await d.save({filename:'naghshe-kids.png',data:await new Promise(r=>c.toBlob(r,'image/png'))})}
    toast('فایل آماده شد. بازش کن و چاپ بگیر.')}catch(e){toast('فایل ذخیره نشد. دوباره امتحان کن.')}}

/* ===== بازی کودک ===== */
const now=()=>{const{M,P}=S;const r=rng(M.seed*977+P.i*101+P.re*13+(P.ph==='place'?7:0));return P.ph==='place'?placePuzzle(M.items[P.i].p,M.age,r):miniPuzzle(kindsFor(M.age,M.seed)[(P.i+P.re)%KINDS[M.age].length],M.age,r)};
const spkB=t=>`<button class="spk" data-say="${t}" hidden aria-label="بلند بخوان">${IC.on}</button>`;
const bubble=(t,cls='')=>`<div class="talk ${cls}">${mascot(S.M.world)}<div class="bub"><p>${t}</p>${spkB(t)}</div></div>`;
const small=()=>`<div class="mini-map">${kidMap(S.M.world,S.M.items,{lit:S.P.i,label:`${fa(S.P.i)} تکه از ${fa(S.M.items.length)} تکه پیدا شده`})}</div>`;
/* راه سه‌قدمی والد: همیشه معلوم است الان کدام قدم است */
const half=()=>!!(S.D&&S.D.items.length&&!(S.P&&S.P.ph==='end'));
const road=a=>`<ol class="road" aria-label="سه قدم بازی">${['آماده کن','قایم کن','با هم بازی کنید'].map((t,i)=>`<li class="${i<a?'past':i===a?'now':''}" ${i===a?'aria-current="step"':''}><i>${i<a?IC.ok:fa(i+1)}</i><b>${t}</b></li>`).join('')}</ol>`;
const V={
 home:()=>{const P=S.P,on=S.M&&P&&P.ph!=='end';return`<header class="hero-t"><small class="fam">کارآگاه نقشهٔ گمشده</small><h1>جوجه‌کارآگاه</h1><p>برای کوچولوهای ۳ تا ۵ سال، همراه مامان یا بابا</p><a class="agel" href="https://xgameroboto-lgtm.github.io/karagah/"${framed?' target="_blank" rel="noopener"':''}>مناسب ۳ تا ۵ سال <u>سن دیگری داری؟</u></a></header><div class="cover">${hero(0)}${hero(2)}${hero(1)}</div>${road(on?2:half()&&D.step===5?1:0)}${on?'<button class="btn big" data-resume>ادامهٔ بازی</button><button class="btn alt" data-new>یک بازی تازه بسازیم</button>':half()?'<button class="btn big" data-cont>ادامهٔ آماده‌سازی</button><button class="btn alt" data-new>از اول بسازیم</button>':'<button class="btn big" data-new>شروع: بازی را آماده کنیم</button>'}<button class="mini" data-guide>چطور بازی کنیم؟</button>${NET.home()}${tgCard('home')}${NET.mail}`},
 setup,
 ready:()=>{const c=encodeMission(S.M);return`${road(2)}<h1>همه‌چیز آماده است!</h1><div class="paper kp ready">${hero(S.M.char)}<div><h2>حالا کودک را صدا بزن</h2><ul class="tips"><li>متن داخل حباب را تو بلند بخوان. کودک فقط روی عکس می‌زند.</li><li>عجله نکن. بعد از هر سؤال چند لحظه صبر کن تا فکر کند.</li><li>موقع گشتن بگو: سرد، گرم، گرم‌تر، داغ!</li><li>خسته شد؟ دکمهٔ خانه را بالای صفحه نگه دار و بیرون برو. بازی ذخیره می‌ماند.</li></ul><button class="btn big" data-begin>شروع کنیم!</button></div></div><details class="paper"><summary>می‌خواهم روی گوشی یا تبلت دیگری بازی کنیم</summary><p>این لینک را آنجا باز کن:</p><textarea id="lnk" rows="2" readonly dir="ltr" aria-label="لینک بازی">${link(c)}</textarea><div class="row"><button class="btn" data-copy>کپی لینک</button></div></details>${tgCard('send')}`},
 story:()=>`<div class="kid"><div class="mapbox">${kidMap(S.M.world,S.M.items,{lit:0,label:'نقشه، همهٔ تکه‌ها گم شده‌اند'})}</div>${bubble(TALE[S.M.world])}<button class="btn big" data-go="mini">برویم!</button></div>`,
 quiz:()=>{const p=now(),place=S.P.ph==='place';return`<div class="kid">${small()}${bubble(place?`تکهٔ بعدی کجاست؟ ${p.ask}`:p.ask)}${p.fig?figArt(p.fig):''}<div class="opts n${p.opts.length} ${p.kind==='size'?'base':''}">${p.opts.map((o,i)=>`<button class="opt" data-opt="${i}" aria-label="${o.name||`عکس ${fa(i+1)}`}">${optArt(o)}${o.name&&!p.opts.some(x=>!x.name)?`<b>${o.name}</b>`:''}</button>`).join('')}</div><p class="fb" aria-live="polite"></p><div class="par"><span><b>برای والد:</b> ${p.note}</span><button class="mini" data-help>کمک</button><button class="mini" data-other>یک معمای دیگر</button></div></div>`},
 search:()=>{const q=S.M.items[S.P.i],m=MOVES[(S.M.seed+S.P.i)%MOVES.length],n=NAME[PLACES[q.p][0]];return`<div class="kid">${bubble(`${YES[S.P.i%YES.length]} تکه پیش ${n} است. ${m[1]}`)}<div class="run"><span class="mv">${pic(m[0])}</span><span class="goal">${pic(PLACES[q.p][0])}<b>${n}</b></span></div><button class="btn big" data-go="sign">پیدایش کردیم!</button><div class="par"><span><b>برای والد:</b> با هم بروید. نزدیک شد بگو «گرم»، دور شد بگو «سرد».</span></div></div>`},
 sign:()=>{const O=signOpts();return`<div class="kid">${small()}${bubble('روی کاغذت چه عکسی هست؟ همان را بزن.')}<div class="opts n${O.length}">${O.map(g=>`<button class="opt" data-sign="${g}" aria-label="${NAME[SIGNS[g]]}"><span class="one">${pic(SIGNS[g])}</span></button>`).join('')}</div><p class="fb" aria-live="polite"></p><div class="par"><span><b>برای والد:</b> کاغذ را کنار صفحه بگیر تا کودک مقایسه کند.</span><button class="mini" data-go="search">هنوز پیدا نکردیم</button></div></div>`},
 lit:()=>{const n=S.M.items.length,k=S.P.i,last=k>=n;return`<div class="kid"><div class="mapbox">${kidMap(S.M.world,S.M.items,{lit:k,fresh:k-1})}</div>${bubble(last?'هورا! نقشه کامل شد. حالا تکه‌های کاغذی را کنار هم بچین تا گنج پیدا شود.':`آفرین! ${NUM[k]} تا پیدا کردی. ${NUM[n-k]} تا مانده.`)}<button class="btn big" data-go="${last?'end':'mini'}">${last?'گنج کجاست؟':'برویم سراغ بعدی!'}</button></div>`},
 end:()=>{const p=PLACES[S.M.gold],n=NAME[p[0]];return`<div class="kid"><div class="treas"><svg class="chest" viewBox="-70 -104 140 114" aria-hidden="true">${chest(0,0,1,true)}</svg>${hero(S.M.char)}<span class="goal">${pic(p[0])}<b>${n}</b></span></div>${bubble(`گنج پیش ${n} است! ${PRIZE_SAY[S.M.prize]} آفرین کارآگاه!`)}<div class="par"><span><b>برای والد:</b> جایزه را گذاشته‌ای ${p[1]}. بعد از پیدا کردنش، گوشی را کنار بگذارید و با هم جشن بگیرید. ${NET.num()}</span><button class="mini" data-again>دوباره از اول</button><button class="mini" data-new>بازی تازه</button></div></div>`}
};
const after={quiz(){wrong=0},sign(){wrong=0},setup(){$('.trail .now')?.scrollIntoView({block:'nearest',inline:'center'})},lit(){SFX.open()},end(){SFX.win();party()}};
let wrong=0;
const phase=ph=>{S.P.ph=ph;S.P.re=0;save();go(ph==='mini'||ph==='place'?'quiz':ph)};
/* نشان درست، نشان تکه‌های دیگر و یک نشان اضافه، به ترتیبی ثابت */
function signOpts(){const{M,P}=S,n=[2,3,4][M.age],r=rng(M.seed+P.i*71),me=M.items[P.i].g,L=shuffle(r,M.items.slice(P.i+1).map(q=>q.g)),X=shuffle(r,SIGNS.map((_,i)=>i).filter(i=>!M.items.some(q=>q.g===i)));return shuffle(r,[me,...[...L,...X].slice(0,n-1)])}
const fb=t=>{const e=$('.fb');e.textContent=t};
function good(b,next){busy=true;SFX.yes();b.classList.add('yes');$$('.opt').forEach(x=>x!==b&&x.classList.add('off'));fb(pick(Math.random,YES));timer=setTimeout(next,1500)}
function miss(b,t,hit){SFX.soft();b.classList.add('no');b.disabled=true;fb(t);wrong++;const left=$$('.opt:not(:disabled)');if(wrong>1||left.length===1)hit.classList.add('hint')}
function party(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=$('#fx'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;c.hidden=false;const col=['#ffd23f','#d4342c','#2fb5a5','#fff','#5b34b5','#e8772e'],A=Array.from({length:110},()=>({x:Math.random()*c.width,y:-Math.random()*c.height,v:1.5+Math.random()*3,s:8+Math.random()*10,r:Math.random()*6,w:Math.random()*.1-.05,c:pick(Math.random,col)})),t0=performance.now();
  const f=t=>{x.clearRect(0,0,c.width,c.height);if(t-t0>8000||view!=='end'){c.hidden=true;return}for(const p of A){p.y+=p.v;p.x+=Math.sin(p.y/40);p.r+=p.w;if(p.y>c.height&&t-t0<5000)p.y=-20;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.beginPath();x.arc(0,0,p.s/2,0,7);x.fill();x.restore()}requestAnimationFrame(f)};requestAnimationFrame(f)}
const GUIDE=`<h2>چطور بازی کنیم؟</h2><ol class="tips"><li>والد سن، دنیای نقشه، جای تکه‌ها و جایزه را با زدن روی عکس‌ها انتخاب می‌کند.</li><li>نقشه را چاپ می‌کند، می‌بُرد و تکه‌ها را قایم می‌کند. چاپگر هم لازم نیست، می‌شود نشان‌ها را روی کاغذ کشید.</li><li>والد معما را بلند می‌خواند و کودک روی عکس جواب می‌زند.</li><li>جواب معمای دوم، جای تکه را نشان می‌دهد. با هم می‌روید و پیدایش می‌کنید.</li><li>کودک عکس روی کاغذ را روی صفحه پیدا می‌کند و همان تکه از نقشه روشن می‌شود.</li><li>نقشه که کامل شد، جای جایزه معلوم می‌شود.</li></ol><p class="note">در این بازی کسی نمی‌بازد. بعد از دو جواب اشتباه، جواب درست خودش می‌درخشد. اگر کودک خسته شد، تمامش کنید. فردا هم روز خداست.</p>`;

$('#app').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.disabled||busy||(kidView()&&Date.now()-since<450))return; /* ضربهٔ دوم کودک به صفحهٔ بعد نرسد */const d=b.dataset,has=k=>k in d;
  if(has('say'))return say(d.say);
  if(!has('opt')&&!has('sign'))SFX.tap();
  if(has('opt')){const p=now(),i=+d.opt;hush();if(i===p.ans)return good(b,()=>phase(S.P.ph==='place'?'search':'place'));const nm=p.opts[i].name;return miss(b,(nm?`این ${nm} است. `:'')+AGAIN[wrong%AGAIN.length],$$('.opt')[p.ans])}
  if(has('sign')){const g=+d.sign,me=S.M.items[S.P.i].g,O=S.M.items.findIndex(q=>q.g===g);if(g===me)return good(b,()=>{S.P.i++;if(S.P.i===S.M.items.length)NET.done();S.P.ph='lit';save();go('lit')});return miss(b,O>S.P.i?'اگر روی کاغذت همین است، نگهش دار! نوبت آن بعداً می‌رسد.':'به کاغذت نگاه کن. شکلش همین است؟',$(`[data-sign="${me}"]`))}
  if(has('help')){const p=now(),A=$$('.opt'),w=A.find((x,i)=>i!==p.ans&&!x.disabled);if(w&&A.filter(x=>!x.disabled).length>2){w.classList.add('no');w.disabled=true}else A[p.ans].classList.add('hint');return}
  if(has('other')){S.P.re++;save();return go('quiz')}
  if(has('go'))return phase(d.go);
  if(has('begin')){NET.play();return phase('story')}
  if(has('resume')){const h=S.P.ph;return go(h==='mini'||h==='place'?'quiz':h)}
  if(has('again')){S.P=freshP();S.M.seed=(S.M.seed+1)%4096;save();return go('ready')}
  if(has('new')){const f=()=>{D={...blank(),age:D.age,char:D.char,world:D.world};S.D=D;save();go('setup')};
    return f()}
  if(has('cont')){D=S.D;return go('setup')}
  if(has('guide'))return ask(GUIDE,[['فهمیدم']]);
  if(has('age')){D.age=+d.age;return redraw()}if(has('char')){D.char=+d.char;return redraw()}if(has('world')){D.world=+d.world;return redraw()}
  if(has('place')){const p=+d.place,k=D.items.findIndex(q=>q.p===p);if(k>=0)D.items.splice(k,1);else{if(D.items.length>=5)return toast('۵ تکه کافی است. اول یکی را بردار.');D.items.push({p,g:freeSign()});if(D.gold===p)D.gold=null}D.hid=[];return redraw()}
  if(has('prize')){D.prize=+d.prize;return redraw()}if(has('gold')){D.gold=+d.gold;return redraw()}
  if(has('hid')){const i=+d.hid;D.hid=D.hid.includes(i)?D.hid.filter(x=>x!==i):[...D.hid,i];return redraw()}
  if(has('print')){$('#print').innerHTML=sheet();return window.print()}
  if(has('dl'))return dl(d.dl);
  if(has('copy')){const t=$('#lnk');return(navigator.clipboard?.writeText(t.value)??Promise.reject()).then(()=>toast('لینک کپی شد.')).catch(()=>{t.focus();t.select();toast('متن انتخاب شد. خودت کپی کن.')})}
  const to=n=>{D.step=n;S.D=D;save();go('setup')};
  if(has('back'))return to(D.step-1);if(has('step'))return to(+d.step);
  if(has('next')){if(D.step<5)return to(D.step+1);const m=JSON.parse(JSON.stringify(mission()));if(D.hid.length<D.items.length)return ask('<p>هنوز همهٔ تکه‌ها را علامت نزده‌ای. همه را قایم کردی؟</p>',[['بله، ادامه',()=>start(m)],['نه هنوز']]);return start(m)}
});
function fromHash(){if(!/^#k-/.test(location.hash))return false;const m=decodeMission(location.hash);if(!m){toast('لینک کامل نیست. دوباره کپی‌اش کن.');return false}
  if(!S.M||encodeMission(S.M)!==encodeMission(m)||S.P?.ph==='end'){S.M=m;S.P=freshP();save()}go('ready');return true}
addEventListener('hashchange',fromHash);
if(!fromHash())go('home');
