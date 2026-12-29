/* ===== کارآگاه نقشهٔ گمشده، نسخهٔ ۱. برنامه‌نویسی و پشتیبانی کد: azm.molaie@gmail.com ===== */
/* ===== وضعیت و ذخیره ===== */
const NET_V='1';
const ONLINE='__ONLINE__';
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const framed=window.top!==window.self||!!window.claude;
const KEY='karagah-naghshe-v1';
let S={mute:false,draft:null,missions:{},cur:null};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const newDraft=()=>({char:null,age:null,world:null,items:[],tre:'',msg:'',step:1,hid:[],id:Math.floor(Math.random()*65536),cards:false,ready:false});
let view='home',D=null,M=null,P=null,sel=0;

/* ===== صدا ===== */
let AC=null,music=null,beat=0;
const TUNE=[[[262,330,392,330,440,392,330,294],.24],[[294,349,440,523,440,349,330,294],.3],[[220,330,415,494,415,330,247,330],.34]];
function tone(f,t=0,d=.18,type='triangle',v=.12){if(!AC||S.mute)return;const o=AC.createOscillator(),a=AC.createGain(),s=AC.currentTime+t;o.type=type;o.frequency.value=f;a.gain.setValueAtTime(0,s);a.gain.linearRampToValueAtTime(v,s+.015);a.gain.exponentialRampToValueAtTime(.0008,s+d);o.connect(a).connect(AC.destination);o.start(s);o.stop(s+d+.03)}
const SFX={tap:()=>tone(520,0,.08,'sine',.08),pick:()=>{tone(440,0,.1);tone(660,.07,.14)},no:()=>{tone(196,0,.2,'sawtooth',.05);tone(147,.14,.3,'sawtooth',.05)},yes:()=>[523,659,784].forEach((f,i)=>tone(f,i*.08,.24)),open:()=>[392,523,659,784,1047].forEach((f,i)=>tone(f,i*.1,.4)),hop:()=>{tone(300,0,.07,'square',.04);tone(450,.06,.1,'square',.04)},win:()=>{[523,523,523,698,880,784,698,880,1047].forEach((f,i)=>tone(f,[0,.14,.28,.42,.7,.9,1.04,1.2,1.42][i],.5,'triangle',.16));[262,349,440,523].forEach(f=>tone(f,1.42,1.6,'sine',.09))}};
function audioOn(){try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();if(!music)music=setInterval(()=>{if(S.mute||document.hidden||view==='win')return;const[t,]=TUNE[worldNow()];tone(t[beat%t.length],0,.5,'sine',.028);if(beat%4===0)tone(t[beat%t.length]/2,0,1.2,'triangle',.022);beat++},420)}catch(e){}}
document.addEventListener('pointerdown',audioOn);document.addEventListener('keydown',audioOn);
const worldNow=()=>view==='home'||view==='enter'?0:(M?M.world:D&&D.world!==null?D.world:0);

/* ===== اجزای مشترک ===== */
let bgNow=-1;
function setWorld(){const w=worldNow();if(w!==bgNow){bgNow=w;$('#bg').innerHTML=scene(w);const r=document.documentElement.style,W=WORLDS[w];r.setProperty('--acc',W.accent);r.setProperty('--deep',W.deep);r.setProperty('--sea',W.sea[1])}}
function toast(t){const e=$('#toast');e.textContent=t;e.className='on';clearTimeout(toast.t);toast.t=setTimeout(()=>e.className='',3600)}
function ask(text,opts){const d=$('#dlg');d.innerHTML=`<div class="paper"><p>${text}</p><div class="row">${opts.map((o,i)=>`<button class="btn ${i?'alt':''}" data-k="${i}">${o[0]}</button>`).join('')}</div></div>`;d.hidden=false;$('button',d).focus();d.onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;d.hidden=true;SFX.tap();opts[b.dataset.k][1]?.()}}
async function copy(t,box){try{await navigator.clipboard.writeText(t);SFX.pick();toast('کپی شد. حالا برای کارآگاه بفرست.')}catch(e){box.focus();box.select();let ok=false;try{ok=document.execCommand('copy')}catch(_){}toast(ok?'کپی شد. حالا برای کارآگاه بفرست.':'متن انتخاب شد. خودت آن را کپی کن.')}}
const icon={mute:'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l6 5V4L7 9Z" fill="currentColor"/><path d="M16 9l5 6m0-6l-5 6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',on:'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l6 5V4L7 9Z" fill="currentColor"/><path d="M16 8.5q3 3.500 0 7M18.500 6q5 6 0 12" stroke="currentColor" stroke-width="2.200" fill="none" stroke-linecap="round"/></svg>',home:'<svg viewBox="0 0 24 24"><path d="M12 3L2 12h3v9h5v-6h4v6h5v-9h3Z" fill="currentColor"/></svg>',lock:'<svg viewBox="0 0 24 24"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.600"/><rect x="4" y="11" width="16" height="11" rx="3" fill="currentColor"/></svg>',ok:'<svg viewBox="0 0 24 24"><path d="M4 13l5 5L20 6" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
function bar(){const m=$('#mute');m.innerHTML=S.mute?icon.mute:icon.on;m.setAttribute('aria-label',S.mute?'وصل کردن صدا':'قطع صدا');m.setAttribute('aria-pressed',S.mute);$('#homeb').innerHTML=icon.home;$('#homeb').hidden=view==='home';const h=$('#helpb'),w=view==='home';h.className=w?'w':'';h.textContent=w?(S.seen?'راهنما':'اولین بار است؟ راهنما'):'؟';h.setAttribute('aria-label',w?h.textContent:'راهنمای این صفحه')}
$('#mute').onclick=()=>{S.mute=!S.mute;save();bar();SFX.pick()};
$('#homeb').onclick=()=>{SFX.tap();go('home')};
/* ===== راهنما ===== */
const shutGuide=()=>{$('#dlg').hidden=true;$('#helpb').focus({preventScroll:true})};
const guideBox=h=>{const d=$('#dlg');d.innerHTML=`<div class="paper guide">${h}</div>`;d.hidden=false;d.onclick=e=>{if(e.target===d)shutGuide()};$$('[data-gx]',d).forEach(b=>b.onclick=()=>{SFX.tap();shutGuide()});$('.btn',d)?.focus({preventScroll:true});return d};
$('#helpb').onclick=()=>{SFX.tap();if(view==='home'){S.seen=true;save();bar();return guideFull('maker')}guideHere()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#dlg').hidden&&$('#dlg .guide'))shutGuide()});
function go(v){view=v;setWorld();bar();$('#app').className='v-'+v;$('#app').innerHTML=V[v]();window.scrollTo(0,0);after[v]?.();NET.mount()}

/* ===== معما روی صفحه ===== */
function puzzleHTML(p,{print=false}={}){
  let h=`<p class="ask">${print?p.ask.replace('روی حرف‌هایش بزن','دور حرف‌هایش خط بکش'):p.ask}</p>`;
  const slots=`<div class="slots">${Array.from({length:p.n},(_,i)=>`<span class="slot">${p.nums?`<small>${fa(p.nums[i])}</small>`:''}<b></b></span>`).join('')}</div>`;
  const tools=print?'':'<div class="tools"><button class="mini" data-u>یکی به عقب</button><button class="mini" data-r>از نو</button></div>';
  if(p.type===0)h=`<blockquote>${p.text}</blockquote>`+h;
  if(p.type===1||p.type===2)h+=slots+`<div class="keys ${p.type===1?'num':'ana'} ${p.src.length>20?'many':''}">${p.src.map((k,i)=>`<button class="key" data-i="${i}">${k[0]}${k[1]?`<small>${fa(k[1])}</small>`:''}</button>`).join('')}</div>`+tools;
  if(p.type===3)h+=`<div class="grid" style="--c:${p.C}">${p.cells.map((c,i)=>`<button class="cell" data-i="${i}">${c}</button>`).join('')}</div>`+(print?'':'<div class="tools"><button class="mini" data-r>پاک کردن</button></div>');
  if(p.type===4)h+=(p.moves?`<ol class="moves">${p.moves.map(m=>`<li>${m}</li>`).join('')}</ol>`:'')+slots+`<div class="grid board" style="--c:${p.S}">${p.cells.map((c,i)=>{const k=p.marks?p.marks.indexOf(i):-1;return`<button class="cell ${((i/p.S|0)+i%p.S)%2?'dk':''} ${k>=0?'mk':''} ${i===p.start?'st':''}" data-i="${i}">${p.numbered&&k>=0?`<small>${fa(k+1)}</small>`:''}${c}${i===p.start&&print?'<i>♞</i>':''}</button>`}).join('')}${print?'':'<span class="kn"><svg viewBox="-40 -104 80 108"><path d="M-26 0H28V-9H-26Z"/><path d="M-20-10C-22-34 0-42-4-54C-14-46-24-40-32-46C-36-52-22-74-8-86L-4-98L6-88C28-82 34-46 20-10Z"/><circle cx="-9" cy="-70" r="5" fill="#fff"/></svg></span>'}</div>`+tools;
  return`<div class="pz t${p.type}">${h}<p class="say" aria-live="polite"></p></div>`;
}
function wire(el,p){
  const say=$('.say',el),won=()=>{SFX.yes();say.className='say good';say.textContent='آفرین، حلش کردی! حالا برو همان‌جا و تکهٔ کاغذی را پیدا کن.'},lost=t=>{SFX.no();say.className='say bad';say.textContent=t;el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')},clear=()=>{say.textContent='';say.className='say'};
  const slots=$$('.slot b',el);let seq=[];
  if(p.type===1||p.type===2){
    const draw=()=>{slots.forEach((s,i)=>s.textContent=seq[i]===undefined?'':p.src[seq[i]][0]);if(p.once)$$('.key',el).forEach((k,i)=>k.disabled=seq.includes(i))};
    el.onclick=e=>{const k=e.target.closest('.key');
      if(k&&seq.length<p.n){clear();SFX.tap();seq.push(+k.dataset.i);draw();if(seq.length===p.n)seq.every((s,i)=>p.src[s][0]===p.ans[i])?won():lost('هنوز نه! یک بار دیگر امتحان کن.')}
      if(e.target.closest('[data-u]')){seq.pop();clear();draw()}if(e.target.closest('[data-r]')){seq=[];clear();draw()}}}
  if(p.type===3){const on=new Set();el.onclick=e=>{const c=e.target.closest('.cell');if(c){SFX.tap();clear();const i=+c.dataset.i;on.has(i)?on.delete(i):on.add(i);c.classList.toggle('on');if(on.size===p.n)p.path.every(x=>on.has(x))?won():lost('این حرف‌ها کلمهٔ پنهان را نمی‌سازند.')}
      if(e.target.closest('[data-r]')){on.clear();clear();$$('.cell',el).forEach(c=>c.classList.remove('on'))}}}
  if(p.type===4){seq=[p.start];const kn=$('.kn',el);
    const draw=()=>{const a=seq[seq.length-1];kn.style.setProperty('--x',a%p.S);kn.style.setProperty('--y',a/p.S|0);$$('.cell',el).forEach((c,i)=>{c.classList.toggle('on',seq.includes(i));c.classList.toggle('at',i===a)});slots.forEach((s,i)=>s.textContent=seq[i]===undefined?'':p.cells[seq[i]])};draw();
    el.onclick=e=>{const c=e.target.closest('.cell');
      if(c){const i=+c.dataset.i;if(seq.includes(i))return;if(seq.length>=p.n)return lost('جای خالی نمانده. یکی به عقب برگرد یا از نو شروع کن.');
        if(!isKnight(p.S,seq[seq.length-1],i))return lost('اسب این‌طور نمی‌پرد: دو خانه مستقیم، یک خانه به پهلو.');
        clear();SFX.hop();seq.push(i);draw();if(seq.length===p.n)seq.every((s,k)=>p.cells[s]===p.ans[k])?won():lost('این مسیر کلمه را نمی‌سازد. راه دیگری را امتحان کن.')}
      if(e.target.closest('[data-u]')){if(seq.length>1)seq.pop();clear();draw()}if(e.target.closest('[data-r]')){seq=[p.start];clear();draw()}}}
}

/* ===== طراح ===== */
const STEPS=['کارآگاه','سن','دنیا','مخفیگاه‌ها','معماها','سورپرایز','نقشه','مخفی کردن','ارسال'];
const TITLES=['کارآگاه این ماجرا چه شکلی است؟','کارآگاه چند ساله است؟','نقشه مال کدام دنیاست؟','تکه‌های نقشه را کجا پنهان می‌کنی؟','هر مخفیگاه چه معمایی دارد؟','گنج چیست و کجاست؟','نقشه را چاپ کن','حالا تکه‌ها را مخفی کن','مأموریت آماده است!'];
const PRIV=/\d{6,}|@|https?:|www\./i;
const can=i=>[0,D.char!==null,D.age!==null,D.world!==null,D.items.length>=3,true,D.tre.trim()&&D.msg.trim()&&!PRIV.test(enDigits(D.tre+' '+D.msg).replace(/(\d)[\s-]+(?=\d)/g,'$1')),true,true,true][i];
const reach=()=>{let k=1;while(k<9&&can(k))k++;return k};
const mission=()=>({char:D.char,age:D.age,world:D.world,id:D.id,items:D.items,tre:D.tre.trim(),msg:D.msg.trim()});
function link(c){const own=/^https?:$/.test(location.protocol)&&!framed;return(own?location.href.split('#')[0]:ONLINE)+'#m-'+c}
const newCode=()=>{let c;do c=1000+Math.floor(Math.random()*9000);while(D.items.some(q=>q.c===c));return c};
const treIdeas=['زیر تخت','پشت پرده','داخل سبد اسباب‌بازی','کنار گلدان'],msgIdeas=['آفرین کارآگاه! جایزه‌ات منتظر توست.','تو بهترین کارآگاه دنیایی! امشب فیلم را تو انتخاب کن.','معما حل شد! بیا با هم جشن بگیریم.'];
const stepBody=[0,
 ()=>`<div class="pics three">${CHARS.map((c,i)=>`<button class="pic ${D.char===i?'on':''}" data-char="${i}">${hero(i)}<b>${c}</b></button>`).join('')}</div>`,
 ()=>`<div class="pics four">${AGES.map((c,i)=>`<button class="pic age ${D.age===i?'on':''}" data-age="${i}"><span class="ageh" style="--s:${[.62,.75,.87,1][i]}">${hero(D.char??2)}</span><b>${c}</b><small>${['معماهای ساده و کوتاه','کمی فکر لازم است','رمزهای چندمرحله‌ای','چالش جدی'][i]}</small></button>`).join('')}</div>`,
 ()=>`<div class="pics worlds">${WORLDS.map((w,i)=>`<button class="pic ${D.world===i?'on':''}" data-world="${i}">${mapSVG(i,3,{label:w.name})}<b>${w.name}</b></button>`).join('')}</div>`,
 ()=>`<p class="lead">۳ تا ۶ جا انتخاب کن. به همان ترتیبی که می‌زنی، تکه‌ها شماره می‌گیرند.</p><div class="room">${PLACES.map((c,i)=>{const k=D.items.findIndex(q=>q.p===i);return`<button class="ob ${k>=0?'on':''}" data-place="${i}" aria-pressed="${k>=0}">${objSVG(i)}<b>${c}</b>${k>=0?`<i>${fa(k+1)}</i>`:''}</button>`}).join('')}</div>`,
 ()=>{sel=Math.min(sel,D.items.length-1);const q=D.items[sel];return`<div class="tabs">${D.items.map((x,i)=>`<button class="ob sm ${i===sel?'on':''}" data-sel="${i}">${objSVG(x.p)}<b>${PLACES[x.p]}</b><i>${fa(i+1)}</i></button>`).join('')}</div><div class="types">${TYPES.map((t,i)=>`<button class="ty ${q.t===i?'on':''}" data-type="${i}" aria-pressed="${q.t===i}">${typeSVG(i)}<b>${t}</b></button>`).join('')}</div><div class="paper prev"><div class="prevh"><span>پیش‌نمایش کارت ${fa(sel+1)}، جواب: <b>${PLACES[q.p]}</b></span><button class="mini" data-roll>یک معمای دیگر</button></div><div id="pz"></div></div>`},
 ()=>`<div class="paper letter"><label for="tre">جای گنج</label><input id="tre" maxlength="60" autocomplete="off" value="${esc(D.tre)}" placeholder="مثلاً زیر تخت"><div class="chips">${treIdeas.map(t=>`<button class="chip" data-fill="tre">${t}</button>`).join('')}</div><label for="msg">پیام سورپرایز</label><textarea id="msg" rows="4" maxlength="300" placeholder="وقتی نقشه کامل شد، کارآگاه این پیام را می‌بیند.">${esc(D.msg)}</textarea><div class="chips">${msgIdeas.map(t=>`<button class="chip" data-fill="msg">${t}</button>`).join('')}</div><p class="note" id="priv">اسم واقعی، آدرس، شماره تلفن یا لینک ننویس.</p></div>`,
 ()=>`<div class="sheetv">${mapSVG(D.world,D.items.length,{codes:D.items.map(q=>q.c),label:'نقشهٔ چاپی با کد هر تکه'})}</div><label class="check"><input type="checkbox" id="cards" ${D.cards?'checked':''}><span>کارت‌های معما را هم چاپ کن (اختیاری)</span></label><div class="row">${framed?'<button class="btn" data-dl="html">فایل چاپ برای کامپیوتر</button><button class="btn alt" data-dl="png">عکس نقشه برای موبایل</button>':'<button class="btn" data-print>چاپ نقشه</button>'}</div><details class="paper"><summary>چاپگر ندارم</summary><p>یک نقشهٔ ساده روی کاغذ بکش، آن را ${fa(D.items.length)} تکه کن و روی هر تکه کد خودش را بنویس:</p><ul class="codes">${D.items.map((q,i)=>`<li>تکهٔ ${fa(i+1)}: <b>${fa(q.c)}</b></li>`).join('')}</ul></details>`,
 ()=>`<p class="lead">نقشه را از روی خط‌چین ببر. هر تکه را که مخفی کردی، رویش بزن.</p><div class="hides">${D.items.map((q,i)=>`<button class="hide ${D.hid.includes(i)?'on':''}" data-hid="${i}" aria-pressed="${D.hid.includes(i)}"><span class="th">${pieceThumb(D.world,D.items.length,i)}</span><span class="tx"><b>تکهٔ ${fa(i+1)}</b> با کد ${fa(q.c)}<br>برود کنار یا داخل <b>${PLACES[q.p]}</b></span>${objSVG(q.p)}<i>${D.hid.includes(i)?icon.ok:''}</i></button>`).join('')}<div class="hide gold"><span class="th"><svg viewBox="-70 -100 140 110">${chest(0,0,1)}</svg></span><span class="tx"><b>گنج</b> را اینجا بگذار:<br><b>${esc(D.tre)}</b></span></div></div><p class="note">تکه‌ها را جای بلند، داغ، برقی یا نزدیک دارو و مواد شوینده نگذار. اگر از یک وسیله چندتا دارید، ساده‌ترین را انتخاب کن.</p>`,
 ()=>{const c=encodeMission(mission());return`<div class="paper send"><div class="sendart">${hero(D.char)}</div><div><label for="lnk">لینک مأموریت</label><textarea id="lnk" rows="2" readonly dir="ltr">${link(c)}</textarea><div class="row"><button class="btn" data-copy="lnk">کپی لینک</button>${navigator.share&&!framed?'<button class="btn alt" data-share>فرستادن</button>':''}</div><label for="cod">کد مأموریت</label><textarea id="cod" rows="2" readonly dir="ltr">${c}</textarea><div class="row"><button class="btn alt" data-copy="cod">کپی کد</button></div><p class="note">اگر لینک باز نشد، کارآگاه کد را در صفحهٔ «کارآگاه هستم» می‌چسباند. همهٔ مأموریت داخل همین کد است.</p></div></div><div class="row"><button class="btn alt" data-here>بازی روی همین دستگاه</button></div>${tgCard('send')}`}
];
function designer(){
  const s=D.step,max=reach();
  return`<nav class="trail" aria-label="مرحله‌ها">${STEPS.map((t,i)=>`<button data-step="${i+1}" class="${i+1===s?'now':i+1<s?'past':''}" ${i+1>max?'disabled':''} aria-label="مرحلهٔ ${fa(i+1)}: ${t}" ${i+1===s?'aria-current="step"':''}><span>${i+1<s?icon.ok:fa(i+1)}</span></button>`).join('')}</nav><h1>${TITLES[s-1]}</h1><section class="stage s${s}">${stepBody[s]()}</section><div class="foot">${s>1?'<button class="btn alt" data-back>برگشت</button>':''}${s<9?`<button class="btn" data-next ${can(s)?'':'disabled'}>ادامه</button>`:''}</div>`;
}
function redraw(){const y=scrollY;$('#app').innerHTML=designer();after.design();scrollTo(0,y)}
function toStep(n){D.step=n;save();go('design')}
function defaults(){const t=[0,3,2,1,4];D.items.forEach((q,i)=>{if(q.t<0)q.t=D.age===0?[0,2,3,1,4,0][i]:[...t,0][i]})}
function startDesigner(fresh){M=null;if(fresh||!S.draft)S.draft=newDraft();D=S.draft;sel=0;save();go('design')}

/* ===== چاپ ===== */
function printHTML(){const m=mission();let h=`<section class="sheet">${mapSVG(m.world,m.items.length,{codes:m.items.map(q=>q.c)})}<p>از روی خط‌چین ببر. کد هر تکه باید روی همان تکه بماند.</p></section>`;
  if(D.cards){const c=m.items.map((q,i)=>`<article class="pcard"><h2>کارت ${fa(i+1)}</h2>${puzzleHTML(makePuzzle(q.p,q.t,m.age,q.s),{print:true})}</article>`);for(let i=0;i<c.length;i+=2)h+=`<section class="sheet two">${c.slice(i,i+2).join('')}</section>`}return h}
async function dl(kind){
  let d=null;try{d=await Promise.race([claude.use('downloads'),new Promise(r=>setTimeout(r,8000))])}catch(e){}
  if(!d)return toast('اینجا گرفتن فایل ممکن نیست. از بخش «چاپگر ندارم» استفاده کن.');
  try{
    if(kind==='html'){const doc=`<!DOCTYPE html><html lang="fa" dir="rtl"><meta charset="utf-8"><title>نقشهٔ گنج</title><style>${$('#css').textContent}body{background:#fff;overflow:auto}#print{display:block}</style><body><div id="print">${printHTML()}</div><script>onload=()=>document.fonts.ready.then(()=>print())<\/script></body></html>`;await d.save({filename:'naghshe-ganj.html',data:doc})}
    else await d.save({filename:'naghshe-ganj.png',data:await mapPNG()});
    toast('فایل آماده شد. بازش کن و چاپ بگیر.')
  }catch(e){toast('فایل ذخیره نشد. دوباره امتحان کن یا از «چاپگر ندارم» کمک بگیر.')}
}
async function mapPNG(){const m=mission(),face=($('#css').textContent.match(/@font-face\{[^}]*\}/g)||[]).filter(f=>f.includes('Vazir')).join('');
  const s=mapSVG(m.world,m.items.length,{codes:m.items.map(q=>q.c)}).replace('<svg ','<svg width="2400" height="1600" direction="rtl" ').replace('<defs>',`<style>${face}</style><defs>`);
  const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);await im.decode();await new Promise(r=>setTimeout(r,300));
  const c=document.createElement('canvas');c.width=2400;c.height=1600;c.getContext('2d').drawImage(im,0,0,2400,1600);return new Promise(r=>c.toBlob(r,'image/png'))}

/* ===== کارآگاه ===== */
function openMission(code){const m=decodeMission(code);if(!m)return false;const id=encodeMission(m);S.missions[id]??={step:0,begun:false,hints:m.items.map(()=>0),done:false};
  const ids=Object.keys(S.missions);if(ids.length>12)delete S.missions[ids.find(x=>x!==id)];
  S.cur=id;M=m;P=S.missions[id];D=null;save();go(P.done?'win':P.begun?'play':'story');return true}
const cardNow=()=>{const q=M.items[P.step];return makePuzzle(q.p,q.t,M.age,q.s)};
const V={
 home:()=>{const m=S.cur&&S.missions[S.cur];return`<header class="hero-t"><small class="fam">کارآگاه نقشهٔ گمشده</small><h1>گنج‌یاب</h1><p>یک نفر گنج را پنهان می‌کند، یک نفر ردش را می‌گیرد.</p><a class="agel" href="https://xgameroboto-lgtm.github.io/karagah/"${framed?' target="_blank" rel="noopener"':''}>مناسب ۵ تا ۱۰ سال <u>سن دیگری داری؟</u></a></header><div class="roles"><button class="role r1" data-role="d"><svg viewBox="0 0 320 240" aria-hidden="true"><path d="M0 0H320V240H0Z" fill="#f2b84b"/><path d="M0 170Q160 140 320 170V240H0Z" fill="#c9772f"/><g transform="translate(34 24) rotate(-5 120 80) scale(.19)"><path d="M-30-30H1230V830H-30Z" fill="#fff3d4"/>${mapArt(0,4)}</g><g transform="translate(224 62) rotate(24)"><path d="M0 0Q34-60 14-96Q-26-60-8 0Z" fill="#fff"/><path d="M14-96Q34-60 0 0Q10-50 14-96Z" fill="#d7e6ee"/><path d="M-8 0H0L-6 34Z" fill="#3b2314"/></g>${chest(250,222,.95)}</svg><b>طراح معما هستم</b><small>سورپرایز را آماده می‌کنم</small></button><button class="role r2" data-role="k"><svg viewBox="0 0 320 240" aria-hidden="true"><path d="M0 0H320V240H0Z" fill="#1d6f8c"/><circle cx="160" cy="116" r="104" fill="#3fa9b5"/><path d="M0 206Q160 180 320 206V240H0Z" fill="#0b4a63"/><g fill="#ffd98a"><path d="M40 60h34v30h-34ZM250 40h40v30h-40Z" transform="rotate(-8 160 100)"/></g><path d="M70 82Q110 40 140 70T262 74" fill="none" stroke="#d4342c" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/><svg x="62" y="14" width="196" height="224" viewBox="0 0 200 240">${hero(2).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg></svg><b>کارآگاه هستم</b><small>گنج را پیدا می‌کنم</small></button></div>${m&&m.begun&&!m.done?'<button class="btn resume" data-resume>ادامهٔ مأموریت نیمه‌کاره</button>':''}${NET.home()}${tgCard('home')}${NET.mail}`},
 enter:()=>`<h1>کارآگاه، خوش آمدی!</h1><div class="paper enter">${mascot(0)}<div><label for="mcode">لینک یا کد مأموریت را اینجا بچسبان</label><textarea id="mcode" rows="3" dir="ltr" autocapitalize="off" autocomplete="off" spellcheck="false"></textarea><p class="say" id="cerr" aria-live="polite"></p><div class="row"><button class="btn" data-open>باز کردن مأموریت</button></div></div></div>${S.cur&&S.missions[S.cur]&&!S.missions[S.cur].done?'<div class="row"><button class="btn alt" data-resume>ادامهٔ مأموریت قبلی</button></div>':''}`,
 design:designer,
 story:()=>`<h1>${WORLDS[M.world].name}</h1><div class="story"><div class="mapbox">${mapSVG(M.world,M.items.length,{lit:0,label:'نقشهٔ گمشده، همهٔ تکه‌ها قفل'})}</div><div class="paper tale">${hero(M.char)}<div><p>${WORLDS[M.world].story}</p><p>هر معما تو را به جایی در خانه می‌برد. آنجا یک تکهٔ کاغذی با کد ۴ رقمی پیدا می‌کنی.</p><button class="btn" data-begin>شروع مأموریت</button></div></div></div>`,
 play:()=>{const n=M.items.length,k=P.step,p=cardNow();return`<div class="game"><div class="left"><div class="mapbox">${mapSVG(M.world,n,{lit:k,label:`نقشه، ${fa(k)} تکه از ${fa(n)} تکه پیدا شده`})}</div><ol class="deck">${M.items.map((_,i)=>`<li class="${i<k?'done':i===k?'open':''}" aria-label="کارت ${fa(i+1)} ${i<k?'حل شده':i===k?'باز':'قفل'}">${i<k?icon.ok:i===k?fa(i+1):icon.lock}</li>`).join('')}</ol></div><div class="paper card"><div class="cardh">${mascot(M.world)}<div><h1>کارت ${fa(k+1)} از ${fa(n)}</h1><small>${WORLDS[M.world].guide} می‌گوید:</small></div></div><div id="pz"></div><div class="hints"><ol id="hl"></ol><button class="btn alt" data-hint></button></div><form id="cf"><label for="pc">کد ۴ رقمی روی تکهٔ کاغذی</label><div class="row"><input id="pc" inputmode="numeric" autocomplete="off" dir="ltr" maxlength="4" placeholder="••••"><button class="btn">باز کن</button></div><p class="say" id="cs" aria-live="assertive"></p></form></div></div>`},
 win:()=>`<div class="winw"><h1>نقشه کامل شد!</h1><p class="lead">${WORLDS[M.world].end}</p><div class="mapbox">${mapSVG(M.world,M.items.length,{label:'نقشهٔ کامل گنج'})}</div><div class="paper prize"><svg class="chest" viewBox="-70 -104 140 114" aria-hidden="true">${chest(0,0,1,true)}</svg><div><h2>گنج اینجاست: ${esc(M.tre)}</h2><p class="msg">${esc(M.msg)}</p></div>${hero(M.char)}</div><button class="btn big" data-turn>حالا نوبت توست!</button><button class="mini" data-replay>بازی دوبارهٔ همین مأموریت</button>${NET.win()}${tgCard('win')}</div>`
};
function drawHints(p){const u=P.hints[P.step];$('#hl').innerHTML=p.hints.slice(0,u).map(h=>`<li>${h}</li>`).join('');const b=$('[data-hint]');b.hidden=u>=3;b.textContent=['یک راهنمایی می‌خواهم','راهنمایی دوم','راهنمایی آخر'][u]||''}
const after={
 design:()=>{if(D.step===5){const q=D.items[sel],p=makePuzzle(q.p,q.t,D.age,q.s);$('#pz').innerHTML=puzzleHTML(p);wire($('#pz .pz'),p)}
   if(D.step===6)for(const i of['tre','msg'])$('#'+i).oninput=e=>{D[i]=e.target.value;D.ready=false;save();treCheck()};if(D.step===6)treCheck();
   if(D.step===9){D.ready=true;save()}
   $('.trail .now')?.scrollIntoView({block:'nearest',inline:'center'})},
 play:()=>{const p=cardNow();$('#pz').innerHTML=puzzleHTML(p);wire($('#pz .pz'),p);drawHints(p);
   $('#pc').oninput=e=>{e.target.value=fa(enDigits(e.target.value).replace(/\D/g,''))};$('#cf').onsubmit=e=>{e.preventDefault();tryCode()}},
 win:()=>{SFX.win();party()}
};
function treCheck(){const bad=PRIV.test(enDigits(D.tre+' '+D.msg).replace(/(\d)[\s-]+(?=\d)/g,'$1'));const n=$('#priv');n.classList.toggle('bad',bad);n.textContent=bad?'به نظر می‌رسد شماره یا نشانی نوشته‌ای. آن را پاک کن تا ادامه بدهیم.':'اسم واقعی، آدرس، شماره تلفن یا لینک ننویس.';$('[data-next]').disabled=!can(6);$$('.trail button').forEach((b,i)=>b.disabled=i+1>reach())}
let busy=false;
function tryCode(){
  if(busy)return;const v=enDigits($('#pc').value),s=$('#cs'),bad=t=>{SFX.no();s.className='say bad';s.textContent=t;const c=$('#cf');c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake');$('#pc').select()};
  if(v.length!==4)return bad('کد باید ۴ رقم باشد.');
  const k=P.step,c=+v;
  if(c!==M.items[k].c){const j=M.items.findIndex(q=>q.c===c);return bad(j>k?'این کد مال یک تکهٔ دیگر است. نگهش دار، بعداً لازم می‌شود.':j>=0?'این تکه را قبلاً روشن کرده‌ای. دنبال تکهٔ بعدی بگرد.':'این کد درست نیست. دوباره به تکهٔ کاغذی نگاه کن.')}
  busy=true;P.step++;const last=P.step===M.items.length;if(last){P.done=true;NET.done()}save();SFX.open();
  s.className='say good';s.textContent=last?'تکهٔ آخر پیدا شد!':'درست بود! یک تکه از نقشه روشن شد.';
  $('.left .mapbox').innerHTML=mapSVG(M.world,M.items.length,{lit:P.step,fresh:k});$('.left').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  const m=M;setTimeout(()=>{busy=false;if(M===m&&view==='play')go(last?'win':'play')},last?2300:2000);
}
function party(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=$('#fx'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;c.hidden=false;const col=['#ffd23f','#d4342c','#2fb5a5','#fff','#5b34b5','#e8772e'];
  const A=Array.from({length:170},()=>({x:Math.random()*c.width,y:-Math.random()*c.height,v:2+Math.random()*4,s:6+Math.random()*9,r:Math.random()*6,w:Math.random()*.2-.1,c:pick(Math.random,col)}));const t0=performance.now();
  const f=t=>{x.clearRect(0,0,c.width,c.height);if(t-t0>9000||view!=='win'){c.hidden=true;return}for(const p of A){p.y+=p.v;p.x+=Math.sin(p.y/40);p.r+=p.w;if(p.y>c.height&&t-t0<6000)p.y=-20;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66);x.restore()}requestAnimationFrame(f)};requestAnimationFrame(f)}

/* ===== رویدادها ===== */
$('#app').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset,has=k=>k in d;
  if(!b.closest('.pz')&&!b.closest('form'))SFX.tap();
  if(has('role')){if(d.role==='k')return go('enter');
    if(S.draft&&S.draft.ready)return ask('یک مأموریت آماده داری. جواب‌ها داخلش هستند، پس کارآگاه نباید آن را ببیند.',[['مأموریت تازه می‌سازم',()=>startDesigner(true)],['خودم طراحم، نشانم بده',()=>startDesigner()],['برگشت']]);return startDesigner()}
  if(has('resume')){if(!openMission(S.cur))toast('این مأموریت باز نشد. لینک را دوباره باز کن.');return}
  if(has('open')){if(!openMission($('#mcode').value)){SFX.no();const s=$('#cerr');s.className='say bad';s.textContent='این کد کامل نیست یا اشتباه است. همهٔ لینک یا کد را کپی کن.'}return}
  if(has('begin')){P.begun=true;save();SFX.open();NET.play();return go('play')}
  if(has('hint')){P.hints[P.step]++;save();return drawHints(cardNow())}
  if(has('turn'))return startDesigner(true);
  if(has('replay')){Object.assign(P,{step:0,begun:true,done:false,hints:M.items.map(()=>0)});save();return go('play')}
  if(!D)return;
  const auto=()=>{save();setWorld();redraw();const s=D.step;setTimeout(()=>{if(view==='design'&&D&&D.step===s)toStep(s+1)},420)};
  if(has('char')){D.char=+d.char;D.ready=false;SFX.pick();return auto()}
  if(has('age')){D.age=+d.age;D.ready=false;SFX.pick();return auto()}
  if(has('world')){D.world=+d.world;D.ready=false;SFX.pick();return auto()}
  if(has('place')){const p=+d.place,k=D.items.findIndex(q=>q.p===p);if(k>=0)D.items.splice(k,1);else if(D.items.length<6)D.items.push({p,t:-1,s:Math.floor(Math.random()*256),c:newCode()});else return toast('۶ مخفیگاه کافی است. یکی را بردار تا جا باز شود.');D.hid=[];D.ready=false;save();SFX.pick();return redraw()}
  if(has('sel')){sel=+d.sel;return redraw()}
  if(has('type')){D.items[sel].t=+d.type;D.ready=false;save();SFX.pick();return redraw()}
  if(has('roll')){D.items[sel].s=(D.items[sel].s+1)%256;save();return redraw()}
  if(has('fill')){const i=$('#'+d.fill);i.value=b.textContent;D[d.fill]=i.value;save();return treCheck()}
  if(has('print')){$('#print').innerHTML=printHTML();return document.fonts.ready.then(()=>window.print())}
  if(has('dl'))return dl(d.dl);
  if(has('hid')){const i=+d.hid;D.hid=D.hid.includes(i)?D.hid.filter(x=>x!==i):[...D.hid,i];save();return redraw()}
  if(has('copy')){const t=$('#'+d.copy);return copy(t.value,t)}
  if(has('share'))return navigator.share({title:'گنج‌یاب',text:'یک مأموریت کارآگاهی برای تو!',url:$('#lnk').value}).catch(()=>{});
  if(has('here')){const c=$('#cod').value;return ask('دستگاه را به کارآگاه بده. وقتی آماده بود، دکمه را بزند.',[['من کارآگاهم، شروع کن',()=>openMission(c)],['هنوز نه']])}
  if(has('back'))return toStep(D.step-1);
  if(has('next')){if(D.step===4)defaults();return toStep(D.step+1)}
  if(has('step')){if(D.items.length)defaults();return toStep(+d.step)}
});
$('#app').addEventListener('change',e=>{if(e.target.id==='cards'){D.cards=e.target.checked;save()}});
const fromHash=()=>{if(!/^#m-/.test(location.hash))return false;if(openMission(location.hash))return true;go('enter');const s=$('#cerr');s.className='say bad';s.textContent='لینک مأموریت ناقص است. کد مأموریت را از طراح بگیر و اینجا بچسبان.';return true};
addEventListener('hashchange',fromHash);
if(!fromHash())go('home');
