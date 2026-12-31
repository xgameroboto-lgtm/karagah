/* ===== کارآگاه نقشهٔ گمشده، نسخهٔ ۲. برنامه‌نویسی و پشتیبانی کد: azm.molaie@gmail.com ===== */
/* ===== وضعیت و حافظه ===== */
const NET_V='2';
const ONLINE='__ONLINE__';
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const framed=window.top!==window.self||!!window.claude;
const KEY='karagah-naghshe-v2',OLD='karagah-naghshe-v1';
const fresh=()=>({mute:false,vm:.5,vs:.8,size:0,calm:false,pin:null,drafts:[],missions:{},cur:null,notes:'',badges:{},days:{},daily:null,prac:0,age:1,mig:1});
let S=fresh(),canSave=true;
try{localStorage.setItem(KEY+'-t','1');localStorage.removeItem(KEY+'-t')}catch(e){canSave=false}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));canSave=true}catch(e){canSave=false}};
const newP=()=>({step:0,begun:false,done:false,h:{},w:{},s:{},bad:0,lock:0,t:Date.now()});
function load(){
  let a=null;try{a=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
  if(a&&typeof a==='object')Object.assign(S,a);
  else{ /* آوردن پیشرفت نسخهٔ یک */
    let o=null;try{o=JSON.parse(localStorage.getItem(OLD)||'null')}catch(e){}
    if(o){S.mute=!!o.mute;S.cur=o.cur||null;
      for(const c in o.missions||{}){const q=o.missions[c],p=newP();p.step=q.step|0;p.begun=!!q.begun;p.done=!!q.done;(q.hints||[]).forEach((n,i)=>{if(n)p.h[i+'p']=n});S.missions[c]=p}
      const d=o.draft;if(d&&d.items){const n=newDraft();Object.assign(n,{v:1,char:d.char,age:d.age,theme:d.world,venue:0,items:d.items.map(q=>({...q,q:[0,0]})),tre:d.tre||'',msg:d.msg||'',step:Math.min(9,d.step||1),hid:d.hid||[],id:d.id,cards:!!d.cards,ready:!!d.ready});n.items.forEach(q=>n.codes['0:'+q.p]=q.c);if(d.step>=7)n.printed=sigOf(n);S.drafts.push(n)}
      save()}}
}
const newDraft=()=>({v:2,char:null,age:null,theme:null,mask:0,venue:null,vn:'',items:[],codes:{},tre:'',msg:'',step:1,hid:[],id:Math.floor(Math.random()*65536),cards:false,ready:false,printed:null,t:Date.now()});
const sigOf=d=>d.items.map(q=>q.c).join();
let view='home',D=null,M=null,P=null,CODE=null,sel=0,part='q',PR=null,SU=null;
const calm=()=>S.calm||matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ===== صدا: همه با WebAudio ساخته می‌شود ===== */
let AC=null,beat=0,music=null;
function tone(f,t=0,d=.18,type='triangle',v=.12,ch='s'){const k=ch==='m'?S.vm:S.vs;if(!AC||S.mute||!k)return;const o=AC.createOscillator(),a=AC.createGain(),s=AC.currentTime+t;o.type=type;o.frequency.value=f;a.gain.setValueAtTime(0,s);a.gain.linearRampToValueAtTime(v*k*1.3,s+.015);a.gain.exponentialRampToValueAtTime(.0006,s+d);o.connect(a).connect(AC.destination);o.start(s);o.stop(s+d+.03)}
function noise(t=0,d=.3,f=900,v=.12){if(!AC||S.mute||!S.vs)return;const n=AC.sampleRate*d|0,b=AC.createBuffer(1,n,AC.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*(1-i/n);const s=AC.createBufferSource(),q=AC.createBiquadFilter(),a=AC.createGain();q.type='bandpass';q.frequency.value=f;a.gain.value=v*S.vs*1.6;s.buffer=b;s.connect(q).connect(a).connect(AC.destination);s.start(AC.currentTime+t)}
const scaleNow=()=>{const t=themeNow();return t===null||t<3?[262,330,392,494]:THEMES[t].scale};
const SFX={tap:()=>noise(0,.05,1800,.1),pick:()=>{noise(0,.06,1200,.12);tone(scaleNow()[1],0,.16)},no:()=>{tone(174,0,.22,'triangle',.09);tone(147,.14,.3,'triangle',.08)},yes:()=>scaleNow().slice(0,3).forEach((f,i)=>tone(f*2,i*.08,.3)),open:()=>[...scaleNow(),scaleNow()[0]*2].forEach((f,i)=>tone(f*(i<4?1:1),i*.1,.42)),hop:()=>noise(0,.09,600,.18),beat:()=>{tone(196,0,.13,'sine',.3);noise(0,.05,900,.12)},rest:()=>{},
 win:()=>{const c=scaleNow();[0,1,2,3,2,3].forEach((k,i)=>tone(c[k]*2,i*.16,.5,'triangle',.14));c.forEach(f=>tone(f,1.05,1.7,'sine',.09));
  const id=themeNow()>2?THEMES[themeNow()].id:'';if(id==='sports'){noise(.1,1.8,1100,.3);tone(2350,0,.5,'square',.03)}if(id==='space')noise(1,2.4,220,.5);if(id==='crime')noise(.55,.16,300,.6);if(id==='sea')noise(0,2.4,420,.2);if(id==='time')[0,.3,.6,.9].forEach(t=>noise(t,.04,2600,.3));if(id==='wildlife')[0,.22,.5].forEach(t=>tone(1800+t*700,t,.12,'sine',.07));if(id==='food')tone(1568,0,1.2,'sine',.12);if(id==='geo')noise(0,2,300,.18)}};
function audioOn(){try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();music??=setInterval(()=>{if(S.mute||document.hidden||view==='win'||!S.vm)return;const c=scaleNow(),i=beat++;if(i%8<6&&i%3!==2)tone(c[(i*3+(i>>3))%4],0,.7,'sine',.05,'m');if(i%8===0)tone(c[0]/2,0,1.8,'triangle',.05,'m')},460)}catch(e){}}
document.addEventListener('pointerdown',audioOn);document.addEventListener('keydown',audioOn);

/* ===== اجزای مشترک ===== */
const ic=b=>`<svg viewBox="0 0 24 24" aria-hidden="true">${b}</svg>`;
const icon={x:ic('<path d="M5 5L19 19M19 5L5 19" stroke="currentColor" stroke-width="3.500" stroke-linecap="round"/>'),mute:ic('<path d="M3 9v6h4l6 5V4L7 9Z" fill="currentColor"/><path d="M16 9l5 6m0-6l-5 6" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/>'),on:ic('<path d="M3 9v6h4l6 5V4L7 9Z" fill="currentColor"/><path d="M16 8.500q3 3.500 0 7M18.500 6q5 6 0 12" stroke="currentColor" stroke-width="2.200" fill="none" stroke-linecap="round"/>'),menu:ic('<path d="M4 6H20M4 12H20M4 18H14" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'),desk:ic('<path d="M2 8H22V12H20V21H16V12H8V21H4V12H2Z" fill="currentColor"/><path d="M9 7L11 2H16L18 7Z" fill="currentColor"/>'),note:ic('<path d="M5 2H19V22H5Z" fill="currentColor"/><path d="M9 7H16M9 11H16M9 15H13" stroke="var(--tbg,#fff)" stroke-width="1.800"/>'),reset:ic('<path d="M5 12a7 7 0 1 1 2.500 5.400" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M1 9L5 14L10 9Z" fill="currentColor"/>'),lock:ic('<path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.600"/><path d="M4 11H20V22H4Z" fill="currentColor"/>'),ok:ic('<path d="M4 13l5 5L20 6" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'),play:ic('<path d="M6 3L21 12L6 21Z" fill="currentColor"/>')};
const themeNow=()=>view==='lesson'?PATH.theme():['story','play','win'].includes(view)&&M?M.theme:view==='design'&&D&&D.theme!==null&&D.step>3&&D.step<9?D.theme:(view==='daily'||view==='practice')&&PR&&PR.theme!==undefined?PR.theme:null;
let bgNow=null;
function dress(){
  const t=themeNow(),table=!['story','play','win'].includes(view),k=table?'desk':t;
  if(k!==bgNow){bgNow=k;$('#bg').innerHTML=bgOf(k)}
  document.body.dataset.t=t===null?'core':t<3?'classic':THEMES[t].id;document.body.dataset.on=table?'desk':'theme';
  document.body.classList.toggle('calm',calm());document.documentElement.style.fontSize=[100,115,132][S.size]+'%';
  const flat=['design','story','play','win'].includes(view);
  $('#top').innerHTML=!flat&&view!=='lesson'?`<button data-guide class="gbtn">راهنما</button><button data-mute aria-label="${S.mute?'وصل کردن صدا':'قطع صدا'}">${S.mute?icon.mute:icon.on}</button>`:`${flat?`<button data-menu aria-label="منوی بازی">${icon.menu}</button>`:`<button data-exit aria-label="خروج از درس">${icon.x}</button>`}<span class="tl"><button data-guide aria-label="راهنمای این صفحه"><b>؟</b></button><button data-mute aria-label="${S.mute?'وصل کردن صدا':'قطع صدا'}">${S.mute?icon.mute:icon.on}</button></span>`;
  $('#nosave').hidden=canSave;
}
function toast(t){const e=$('#toast');e.textContent=t;e.className='on';clearTimeout(toast.t);toast.t=setTimeout(()=>e.className='',3800)}
/* پنجرهٔ کاغذی. opts: [متن، کار، کلاس] */
function ask(html,opts=[],cls=''){const d=$('#dlg');d.className=cls;d.innerHTML=`<div class="slip">${html}${opts.length?`<div class="row col">${opts.map((o,i)=>`<button class="btn ${o[2]||(i?'alt':'')}" data-k="${i}">${o[0]}</button>`).join('')}</div>`:''}</div>`;
  if(!d.open)d.showModal();d.onclick=e=>{const b=e.target.closest('[data-k]');if(b){shut();SFX.tap();return opts[b.dataset.k][1]?.()}if(e.target===d)shut()};return d}
const shut=()=>{const d=$('#dlg');if(d.open)d.close()};
async function copy(t,box){let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch(e){box.focus();box.select();try{ok=document.execCommand('copy')}catch(_){}}SFX.pick();toast(ok?'کپی شد. حالا برای کارآگاه بفرست.':'متن انتخاب شد. خودت آن را کپی کن.')}

/* ===== رفت‌وآمد بین صفحه‌ها، با دکمهٔ برگشت مرورگر ===== */
const clean=()=>location.pathname+location.search;
function go(v,{replace=false}={}){
  view=v;const st={v,step:v==='design'?D.step:0,d:v==='design'?S.drafts.indexOf(D):-1,code:['story','play','win'].includes(v)?CODE:null},url=st.code?clean()+'#m-'+CODE:clean();
  const same=history.state&&JSON.stringify(history.state)===JSON.stringify(st);
  try{history[replace||same?'replaceState':'pushState'](st,'',url)}catch(e){try{history[replace||same?'replaceState':'pushState'](st,'')}catch(_){}}
  paint()}
function paint(top=true){dress();$('#app').className='v-'+view;$('#app').innerHTML=V[view]();PATH.tabs();if(top)window.scrollTo(0,0);after[view]?.();NET.mount()}
addEventListener('popstate',e=>{const s=e.state;shut();if(!s){if(!fromHash()){view='home';paint()}return}
  if(s.code){if(!setMission(s.code)){view='home';return paint()}view=P.done&&s.v!=='win'?'win':s.v==='win'&&!P.done?'play':s.v;return paint()}
  if(s.v==='design'){const d=S.drafts[s.d];if(!d||D!==d){view='home';return paint()}D.step=s.step;view='design';return paint()}
  if(s.v==='lesson'&&!PATH.on()||s.v==='practice'&&!PR||s.v==='daily'&&!PR){view='home';return paint()}
  view=s.v;paint()});
addEventListener('hashchange',()=>{if(!history.state)fromHash()});

/* ===== راهنما ===== */
const guideBox=h=>{const d=ask(h,[],'guide');$$('[data-gx]',d).forEach(b=>b.onclick=()=>{SFX.tap();shut()});return d};
function openGuide(){if(view==='home'){S.seen=1;save();dress();return guideFull('maker')}guideHere()}

/* ===== ریست ===== */
function wipePart(){const k=P.step,key=k+(stageOf()==='q'?'q':'p');delete P.w[key];delete P.w[key+'f'];delete P.h[key];delete P.s[key];save();paint();toast('این معما از نو شروع شد.')}
function wipeMission(){const t=P.t;Object.keys(P).forEach(k=>delete P[k]);Object.assign(P,newP(),{t,begun:true});save();go('play');toast('مأموریت از اول شروع شد. لینک و کدها همان قبلی‌اند.')}
function wipeAll(){ask(`<h2>پاک کردن همه‌چیز؟</h2><p>این‌ها از این دستگاه پاک می‌شوند: همهٔ پرونده‌ها و پیشرفتشان، مأموریت‌هایی که ساخته‌ای، نشان‌ها، یادداشت‌ها و تنظیمات. برگرداندنی نیست.</p><p>لینک‌هایی که برای دیگران فرستاده‌ای همچنان کار می‌کنند.</p>`,[['نه، نگه دار'],['بله، همه را پاک کن',()=>{try{localStorage.removeItem(KEY);localStorage.removeItem(OLD)}catch(e){}S=fresh();D=M=P=PR=null;save();go('home');toast('همه‌چیز پاک شد. از اول شروع کنیم!')},'warn']])}
function resetMenu(){
  const o=[];if(M&&view==='play')o.push(['این معما از نو',wipePart,'alt']);
  if(M&&view!=='design')o.push(['این مأموریت از نو',()=>ask(`<h2>مأموریت از اول شروع شود؟</h2><p>جواب‌های حل‌شده، تکه‌های روشن و راهنماهای بازشدهٔ همین مأموریت پاک می‌شوند. لینک، کدها و نقشهٔ چاپ‌شده عوض نمی‌شوند.</p>`,[['نه، ادامه می‌دهم'],['بله، از اول',wipeMission,'warn']]),'alt']);
  o.push(['پاک کردن همه‌چیز',wipeAll,'alt'],['برگشت']);ask('<h2>ریست</h2><p>کدام را می‌خواهی از نو شروع کنی؟</p>',o)}
function menu(){const inM=['play','win','story'].includes(view);
  const d=ask(`<h2>منوی بازی</h2><div class="mlist"><button class="mi" data-m="go">${icon.play}<span>ادامه</span></button><button class="mi" data-m="reset">${icon.reset}<span>ریست</span></button><button class="mi" data-m="sound">${S.mute?icon.mute:icon.on}<span>${S.mute?'وصل کردن صدا':'قطع صدا'}</span></button><button class="mi" data-m="note">${icon.note}<span>دفترچه</span></button><button class="mi" data-m="guide"><b class="miq">؟</b><span>راهنما</span></button><button class="mi" data-m="desk">${icon.desk}<span>برگشت به مسیر</span></button><button class="mi" data-m="base">${robo()}<span>کانال گیم ربوتو</span></button></div>`);
  $$('[data-m]',d).forEach(b=>b.onclick=()=>{SFX.tap();shut();({go(){},reset:resetMenu,sound(){S.mute=!S.mute;save();dress()},note:notebook,base:roboBase,guide:()=>guideFull(...hereNow().slice(2)),desk:()=>go('home')})[b.dataset.m]()})}
const roboBase=()=>ask(tgCard('base'),[['بستن',null,'alt']],'base');
function notebook(){const d=ask(`<h2>دفترچهٔ کارآگاه</h2><label class="sr" for="nt">یادداشت‌ها</label><textarea id="nt" class="lined" rows="9" placeholder="سرنخ‌هایت را اینجا بنویس. خودش ذخیره می‌شود.">${esc(S.notes)}</textarea><p class="note">اسم واقعی، آدرس یا شماره تلفن ننویس. این یادداشت فقط روی همین دستگاه می‌ماند.</p>`,[['بستن دفترچه']],'book');$('#nt',d).oninput=e=>{S.notes=e.target.value.slice(0,6000);save()}}

/* ===== رمز تصویری طراح ===== */
function pinPad(title,done,extra=[]){let seq=[];const d=ask(`<h2>${title}</h2><div class="pinv" aria-live="polite"></div><div class="pins">${PINS.map((p,i)=>`<button class="pin" data-p="${i}" aria-label="${p[0]}">${pinSVG(i)}</button>`).join('')}</div>`,extra);
  const draw=()=>$('.pinv',d).innerHTML=[0,1,2].map(i=>`<span>${seq[i]===undefined?'':pinSVG(seq[i])}</span>`).join('');draw();
  $$('.pin',d).forEach(b=>b.onclick=()=>{SFX.tap();seq.push(+b.dataset.p);draw();if(seq.length===3)setTimeout(()=>{const s=seq;seq=[];if(done(s)===false){SFX.no();$('.pinv',d).classList.add('shake');setTimeout(()=>{$('.pinv',d)?.classList.remove('shake');draw()},450)}},220)})}
function needPin(cb){if(S.pin!==null)return cb();pinPad('یک رمز سه‌شکلی بساز',s=>{S.pin=s;save();shut();toast('رمز طراح ذخیره شد. به کارآگاه نگو!');cb()},[['رمز نمی‌خواهم',()=>{S.pin=0;save();cb()},'alt']]);$('#dlg h2').insertAdjacentHTML('afterend','<p>جواب‌ها داخل مأموریت هستند. با این رمز، کارآگاه نمی‌تواند یواشکی نگاه کند. سه شکل را به ترتیب بزن.</p>')}
function openDraft(d){const secret=d.items.length>0,enter=()=>{D=d;M=null;sel=0;go('design')};
  if(!secret)return enter();
  if(!S.pin)return ask('<h2>فقط برای طراح</h2><p>جواب معماها و جای تکه‌ها داخل این مأموریت است. اگر کارآگاه هستی، برگرد!</p>',[['من طراحم، باز کن',enter],['برگشت']]);
  pinPad('رمز طراح را بزن',s=>{if(s.join()!==S.pin.join())return false;shut();enter()},[['رمز یادم نیست',()=>ask('<h2>رمز را فراموش کرده‌ای؟</h2><p>برای اینکه جواب‌ها لو نروند، تنها راه این است که مأموریت‌های ساخته‌شده و رمز با هم پاک شوند. پرونده‌های کارآگاه سر جایشان می‌مانند.</p>',[['نه، دوباره فکر می‌کنم'],['پاک کردن ساخته‌ها و رمز',()=>{S.drafts=[];S.pin=null;D=null;save();go('home')},'warn']]),'alt'],['برگشت',null,'alt']]);
  $('#dlg h2').insertAdjacentHTML('afterend','<p>جواب‌ها داخل این مأموریت است. اگر کارآگاه هستی، برگرد!</p>')}
function startNew(pre){const d=Object.assign(newDraft(),pre||{});if(!pre){const e=S.drafts.find(x=>!x.items.length&&x.char===null);if(e){D=e;M=null;e.step=1;return go('design')}}S.drafts.push(d);D=d;M=null;sel=0;save();go('design')}

/* ===== معما روی صفحه ===== */
const KNIGHT='<span class="kn"><svg viewBox="-40 -104 80 108"><path d="M-26 0H28V-9H-26Z"/><path d="M-20-10C-22-34 0-42-4-54C-14-46-24-40-32-46C-36-52-22-74-8-86L-4-98L6-88C28-82 34-46 20-10Z"/><circle cx="-9" cy="-70" r="5" fill="#fff"/></svg></span>';
function puzzleHTML(p,{print=false}={}){
  let h=`<p class="ask">${print?p.ask.replace('روی حرف‌هایش بزن','دور حرف‌هایش خط بکش'):p.ask}</p>`;
  const slots=`<div class="slots">${Array.from({length:p.n},(_,i)=>`<span class="slot">${p.nums?`<small>${fa(p.nums[i])}</small>`:''}<b></b></span>`).join('')}</div>`;
  const tools=print?'':'<div class="tools"><button class="mini" data-u>یکی به عقب</button><button class="mini" data-r>پاک کردن</button></div>';
  if(p.type===0)h=`<blockquote>${esc(p.text)}</blockquote>`+h;
  if(p.type===1||p.type===2)h+=slots+`<div class="keys ${p.type===1?'num':'ana'} ${p.src.length>20?'many':''}">${p.src.map((k,i)=>`<button class="key" data-i="${i}">${k[0]}${k[1]?`<small>${fa(k[1])}</small>`:''}</button>`).join('')}</div>`+tools;
  if(p.type===3)h+=`<div class="grid" style="--c:${p.C}">${p.cells.map((c,i)=>`<button class="cell" data-i="${i}">${c}</button>`).join('')}</div>`+(print?'':'<div class="tools"><button class="mini" data-r>پاک کردن</button></div>');
  if(p.type===4)h+=(p.moves?`<ol class="moves">${p.moves.map(m=>`<li>${m}</li>`).join('')}</ol>`:'')+slots+`<div class="grid board" style="--c:${p.S}">${p.cells.map((c,i)=>{const k=p.marks?p.marks.indexOf(i):-1;return`<button class="cell ${((i/p.S|0)+i%p.S)%2?'dk':''} ${k>=0?'mk':''} ${i===p.start?'st':''}" data-i="${i}">${p.numbered&&k>=0?`<small>${fa(k+1)}</small>`:''}${c}${i===p.start&&print?'<i>♞</i>':''}</button>`}).join('')}${print?'':KNIGHT}</div>`+tools;
  return`<div class="pz t${p.type}">${h}<p class="say" aria-live="polite"></p></div>`}
/* mem: {get,set} کار نیمه‌کاره را نگه می‌دارد. won: بعد از حل */
function sayer(el){const s=$('.say',el);return{clear(){s.textContent='';s.className='say'},good(t){s.className='say good';s.textContent=t},bad(t){SFX.no();s.className='say bad';s.textContent=t;el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')}}}
function wire(el,p,mem,won,goodText){
  const say=sayer(el),slots=$$('.slot b',el);let seq=(mem.get()||[]).filter(Number.isInteger);
  const win=silent=>{say.good(goodText);if(!silent){SFX.yes();won()}},keep=()=>mem.set(seq);
  if(p.type===1||p.type===2){
    seq=seq.filter(i=>p.src[i]).slice(0,p.n);const right=()=>seq.length===p.n&&seq.every((s,i)=>p.src[s][0]===p.ans[i]);
    const draw=()=>{slots.forEach((s,i)=>s.textContent=seq[i]===undefined?'':p.src[seq[i]][0]);if(p.once)$$('.key',el).forEach((k,i)=>k.disabled=seq.includes(i))};draw();if(right())win(true);
    el.onclick=e=>{const k=e.target.closest('.key');
      if(k&&seq.length<p.n){say.clear();SFX.tap();seq.push(+k.dataset.i);keep();draw();if(seq.length===p.n)right()?win():say.bad('هنوز نه! یکی به عقب برگرد یا پاک کن و دوباره بچین.')}
      if(e.target.closest('[data-u]')){seq.pop();keep();say.clear();draw()}if(e.target.closest('[data-r]')){seq=[];keep();say.clear();draw()}}}
  if(p.type===3){const on=new Set(seq.filter(i=>i<p.cells.length)),right=()=>on.size===p.n&&p.path.every(x=>on.has(x)),cs=$$('.cell',el),draw=()=>cs.forEach((c,i)=>{c.classList.toggle('on',on.has(i));c.setAttribute('aria-pressed',on.has(i))});draw();if(right())win(true);
    el.onclick=e=>{const c=e.target.closest('.cell');if(c){SFX.tap();say.clear();const i=+c.dataset.i;on.has(i)?on.delete(i):on.add(i);draw();mem.set([...on]);if(on.size===p.n)right()?win():say.bad('این حرف‌ها کلمهٔ پنهان را نمی‌سازند.')}
      if(e.target.closest('[data-r]')){on.clear();mem.set([]);say.clear();draw()}}}
  if(p.type===4){
    if(seq[0]!==p.start||seq.some((x,i)=>i&&!isKnight(p.S,seq[i-1],x))||seq.length>p.n)seq=[p.start];
    const kn=$('.kn',el),right=()=>seq.length===p.n&&seq.every((s,k)=>p.cells[s]===p.ans[k]);
    const draw=()=>{const a=seq[seq.length-1];kn.style.setProperty('--x',a%p.S);kn.style.setProperty('--y',a/p.S|0);$$('.cell',el).forEach((c,i)=>{c.classList.toggle('on',seq.includes(i));c.classList.toggle('at',i===a)});slots.forEach((s,i)=>s.textContent=seq[i]===undefined?'':p.cells[seq[i]])};draw();if(right())win(true);
    el.onclick=e=>{const c=e.target.closest('.cell');
      if(c){const i=+c.dataset.i;if(seq.includes(i))return;if(seq.length>=p.n)return say.bad('جای خالی نمانده. یکی به عقب برگرد یا پاک کن.');
        if(!isKnight(p.S,seq[seq.length-1],i))return say.bad('اسب این‌طور نمی‌پرد: دو خانه مستقیم، یک خانه به پهلو.');
        say.clear();SFX.hop();seq.push(i);keep();draw();if(seq.length===p.n)right()?win():say.bad('این مسیر کلمه را نمی‌سازد. راه دیگری را امتحان کن.')}
      if(e.target.closest('[data-u]')){if(seq.length>1)seq.pop();keep();say.clear();draw()}if(e.target.closest('[data-r]')){seq=[p.start];keep();say.clear();draw()}}}
}

/* ===== سؤال تم روی صفحه ===== */
const SW={سبز:'#2f8a4a',سفید:'#fdfdfa',قرمز:'#c9302c',سیاه:'#17171a',طلایی:'#f0bf2c',آبی:'#2b62ad'};
const dotsOf=s=>`<span class="rh">${[...s].map(c=>c==='1'?'<i class="b"></i>':'<i class="r"></i>').join('')}</span>`;
function pinMap(q){const w=q.map==='w',vb=w?[0,8,360,142]:[-10,-10,380,350];
  return`<div class="pmap ${w?'':'ir'}" style="aspect-ratio:${vb[2]}/${vb[3]}"><svg viewBox="${vb.join(' ')}" aria-hidden="true">${w?`<path d="${LANDP}" fill-rule="evenodd" class="ld"/>`:`<path d="${IRANP}" class="ld"/>`}</svg>${q.P.map((p,i)=>{const[x,y]=(w?ll:il)(p[1],p[2]);return`<button class="pn" data-o="${i}" style="left:${((x-vb[0])/vb[2]*100).toFixed(1)}%;top:${((y-vb[1])/vb[3]*100).toFixed(1)}%" aria-label="سنجاق ${fa(i+1)}"><span>${fa(i+1)}</span></button>`}).join('')}</div>`}
/* چرخ رمز: حلقهٔ بیرونی حرف‌ها ثابت، حلقهٔ درونی عددها چرخان */
const wheelSVG=({L,N})=>{const at=(i,r)=>{const a=i*Math.PI/6;return[(150+r*Math.sin(a)).toFixed(1),(150-r*Math.cos(a)).toFixed(1)]},ln=(r1,r2)=>L.map((_,i)=>{const[x,y]=at(i+.5,r1),[X,Y]=at(i+.5,r2);return`M${x} ${y}L${X} ${Y}`}).join(''),tx=(A,r)=>A.map((c,i)=>{const[x,y]=at(i,r);return`<text x="${x}" y="${y}" dy=".36em" text-anchor="middle">${c}</text>`}).join('');
  return`<svg viewBox="0 0 300 300" role="img" aria-label="چرخ رمز با دوازده حرف و دوازده عدد"><circle cx="150" cy="150" r="146" fill="#3d4b57"/><path d="${ln(100,146)}" stroke="#26323a" stroke-width="3"/><g fill="#fff">${tx(L,122)}</g><g class="in"><circle cx="150" cy="150" r="98" fill="#d6a63c"/><path d="${ln(50,98)}" stroke="#8a6212" stroke-width="3"/><g fill="#2b2018">${tx(N,75)}</g></g><circle cx="150" cy="150" r="44" fill="#26323a"/><circle cx="150" cy="150" r="12" fill="#d6a63c"/></svg>`};
function qHTML(q,{print=false}={}){
  let h='';const k=q.kind,op=(o,i,x='')=>`<button class="op" data-o="${i}"><i class="no">${fa(i+1)}</i>${x}<span>${esc(o)}</span></button>`;
  if(q.art)h+=`<div class="qart">${q.art()}</div>`;
  if(q.clues)h+=`<ul class="clues">${q.clues.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`;
  h+=`<p class="ask">${esc(q.ask)}</p>`;
  if(k==='choice')h+=`<div class="ops ${q.oa?'pic':''} ${q.lie?'long':''}" style="--n:${q.opts.length}">${q.opts.map((o,i)=>op(o,i,q.oa?`<span class="oa">${q.oa(i)}</span>`:'')).join('')}</div>`;
  if(k==='pad'){const n=q.keys.length,dg=/[0-9۰-۹]/.test(q.keys[0]);
    if(q.wh)h+=`<div class="wheel">${wheelSVG(q.wh)}<div class="tools"><button class="mini" data-w="1">چرخش به راست</button><button class="mini" data-w="-1">چرخش به چپ</button></div></div>`;
    if(q.flip&&!print)h+='<div class="tools"><button class="mini" data-flip aria-pressed="false">وارونه کن</button></div>';
    h+=`<div class="safe"><svg class="lk0" viewBox="0 0 40 40" aria-hidden="true"><path class="sh" d="M11 19V12a9 9 0 0 1 18 0V19" fill="none" stroke="#c9d3da" stroke-width="5"/><path d="M6 18H34V38H6Z" fill="#d6a63c"/><circle cx="20" cy="27" r="4" fill="#26323a"/></svg><div class="slots" dir="${q.dir}" role="status" aria-label="جای جواب">${q.ans.map(()=>'<b></b>').join('')}</div>${print?'':`<div class="keys" dir="${q.dir}" style="--c:${dg?5:Math.min(6,n)}">${q.keys.map((c,i)=>`<button data-o="${i}">${c}</button>`).join('')}</div><button class="bk" data-back>پاک کردن آخری</button>`}</div>`}
  if(k==='rhythm')h+=`<div class="rhy"><button class="btn" data-play>پخش ضرب</button><div class="lamp" aria-hidden="true">${[...q.pt].map(()=>'<b></b>').join('')}</div></div><div class="ops">${q.opts.map((o,i)=>`<button class="op" data-o="${i}" aria-label="الگوی ${fa(i+1)}: ${[...o].map(c=>c==='1'?'ضربه':'سکوت').join('، ')}"><i class="no">${fa(i+1)}</i>${dotsOf(o)}</button>`).join('')}</div>`;
  if(k==='pin')h+=pinMap(q)+`<div class="ops">${q.P.map((p,i)=>op(`سنجاق ${fa(i+1)}`,i)).join('')}</div>`;
  if(k==='order')h+=`<ol class="line ${q.sk||''}" style="--n:${q.opts.length}">${q.opts.map((_,i)=>`<li><i class="no">${fa(i+1)}</i><span></span></li>`).join('')}</ol><div class="ops ${q.ia?'pic':''}">${q.opts.map((o,i)=>op(o,i,q.ia?`<span class="oa">${q.ia(i)}</span>`:'').replace(/<i class="no">.*?<\/i>/,'')).join('')}</div>`;
  if(k==='flag')h+=`<div class="flagb" role="img" aria-label="پرچم خالی با سه نوار">${[0,1,2].map(()=>'<span></span>').join('')}</div><div class="ops">${q.opts.map((o,i)=>`<button class="op" data-o="${i}"><span class="sw" style="background:${SW[o]}"></span><span>${o}</span></button>`).join('')}</div>`;
  if(k==='multi')h+=`<div class="ops tray">${q.opts.map((o,i)=>op(o,i).replace(/<i class="no">.*?<\/i>/,'<i class="ck"></i>')).join('')}</div>${print?'':'<div class="tools"><button class="btn" data-chk>همین‌ها هستند</button></div>'}`;
  if(k==='match')h+=`<div class="mt"><div class="ml">${q.L.map((o,i)=>`<button class="op" data-l="${i}">${q.la?`<span class="oa">${q.la(i)}</span>`:''}<span>${esc(o)}</span><i class="lk"></i></button>`).join('')}</div><div class="mr">${q.R.map((o,i)=>`<button class="op" data-o="${i}"><i class="lk"></i><i class="no">${fa(i+1)}</i><span>${esc(o)}</span></button>`).join('')}</div></div>${print?'':'<div class="tools"><button class="mini" data-r>پاک کردن</button></div>'}`;
  if(k==='mix')h+=`<div class="mixr"><svg class="blob" viewBox="0 0 120 100" role="img" aria-label="رنگ هدف: ${q.c[0]}"><path d="M20 50Q10 14 52 16Q104 6 106 48Q112 92 62 88Q24 92 20 50Z" fill="${q.c[1]}"/></svg><span class="eq">=</span><span class="pot"></span><span class="eq">+</span><span class="pot"></span></div><div class="ops">${q.pots.map((o,i)=>`<button class="op" data-o="${i}"><span class="sw" style="background:${o[1]}"></span><span>${o[0]}</span></button>`).join('')}</div>`;
  if(k==='diff')h+=`<div class="df"><figure><figcaption>عکس اول</figcaption><div class="ph">${museum([])}</div></figure><figure><figcaption>عکس دوم، روی تغییرها بزن</figcaption><div class="ph">${museum(q.ch)}<div class="dg">${Array.from({length:12},(_,i)=>`<button data-o="${i}" aria-label="ردیف ${fa((i/4|0)+1)}، خانهٔ ${fa(i%4+1)} از چپ"></button>`).join('')}</div></div></figure></div><p class="cnt"></p>`;
  if(k==='cells')h+=`<div class="grid board plain" style="--c:${q.S}">${Array.from({length:q.S*q.S},(_,i)=>`<button class="cell ${((i/q.S|0)+i%q.S)%2?'dk':''}" data-o="${i}" ${i===q.start?'disabled':''} aria-label="ردیف ${fa((i/q.S|0)+1)}، ستون ${fa(i%q.S+1)} از راست">${i===q.start?q.pc:''}</button>`).join('')}</div>${print?'':'<div class="tools"><button class="btn" data-chk>همین خانه‌ها</button><button class="mini" data-r>پاک کردن</button></div>'}`;
  if(k==='dots')h+=`<div class="sky"><svg viewBox="0 0 330 180" aria-hidden="true"><polyline points="" fill="none"/></svg>${q.pt.map((p,i)=>`<button data-o="${i}" style="left:${p[0]/3.3}%;top:${p[1]/1.8}%" aria-label="ستارهٔ ${fa(i+1)}"><b></b><small>${fa(i+1)}</small></button>`).join('')}</div>`;
  return`<div class="qz k-${k}">${h}<p class="say" aria-live="polite"></p></div>`}
function wireQ(el,q,mem,won,solved){
  const say=sayer(el),k=q.kind,B=$$('[data-o]',el);let w=mem.get()||[];
  const fin=(silent)=>{el.classList.add('done');$$('button',el).forEach(b=>{if(!b.hasAttribute('data-play'))b.disabled=true});say.good('درست است!');if(!silent){SFX.yes();won()}};
  const no=t=>say.bad(t||pick(Math.random,['این نیست. یک بار دیگر فکر کن.','نزدیک شدی، ولی نه! راهنما هم هست.','نه هنوز. گزینهٔ دیگری را امتحان کن.']));
  if(k==='choice'||k==='pin'||k==='rhythm'){
    const mark=()=>B.forEach(b=>{const i=+b.dataset.o;if(w.includes(i)){b.classList.add('x');b.disabled=true}});
    const right=()=>B.filter(b=>+b.dataset.o===q.a).forEach(b=>b.classList.add('v'));mark();if(solved){right();fin(true)}
    if(k==='rhythm'){let on=false;$('[data-play]',el).onclick=()=>{if(on)return;on=true;const L=$$('.lamp b',el),gap=340;[...q.pt].forEach((c,i)=>setTimeout(()=>{L.forEach(x=>x.className='');L[i].className=c==='1'?'hit':'gap';if(c==='1')SFX.beat();if(i===q.pt.length-1)setTimeout(()=>{L.forEach(x=>x.className='');on=false},gap)},i*gap))}}
    el.onclick=async e=>{const b=e.target.closest('[data-o]');if(!b||b.disabled)return;const i=+b.dataset.o;say.clear();if(document.body.dataset.t==='sports'&&k==='choice')await shoot(el,b);
      if(i===q.a){right();fin()}else{w=[...new Set([...w,i])];mem.set(w);mark();no()}};return}
  if(k==='order'||k==='flag'||k==='dots'){
    const L=k==='order'?$$('.line li',el):k==='flag'?$$('.flagb span',el):[],line=$('polyline',el);if(solved)w=q.ok.slice();
    const draw=()=>{B.forEach(b=>{const i=+b.dataset.o,on=w.includes(i);b.classList.toggle('v',on);b.disabled=on});L.forEach((l,j)=>{const t=w[j]===undefined?'':q.opts[w[j]];if(k==='flag'){l.style.background=t?SW[t]:'';l.textContent=t;l.className=t==='سفید'||t==='طلایی'?'lt':''}else{$('span',l).textContent=t;l.classList.toggle('on',!!t)}});if(line)line.setAttribute('points',w.map(i=>q.pt[i].join()).join(' '))};draw();if(solved)fin(true);
    el.onclick=e=>{const b=e.target.closest('[data-o]');if(!b||b.disabled)return;const i=+b.dataset.o;
      if(i===q.ok[w.length]){say.clear();SFX.pick();w=[...w,i];mem.set(w);draw();if(w.length===q.ok.length)fin()}else no(k==='dots'?`دنبال ستارهٔ ${fa(w.length+1)} بگرد.`:`${esc(q.opts[i])} در جای ${fa(w.length+1)} نیست.`)};return}
  if(k==='pad'){const S=$$('.slots b',el),n=q.ans.length;let busyP=false;if(solved)w=q.ok.slice();if(w.length>=n&&!solved)w=[];
    const draw=()=>S.forEach((s,i)=>{s.textContent=w[i]===undefined?'':q.keys[w[i]];s.className=i===w.length?'now':w[i]===undefined?'':'on'});draw();if(solved)fin(true);
    let turn=0;const sp=$('.wheel .in',el);
    el.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled||busyP)return;
      if('w'in b.dataset){SFX.tap();turn+=+b.dataset.w;sp.style.transform=`rotate(${turn*30}deg)`;$$('text',sp).forEach(t=>{t.style.transform=`rotate(${-turn*30}deg)`});return}
      if('flip'in b.dataset){SFX.hop();const on=$('.calc',el).classList.toggle('up');b.setAttribute('aria-pressed',on);b.textContent=on?'برگردان':'وارونه کن';return}
      if('back'in b.dataset){SFX.tap();w=w.slice(0,-1);mem.set(w);say.clear();return draw()}
      if(!('o'in b.dataset))return;say.clear();SFX.pick();w=[...w,+b.dataset.o];mem.set(w);draw();
      if(w.length===n){if(w.every((x,i)=>q.keys[x]===q.ans[i]))return fin();no('گاوصندوق باز نشد. دوباره رمز را بررسی کن.');busyP=true;w=[];mem.set(w);setTimeout(()=>{busyP=false;draw()},800)}};return}
  if(k==='multi'||k==='cells'){if(solved)w=q.ok.slice();const draw=()=>B.forEach(b=>{const on=w.includes(+b.dataset.o);b.classList.toggle('v',on);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});draw();if(solved)fin(true);
    el.onclick=e=>{const b=e.target.closest('[data-o]');if(b&&!b.disabled){say.clear();SFX.tap();const i=+b.dataset.o;w=w.includes(i)?w.filter(x=>x!==i):[...w,i];mem.set(w);draw()}
      if(e.target.closest('[data-r]')){w=[];mem.set(w);say.clear();draw()}
      if(e.target.closest('[data-chk]')){const bad=w.filter(i=>!q.ok.includes(i)).length;if(!bad&&w.length===q.ok.length)return fin();no(bad?`${fa(bad)} انتخاب درست نیست.`:`تا اینجا درست است، ولی ${fa(q.ok.length-w.length)} تای دیگر مانده.`)}};return}
  if(k==='diff'){const found=()=>q.gr.filter(g=>g.some(i=>w.includes(i))).length;if(solved)w=q.ok.slice();const draw=()=>{B.forEach(b=>{b.classList.toggle('v',w.includes(+b.dataset.o))});$('.cnt',el).textContent=`${fa(found())} از ${fa(q.n)} تغییر پیدا شد`};draw();if(solved)fin(true);
    el.onclick=e=>{const b=e.target.closest('[data-o]');if(!b||b.disabled)return;const i=+b.dataset.o,gr=q.gr.find(x=>x.includes(i));if(!gr)return no('اینجا چیزی عوض نشده است.');if(gr.some(x=>w.includes(x)))return;say.clear();SFX.pick();w=[...w,i];mem.set(w);draw();if(found()===q.n)fin()};return}
  if(k==='mix'){if(solved)w=q.ok.slice();const pots=$$('.pot',el),draw=()=>{pots.forEach((p,j)=>{const o=q.pots[w[j]];p.style.background=o?o[1]:'';p.textContent=o?o[0]:''});B.forEach(b=>b.classList.toggle('v',w.includes(+b.dataset.o)))};draw();if(solved)fin(true);
    el.onclick=e=>{const b=e.target.closest('[data-o]');if(!b||b.disabled)return;const i=+b.dataset.o;say.clear();SFX.hop();w=w.includes(i)?w.filter(x=>x!==i):[...w,i].slice(-2);mem.set(w);draw();if(w.length===2){if(q.ok.every(x=>w.includes(x)))return fin();no('این دو رنگ، چیز دیگری می‌سازند.');w=[];mem.set(w);setTimeout(draw,700)}};return}
  if(k==='match'){ /* w: جفت‌های درست به شکل [چپ، راست، …] */
    const LB=$$('[data-l]',el);let cur=null;if(solved)w=q.ok.flatMap((r,l)=>[l,r]);
    const draw=()=>{const R={},T={};for(let i=0;i<w.length;i+=2){R[w[i]]=i/2+1;T[w[i+1]]=i/2+1}LB.forEach((b,i)=>{b.classList.toggle('v',!!R[i]);b.disabled=!!R[i];b.classList.toggle('cur',cur===i);$('.lk',b).textContent=R[i]?['●','▲','■','◆','★'][R[i]-1]:''});B.forEach((b,i)=>{b.classList.toggle('v',!!T[i]);b.disabled=!!T[i];$('.lk',b).textContent=T[i]?['●','▲','■','◆','★'][T[i]-1]:''})};draw();if(solved)fin(true);
    el.onclick=e=>{const l=e.target.closest('[data-l]'),r=e.target.closest('[data-o]');if(l&&!l.disabled){SFX.tap();cur=+l.dataset.l;say.clear();return draw()}
      if(r&&!r.disabled){if(cur===null)return no('اول یکی از سمت راست را انتخاب کن.');if(q.ok[cur]===+r.dataset.o){SFX.pick();w=[...w,cur,+r.dataset.o];mem.set(w);cur=null;say.clear();draw();if(w.length===q.L.length*2)fin()}else no('این دو به هم نمی‌خورند.')}
      if(e.target.closest('[data-r]')){w=[];cur=null;mem.set(w);say.clear();draw()}}}
}
/* تم ورزشی: توپ به طرف گزینه شوت می‌شود */
async function shoot(el,b){if(calm())return;const a=el.getBoundingClientRect(),r=b.getBoundingClientRect(),x=document.createElement('span');x.className='ball';x.innerHTML='<svg viewBox="-20 -20 40 40"><circle r="18" fill="#fff" stroke="#111" stroke-width="2.500"/><path d="M0-8L8-2L5 7H-5L-8-2ZM0-18V-8M17-5L8-2M10 14L5 7M-10 14L-5 7M-17-5L-8-2" stroke="#111" stroke-width="2" fill="#111"/></svg>';el.append(x);
  const X=a.width/2-20,Y=a.height-34,tx=r.left-a.left+r.width/2-20,ty=r.top-a.top+r.height/2-20;SFX.hop();try{await x.animate([{transform:`translate(${X}px,${Y}px) scale(1.5)`},{transform:`translate(${(X+tx)/2}px,${ty-40}px) scale(1.1) rotate(300deg)`},{transform:`translate(${tx}px,${ty}px) scale(.8) rotate(620deg)`}],{duration:420,easing:'ease-out'}).finished}catch(e){}x.remove()}

/* ===== کارت هر تم: ساختار و سربرگ خودش را دارد ===== */
const HEADS={
 classic:(t,k,n)=>`<div class="hd">${mascot(t)}<div><h1>کارت ${fa(k+1)} از ${fa(n)}</h1><small>${THEMES[t].guide} می‌گوید:</small></div></div>`,
 sports:(t,k,n,s)=>`<div class="hd board1"><b>کارآگاه</b><span class="led">${fa(k)}</span><i>:</i><span class="led">${fa(n-k)}</span><b>معما</b><h1>نیمهٔ ${fa(k+1)}، ${s==='q'?'سؤال گزارشگر':'راه رختکن'}</h1></div>`,
 art:(t,k,n,s)=>`<div class="hd plate"><h1>اثر شمارهٔ ${fa(k+1)}</h1><small>${s==='q'?'پرسش نگهبان نگارخانه':'رمز پشت تابلو'}، ${fa(k+1)} از ${fa(n)}</small></div>`,
 crime:(t,k,n,s)=>`<div class="hd tab"><h1>سرنخ ${fa(k+1)}</h1><small>پروندهٔ شمارهٔ ${fa(n)}${fa(k+1)}</small><em class="stmp">${s==='q'?'محرمانه':'محل مدرک'}</em></div>`,
 wildlife:(t,k,n,s)=>`<div class="hd field"><small>دفترچهٔ محیط‌بان، برگ ${fa(k+1)} از ${fa(n)}</small><h1>${s==='q'?'چه دیدم؟':'رد را دنبال کن'}</h1></div>`,
 geo:(t,k,n,s)=>`<div class="hd pass"><small>گذرنامهٔ کارآگاه</small><h1>${s==='q'?'مهر ورود':'نشانی پستی'}، ایستگاه ${fa(k+1)}</h1><span class="stops">${Array.from({length:n},(_,i)=>`<i class="${i<k?'p':i===k?'c':''}"></i>`).join('')}</span></div>`,
 space:(t,k,n,s)=>`<div class="hd cons"><span class="lamps">${Array.from({length:n},(_,i)=>`<i class="${i<k?'p':i===k?'c':''}"></i>`).join('')}</span><h1>سامانهٔ ${fa(k+1)}</h1><small>${s==='q'?'پرسش رایانه':'مختصات فرود'}</small></div>`,
 sea:(t,k,n,s)=>`<div class="hd gauge"><h1>${s==='q'?'پشت دریچه':'صندوق ناخدا'}</h1><small>عمق ${fa((k+1)*200)} متر</small><span class="tube"><i style="--d:${(k+1)/n}"></i></span></div>`,
 myth:(t,k,n,s)=>`<div class="hd sarlowh"><h1>مجلس ${['یکم','دوم','سوم','چهارم','پنجم','ششم'][k]}</h1><small>${s==='q'?'پرسش نقال':'طلسم جایگاه'}</small></div>`,
 time:(t,k,n,s)=>`<div class="hd tick"><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="27"/><path d="M30 30V11M30 30L${(30+15*Math.cos(k/n*6.28-1.57)).toFixed(1)} ${(30+15*Math.sin(k/n*6.28-1.57)).toFixed(1)}"/></svg><h1>${s==='q'?'بلیت زمان':'قفل ساعت'}</h1><small>توقف ${fa(k+1)} از ${fa(n)}</small></div>`,
 food:(t,k,n,s)=>`<div class="hd order"><small>میز ${fa(k+1)} از ${fa(n)}</small><h1>${s==='q'?'سفارش سرآشپز':'دستور مخفی'}</h1></div>`};
const card=(t,k,n,s,body,x='')=>{const id=t<3?'classic':THEMES[t].id;return`<article class="tc c-${id} ${x}"><header>${HEADS[id](t,k,n,s)}</header><div class="tb">${body}</div></article>`};

/* ===== طراح ===== */
const STEPS=['کارآگاه','سن','تم','مکان','معماها','گنج','نقشه','مخفی کردن','ارسال'];
const TITLES=['کارآگاه این ماجرا چه شکلی است؟','قدش تا کجای دیوار می‌رسد؟','ماجرا در کدام دنیاست؟','تکه‌ها را کجا پنهان می‌کنی؟','کارت‌های معما را ببین','گنج چیست و کجاست؟','نقشه را چاپ کن','حالا تکه‌ها را مخفی کن','مأموریت آماده است!'];
const PRIV=/\d{6,}|@|https?:|www\./i;
const privBad=s=>PRIV.test(enDigits(s).replace(/(\d)[\s-]+(?=\d)/g,'$1'));
const cuOK=q=>!q.cu||wordOf(q.cu.n).length>=2&&q.cu.a.trim().length>3&&q.cu.b.trim().length>3&&!nameHidden(q.cu.n,q.cu.a)&&!nameHidden(q.cu.n,q.cu.b)&&!privBad([q.cu.n,q.cu.a,q.cu.b].join(' '));
const can=i=>[0,D.char!==null,D.age!==null,D.theme!==null,D.venue!==null&&D.items.length>=3&&D.items.every(cuOK)&&(D.venue!==5||D.vn.trim().length>1&&!privBad(D.vn)),true,!!(D.tre.trim()&&D.msg.trim())&&!privBad(D.tre+' '+D.msg),true,true,true][i];
const reach=()=>{let k=1;while(k<9&&can(k))k++;return k};
const v1ok=()=>D.v===1&&D.theme<3&&D.venue===0&&D.items.every(q=>!q.cu&&q.p<8);
const mission=()=>({v:v1ok()?1:2,char:D.char,age:D.age,venue:D.venue,theme:D.theme,topics:D.mask,id:D.id,items:D.items.map(q=>({p:q.p,t:q.t,s:q.s,c:q.c,q:q.q,...(q.cu?{cu:{n:q.cu.n.trim(),a:dot(q.cu.a),b:dot(q.cu.b)}}:{})})),vn:D.venue===5?D.vn.trim():'',tre:D.tre.trim(),msg:D.msg.trim()});
const dot=s=>{s=s.trim();return/[.!؟?]$/.test(s)?s:s+'.'};
const venueName=m=>m.venue===5?(m.vn||'جای مخصوص خودتان'):VENUES[m.venue][0];
const topicList=(t,mask)=>t<3?null:topicsOf(t,mask);
const mapOf=(m,o={})=>themeMap(m.theme,m.items.length,{topics:topicList(m.theme,m.topics),...o});
function link(c){const own=/^https?:$/.test(location.protocol)&&!framed;return(own?location.href.split('#')[0]:ONLINE)+'#m-'+c}
function codeFor(key){if(D.codes[key])return D.codes[key];const used=new Set(Object.values(D.codes));let c;do c=1000+Math.floor(Math.random()*9000);while(used.has(c));return D.codes[key]=c}
const treIdeas=['زیر تخت','پشت پرده','داخل سبد اسباب‌بازی','کنار گلدان'],msgIdeas=['آفرین کارآگاه! جایزه‌ات منتظر توست.','تو بهترین کارآگاه دنیایی! امشب فیلم را تو انتخاب کن.','معما حل شد! بیا با هم جشن بگیریم.'];
const keyOf=q=>q.cu?'cu:'+q.u:D.venue+':'+q.p;
/* نوع معما و سؤال تم برای کارت‌هایی که هنوز ندارند */
function defaults(){const t=[0,3,2,1,4,0],e=[0,2,3,1,4,0];D.items.forEach((q,i)=>{const T=typesFor(spotOf(q).w||'xx');if(q.t<0)q.t=D.age===0?e[i]:t[i];if(!T.includes(q.t))q.t=T[i%T.length]});
  if(D.theme>2){const used=[];D.items.forEach(q=>{const ok=q.q&&(D.ready||!oldQ(D.theme,q.q))&&q.th===D.theme&&q.ag===D.age&&makeQ(D.theme,D.age,q.q)&&topicsOf(D.theme,D.mask).includes(q.q[0])&&!used.some(u=>u.join()===q.q.join());if(!ok){q.q=newQ(D.theme,D.age,D.mask,used);q.th=D.theme;q.ag=D.age}used.push(q.q)})}else D.items.forEach(q=>q.q=[0,0])}
const warnPrint=()=>D.printed&&D.printed!==sigOf(D)?`<p class="alert">بعد از چاپ، تعداد یا ترتیب مخفیگاه‌ها را عوض کرده‌ای. نقشه را دوباره چاپ کن تا کدها جور باشند.</p>`:'';
const themeTile=(i,small)=>{const T=THEMES[i];return`<button class="tt f-${T.id} ${D.theme===i?'on':''} ${small?'sm':''}" data-theme="${i}" aria-pressed="${D.theme===i}"><span class="tm">${themeMap(i,3,{label:'نقشهٔ '+T.name})}</span><b>${T.name}</b><small>${T.sub}</small></button>`};
const stepBody=[0,
 ()=>`<div class="polas">${CHARS.map((c,i)=>`<button class="pola ${D.char===i?'on':''}" data-char="${i}" style="--r:${[-3,2,-1.5][i]}deg"><span>${hero(i)}</span><b>${c}</b></button>`).join('')}</div>`,
 ()=>`<div class="ruler">${AGES.map((c,i)=>`<button class="hgt ${D.age===i?'on':''}" data-age="${i}"><span class="ageh" style="--s:${[.55,.7,.85,1][i]}">${hero(D.char??2)}</span><b>${c}</b><small>${['ساده و تصویری','کمی فکر لازم است','رمزهای چندمرحله‌ای','چالش جدی'][i]}</small></button>`).join('')}</div>`,
 ()=>{const t=D.theme;return`<div class="tts">${[3,4,5,6,7,8,9,10,11,12].map(i=>themeTile(i)).join('')}</div><details class="peek" ${t!==null&&t<3?'open':''}><summary>سه ماجرای کلاسیک، بدون سؤال</summary><div class="tts cl">${[0,1,2].map(i=>themeTile(i,1)).join('')}</div></details>${t>2?`<div class="slip topics" id="tps"><h2>${THEMES[t].name}: چه موضوع‌هایی؟</h2><p>۱ تا ۳ تا انتخاب کن، یا بگذار ترکیبی باشد.</p><div class="tpl"><button class="tp ${D.mask?'':'on'}" data-tp="-1" aria-pressed="${!D.mask}"><svg viewBox="-60 -100 120 106" aria-hidden="true">${g(-24,-4,.5,ICON[THEMES[t].id][0])+g(26,-4,.5,ICON[THEMES[t].id][1])+g(0,-48,.5,ICON[THEMES[t].id][2])}</svg><span>ترکیبی</span></button>${bankOf(t).topics.map((x,i)=>`<button class="tp ${D.mask>>i&1?'on':''}" data-tp="${i}" aria-pressed="${!!(D.mask>>i&1)}"><svg viewBox="-62 -108 124 116" aria-hidden="true">${ICON[THEMES[t].id][i]}</svg><span>${x[0]}</span></button>`).join('')}</div></div>`:''}`},
 ()=>{const v=D.venue;return`<div class="vens">${VENUES.map((x,i)=>`<button class="ven ${v===i?'on':''}" data-ven="${i}" aria-pressed="${v===i}">${venueSVG(i)}<b>${x[0]}</b></button>`).join('')}</div>${v===null?'':`${warnPrint()}${v===5?`<div class="slip"><label for="vn">این مکان چه اسمی دارد؟</label><input id="vn" maxlength="30" value="${esc(D.vn)}" placeholder="مثلاً خانهٔ مادربزرگ"><p class="note">فقط یک اسم کلی بنویس، نه آدرس یا اسم واقعی کسی.</p></div>`:`<div class="place">${venueBG(v)}<div class="spots">${[...VENUES[v][1]].sort((a,b)=>HANG.has(b)-HANG.has(a)).map(i=>{const k=D.items.findIndex(q=>!q.cu&&q.p===i);return`<button class="sp ${k>=0?'on':''} ${HANG.has(i)?'hang':''}" data-spot="${i}" aria-pressed="${k>=0}">${spotSVG(i)}<b>${SPOTS[i][0]}</b>${k>=0?`<i>${fa(k+1)}</i>`:''}</button>`}).join('')}</div></div>`}
  <div class="cus">${D.items.map((q,i)=>q.cu?`<div class="slip cu" data-cu="${i}"><div class="cuh"><b>جای دلخواه، تکهٔ ${fa(i+1)}</b><button class="mini" data-del="${i}">برداشتن</button></div><label>اسم جا<input data-f="n" maxlength="24" value="${esc(q.cu.n)}" placeholder="مثلاً آکواریوم"></label><label>سرنخ اول<input data-f="a" maxlength="70" value="${esc(q.cu.a)}" placeholder="مثلاً ماهی‌ها آنجا زندگی می‌کنند"></label><label>سرنخ دوم<input data-f="b" maxlength="70" value="${esc(q.cu.b)}" placeholder="مثلاً شیشه‌ای است و نور دارد"></label><p class="note cue"></p></div>`:'').join('')}${D.items.length<6?`<button class="btn alt" data-addcu>یک جای دلخواه اضافه کن</button>`:''}</div>`}`},
 ()=>{sel=Math.max(0,Math.min(sel,D.items.length-1));const q=D.items[sel],s=spotOf(q),T=typesFor(s.w);if(D.theme<3)part='p';return`${warnPrint()}<p class="lead">${fa(D.items.length)} کارت آماده است: ${D.items.map(x=>esc(spotOf(x).name)).join('، ')}.</p><details class="peek" data-peek ${peek?'open':''}><summary>می‌خواهم معماها را ببینم یا عوض کنم</summary><div class="tabs">${D.items.map((x,i)=>`<button class="tb1 ${i===sel?'on':''}" data-sel="${i}">${spotSVG(x.cu?255:x.p)}<b>${esc(spotOf(x).name)}</b><i>${fa(i+1)}</i></button>`).join('')}</div>${D.theme>2?`<div class="seg" role="group"><button data-part="q" class="${part==='q'?'on':''}">۱. سؤال ${THEMES[D.theme].name}</button><button data-part="p" class="${part==='p'?'on':''}">۲. معمای مخفیگاه</button></div>`:''}${part==='p'?`<div class="types">${TYPES.map((t,i)=>`<button class="ty ${q.t===i?'on':''}" data-type="${i}" aria-pressed="${q.t===i}" ${T.includes(i)?'':'disabled'}>${typeSVG(i)}<b>${t}</b></button>`).join('')}</div>${T.length<5?'<p class="note lt">جدول و حرکت اسب فقط برای اسم‌های ۳ تا ۱۰ حرفی ساخته می‌شود.</p>':''}`:''}<div class="prev"><div class="prevh"><span>${part==='p'?`جواب: <b>${esc(s.name)}</b>`:`<b>${bankOf(D.theme).topics[q.q[0]][0]}</b>، پیش‌نمایش`}</span><button class="mini" data-roll>${part==='p'?'یک معمای دیگر':'یک سؤال دیگر'}</button></div>${card(D.theme,sel,D.items.length,part,'<div id="pz"></div>')}</div></details>`},
 ()=>`<div class="slip letter"><label for="tre">جای گنج</label><input id="tre" maxlength="60" autocomplete="off" value="${esc(D.tre)}" placeholder="مثلاً زیر تخت"><div class="chips">${treIdeas.map(t=>`<button class="chip" data-fill="tre">${t}</button>`).join('')}</div><label for="msg">پیام سورپرایز</label><textarea id="msg" rows="4" maxlength="300" class="lined" placeholder="وقتی نقشه کامل شد، کارآگاه این پیام را می‌بیند.">${esc(D.msg)}</textarea><div class="chips">${msgIdeas.map(t=>`<button class="chip" data-fill="msg">${t}</button>`).join('')}</div><p class="note" id="priv"></p></div>`,
 ()=>`${warnPrint()}<div class="sheetv">${mapOf(mission(),{codes:D.items.map(q=>q.c),label:'نقشهٔ چاپی با کد هر تکه'})}</div><label class="check"><input type="checkbox" id="cards" ${D.cards?'checked':''}><span>کارت‌های معما را هم چاپ کن (اختیاری)</span></label><div class="row">${framed?'<button class="btn" data-dl="html">فایل چاپ برای کامپیوتر</button><button class="btn alt" data-dl="png">عکس نقشه برای موبایل</button>':'<button class="btn" data-print>چاپ نقشه</button>'}</div><details class="slip"><summary>چاپگر ندارم</summary><p>یک نقشهٔ ساده روی کاغذ بکش، آن را ${fa(D.items.length)} تکه کن و روی هر تکه کد خودش را بنویس:</p><ul class="codes">${D.items.map((q,i)=>`<li>تکهٔ ${fa(i+1)}: <b>${fa(q.c)}</b></li>`).join('')}</ul></details>`,
 ()=>`${warnPrint()}<div class="hides">${D.items.map((q,i)=>`<button class="hide ${D.hid.includes(i)?'on':''}" data-hid="${i}" aria-pressed="${D.hid.includes(i)}"><span class="th">${thumbOf(D.theme,D.items.length,i,topicList(D.theme,D.mask))}</span><span class="tx"><b>تکهٔ ${fa(i+1)}</b> با کد ${fa(q.c)}<br>برود کنار یا داخل <b>${esc(spotOf(q).name)}</b></span>${spotSVG(q.cu?255:q.p)}<i>${D.hid.includes(i)?icon.ok:''}</i></button>`).join('')}<div class="hide gold"><span class="th"><svg viewBox="-70 -100 140 110">${chest(0,0,1)}</svg></span><span class="tx"><b>گنج</b> را اینجا بگذار:<br><b>${esc(D.tre)}</b></span></div></div><p class="alert soft">${VENUES[D.venue][2]}</p>`,
 ()=>{const c=encodeAny(mission());return`<div class="slip send"><div class="sendart">${hero(D.char)}</div><div><label for="lnk">لینک مأموریت</label><textarea id="lnk" rows="3" readonly dir="ltr">${link(c)}</textarea><div class="row"><button class="btn" data-copy="lnk">کپی لینک</button>${navigator.share&&!framed?'<button class="btn alt" data-share>فرستادن</button>':''}</div><details><summary>لینک باز نشد؟</summary><label for="cod">کد مأموریت</label><textarea id="cod" rows="3" readonly dir="ltr">${c}</textarea><div class="row"><button class="btn alt" data-copy="cod">کپی کد</button></div><p class="note">این کد را بفرست. کارآگاه «لینک دارم» را می‌زند و کد را آنجا می‌چسباند. همهٔ مأموریت داخل همین کد است.</p></details></div></div><div class="row"><button class="btn alt" data-here>بازی روی همین دستگاه</button></div>`}
];
function designer(){const s=D.step,max=reach();
  return`${PATH.step(s,9)}<nav class="trail" aria-label="مرحله‌ها">${STEPS.map((t,i)=>`<button data-step="${i+1}" class="${i+1===s?'now':i+1<s?'past':''}" ${i+1>max?'disabled':''} aria-label="مرحلهٔ ${fa(i+1)}: ${t}" ${i+1===s?'aria-current="step"':''}><span>${fa(i+1)}</span><small>${t}</small></button>`).join('')}</nav><h1 class="ttl">${TITLES[s-1]}</h1>${PATH.coach(HERED[s][1])}<section class="stage s${s}">${stepBody[s]()}</section><div class="foot">${s>1?'<button class="btn alt" data-back>برگشت</button>':''}${s<9?s<4&&!can(s)?'':`<button class="btn" data-next ${can(s)?'':'disabled'}>${nextT(s)}</button>`:'<button class="btn" data-fin>تمام شد، برگشت به مسیر</button>'}</div>`}
let peek=false;
const nextT=s=>s===4&&D.venue!==null&&D.items.length<3?`${fa(3-D.items.length)} جای دیگر انتخاب کن`:s===5?'خوب است، ادامه':s===7?'نقشه آماده است':s===8?'همه را پنهان کردم':'ادامه';
function redraw(){const y=scrollY,x=$('.tabs')?.scrollLeft;dress();$('#app').innerHTML=designer();after.design();scrollTo(0,y);if(x)$('.tabs').scrollLeft=x}
function toStep(n){const f=()=>{if(n>4)defaults();D.step=n;D.t=Date.now();save();go('design')};n>=9&&S.pin===null?needPin(f):f()}
const touch=()=>{D.ready=false;save()};

/* ===== چاپ و فایل ===== */
function printHTML(){const m=mission();let h=`<section class="sheet">${mapOf(m,{codes:m.items.map(q=>q.c)})}<p>از روی خط‌چین ببر. کد هر تکه باید روی همان تکه بماند.</p></section>`;
  if(D.cards)m.items.forEach((q,i)=>{const Q=m.theme>2?makeQ(m.theme,m.age,q.q):null,ok=Q&&['choice','match','order','multi','pin','pad'].includes(Q.kind)&&!Q.wh;h+=`<section class="sheet two"><h2>کارت ${fa(i+1)}</h2>${ok?`<article class="pcard">${qHTML(Q,{print:true})}</article>`:''}<article class="pcard">${puzzleHTML(cardOf(m,i),{print:true})}</article></section>`});return h}
async function dl(kind){let d=null;try{d=await Promise.race([claude.use('downloads'),new Promise(r=>setTimeout(r,8000))])}catch(e){}
  if(!d)return toast('اینجا گرفتن فایل ممکن نیست. از بخش «چاپگر ندارم» استفاده کن.');
  try{if(kind==='html'){const doc=`<!DOCTYPE html><html lang="fa" dir="rtl"><meta charset="utf-8"><title>نقشهٔ گنج</title><style>${$('#css').textContent}body{background:#fff;overflow:auto}#print{display:block}</style><body data-t="${document.body.dataset.t}"><div id="print">${printHTML()}</div><script>onload=()=>document.fonts.ready.then(()=>print())<\/script></body></html>`;await d.save({filename:'naghshe-ganj.html',data:doc})}
    else await d.save({filename:'naghshe-ganj.png',data:await mapPNG()});D.printed=sigOf(D);save();toast('فایل آماده شد. بازش کن و چاپ بگیر.')
  }catch(e){toast('فایل ذخیره نشد. دوباره امتحان کن یا از «چاپگر ندارم» کمک بگیر.')}}
async function mapPNG(){const m=mission(),face=($('#css').textContent.match(/@font-face\{[^}]*\}/g)||[]).filter(f=>f.includes('font-family:Vazir')).join('');
  const s=mapOf(m,{codes:m.items.map(q=>q.c)}).replace('<svg ','<svg width="2400" height="1600" direction="rtl" ').replace('<defs>',`<style>${face}</style><defs>`);
  const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);await im.decode();await new Promise(r=>setTimeout(r,300));
  const c=document.createElement('canvas');c.width=2400;c.height=1600;c.getContext('2d').drawImage(im,0,0,2400,1600);return new Promise(r=>c.toBlob(r,'image/png'))}

/* ===== کارآگاه ===== */
function setMission(code){const m=decodeAny(code);if(!m)return false;const id=encodeAny(m);S.missions[id]??=newP();S.cur=id;CODE=id;M=m;P=S.missions[id];P.t=Date.now();P.w??={};P.h??={};P.s??={};P.step=Math.max(0,Math.min(P.step|0,m.items.length));if(P.step===m.items.length)P.done=true;if(!P.done)P.step=Math.min(P.step,m.items.length-1);save();return true}
function openMission(code){if(!setMission(code))return false;D=null;go(P.done?'win':P.begun?'play':'story');return true}
const stageOf=()=>M.theme>2&&!P.s[P.step+'q']?'q':'p';
const memOf=(o,k)=>({get:()=>o.w[k],set:v=>{o.w[k]=v;save()}});
const hintBox=()=>`<div class="hints"><ol id="hl"></ol><button class="btn alt" data-hint></button></div>`;
function drawHints(list,o,key){const u=o.h[key]||0,b=$('[data-hint]');if(!b)return;$('#hl').innerHTML=list.slice(0,u).map(h=>`<li>${esc(h)}</li>`).join('');b.hidden=u>=3;b.textContent=['یک راهنمایی می‌خواهم','راهنمایی دوم','راهنمایی آخر'][u]||'';b.onclick=()=>{SFX.tap();o.h[key]=u+1;save();drawHints(list,o,key)}}
const missionName=m=>`${THEMES[m.theme].name}، ${venueName(m)}`;
const pct=(m,p)=>{const n=m.items.length*(m.theme>2?2:1);if(p.done)return 100;let d=p.step*(m.theme>2?2:1);if(m.theme>2&&p.s&&p.s[p.step+'q'])d++;return Math.round(d/n*100)};
/* مأموریت و پیش‌نویس‌هایی که در پرونده‌ها دیده می‌شوند */
const caseList=()=>Object.entries(S.missions).map(([c,p])=>[c,p,decodeAny(c)]).filter(x=>x[2]).sort((a,b)=>(b[1].t||0)-(a[1].t||0));
const V={
 home:()=>{const m=S.cur&&S.missions[S.cur],on=m&&m.begun&&!m.done&&decodeAny(S.cur);return PATH.home('پروندهٔ سری',`<a class="agel" href="https://xgameroboto-lgtm.github.io/karagah/"${framed?' target="_blank" rel="noopener"':''}>مناسب ۱۱ سال به بالا <u>سن دیگری داری؟</u></a>`,!!on)},
 lesson:()=>PATH.lesson(),
 more:()=>PATH.more([['data-go="daily"','معمای امروز',DESK.cal()],['data-go="practice"','تمرین تک‌نفره',DESK.train()],['data-go="surprise"','غافلگیرم کن',DESK.spin()],['data-go="album"','آلبوم نشان‌ها',DESK.album()],['data-go="note"','دفترچه',DESK.note()],['data-go="settings"','تنظیمات',DESK.key()],['data-full','راهنمای کامل',PATH.book()]]),
 enter:()=>`<h1 class="ttl">پاکت مأموریت را باز کن</h1><div class="slip enter"><div class="envb">${DESK.env()}</div><div><label for="mcode">لینک یا کد مأموریت را اینجا بچسبان</label><textarea id="mcode" rows="4" dir="ltr" autocapitalize="off" autocomplete="off" spellcheck="false"></textarea><p class="say" id="cerr" aria-live="polite"></p><div class="row"><button class="btn" data-open>باز کردن مأموریت</button></div></div></div>`,
 cases:()=>{const L=caseList();return`<h1 class="ttl">پرونده‌های من</h1><h2 class="sub">مأموریت‌هایی که حل می‌کنم</h2><div class="cases">${L.length?L.map(([c,p,m],i)=>`<article class="case"><div class="cm">${mapOf(m,{lit:p.done?m.items.length:p.step,label:'نقشهٔ '+missionName(m)})}</div><div class="ct"><h3>${esc(missionName(m))}</h3><p class="bar" role="img" aria-label="${fa(pct(m,p))} درصد"><i style="width:${pct(m,p)}%"></i></p><p>${p.done?'کامل شد':fa(pct(m,p))+'٪ پیش رفته'}</p><div class="row s"><button class="btn sm" data-cgo="${i}">${p.done?'دیدن':'ادامه'}</button><button class="mini" data-creset="${i}">ریست</button><button class="mini" data-cdel="${i}">حذف</button></div></div></article>`).join(''):'<p class="slip">هنوز پرونده‌ای نداری. اگر لینک مأموریت داری، «لینک دارم» را از پایین صفحه بزن.</p>'}</div><h2 class="sub">مأموریت‌هایی که ساخته‌ام</h2><div class="cases">${S.drafts.length?S.drafts.map((d,i)=>`<article class="case dr"><div class="cm lock">${icon.lock}</div><div class="ct"><h3>${d.theme!==null?THEMES[d.theme].name:'بدون تم'}${d.venue!==null?'، '+esc(d.venue===5?d.vn||'سایر':VENUES[d.venue][0]):''}</h3><p>${d.ready?'آمادهٔ فرستادن':`مرحلهٔ ${fa(d.step)} از ۹`}</p><div class="row s"><button class="btn sm" data-dgo="${i}">باز کردن</button><button class="mini" data-ddel="${i}">حذف</button></div></div></article>`).join(''):'<p class="slip">هنوز مأموریتی نساخته‌ای.</p>'}</div>`},
 album:()=>`<h1 class="ttl">آلبوم نشان‌ها</h1><div class="slip albm">${badgeList().map(b=>`<div class="bdg ${b.on?'on':''}"><span>${b.svg}</span><b>${b.name}</b><small>${b.on?b.got||'گرفتی!':b.how}</small></div>`).join('')}</div>${tgCard('album')}`,
 practice:()=>{if(!PR||PR.mode!=='practice')newPractice();return`<h1 class="ttl">تمرین تک‌نفره</h1><div class="slip pick"><div class="chips" role="group" aria-label="نوع">${TYPES.map((t,i)=>`<button class="chip ${PR.kind===i?'on':''}" data-pk="${i}">${t}</button>`).join('')}<button class="chip ${PR.kind===9?'on':''}" data-pk="9">سؤال تم‌ها</button></div>${ageChips()}${PR.kind===9?`<div class="chips">${THEMES.slice(3).map((t,i)=>`<button class="chip ${PR.th===i+3?'on':''}" data-pt="${i+3}">${t.name}</button>`).join('')}</div>`:''}</div>${soloCard()}<p class="lead">${fa(S.prac)} تمرین حل کرده‌ای.</p>`},
 daily:()=>{if(!PR||PR.mode!=='daily'||PR.day!==today()||PR.age!==S.age)newDaily();return`<h1 class="ttl">معمای امروز</h1><div class="slip pick">${ageChips()}<p class="note">این معما فقط مال امروز است و فردا عوض می‌شود. اینترنت هم لازم ندارد.</p></div>${soloCard()}`},
 surprise:()=>{if(!SU)rollSurprise();const s=SU;return`<h1 class="ttl">غافلگیرم کن!</h1><div class="slip surp"><div class="whl">${DESK.spin()}</div><div>${ageChips()}<ul class="sres"><li><b>دنیا:</b> ${THEMES[s.theme].name}${s.mask?`، ${topicsOf(s.theme,s.mask).map(i=>bankOf(s.theme).topics[i][0]).join(' و ')}`:''}</li><li><b>مکان:</b> ${VENUES[s.venue][0]}</li><li><b>مخفیگاه‌ها:</b> ${s.items.map(q=>SPOTS[q.p][0]).join('، ')}</li><li><b>معماها:</b> ${[...new Set(s.items.map(q=>TYPES[q.t]))].join('، ')}</li></ul><div class="row"><button class="btn" data-suok>همین خوب است</button><button class="btn alt" data-suroll>یک بار دیگر بچرخان</button></div><p class="note">بعد از قبول کردن هم می‌توانی همه‌چیز را عوض کنی.</p></div></div>`},
 settings:()=>`<h1 class="ttl">تنظیمات</h1><div class="slip sets"><label for="vm">موسیقی</label><input id="vm" type="range" min="0" max="1" step=".1" value="${S.vm}"><label for="vs">صداهای بازی</label><input id="vs" type="range" min="0" max="1" step=".1" value="${S.vs}"><span id="szl">اندازهٔ نوشته</span><div class="chips" role="group" aria-labelledby="szl">${['معمولی','بزرگ','خیلی بزرگ'].map((t,i)=>`<button class="chip ${S.size===i?'on':''}" data-size="${i}" aria-pressed="${S.size===i}">${t}</button>`).join('')}</div><span>حرکت‌ها</span><button class="chip ${S.calm?'on':''}" data-calm aria-pressed="${S.calm}">${S.calm?'حالت آرام روشن است':'حالت آرام خاموش است'}</button><span>حافظه</span><button class="btn warn" data-wipe>پاک کردن همه‌چیز</button></div>${NET.mail}`,
 design:()=>designer(),
 story:()=>{const T=THEMES[M.theme];return`<div class="story"><div class="mapbox">${mapOf(M,{lit:0,label:'نقشهٔ گمشده، همهٔ تکه‌ها قفل'})}</div><div class="tale"><h1>${T.name}</h1>${hero(M.char)}<div><p>${T.story}</p><p>هر معما تو را به جایی در ${esc(venueName(M))} می‌برد. آنجا یک تکهٔ کاغذی با کد ۴ رقمی پیدا می‌کنی.</p><button class="btn" data-begin>شروع مأموریت</button></div></div></div>`},
 play:()=>{const n=M.items.length,k=P.step,s=stageOf();return`${PATH.jobs(k,n,s==='q'||M.theme<3?0:1,M.theme>2?['سؤال','معما','بگرد','کد']:['معما','بگرد','کد'])}${PATH.coach(HERE[s][1])}<div class="game"><details class="mapd" ${innerWidth>820?'open':''}><summary>نقشه: ${fa(k)} تکه از ${fa(n)}</summary><div class="mapbox">${mapOf(M,{lit:k,label:`نقشه، ${fa(k)} تکه از ${fa(n)} تکه پیدا شده`})}</div></details><div class="mainc">${card(M.theme,k,n,s,`<div id="pz"></div>${s==='q'?`<div class="won" id="won" hidden></div>`:''}${hintBox()}`)}</div></div>${s==='p'?`<div class="dock"><button class="btn big" data-found>تکه را پیدا کردم</button></div>`:''}`},
 win:()=>`<div class="winw">${CELE(M.theme)}<h1 class="ttl">${THEMES[M.theme].end}</h1><div class="mapbox">${mapOf(M,{label:'نقشهٔ کامل گنج'})}</div><div class="prize"><svg class="chest" viewBox="-70 -104 140 114" aria-hidden="true">${chest(0,0,1,true)}</svg><div><h2>گنج اینجاست: ${esc(M.tre)}</h2><p class="msg">${esc(M.msg)}</p></div>${hero(M.char)}</div><button class="btn big" data-turn>حالا نوبت توست!</button><button class="mini" data-replay>بازی دوبارهٔ همین مأموریت</button>${NET.win()}${tgCard('win')}</div>`
};
const ageChips=()=>`<div class="chips" role="group" aria-label="سطح">${AGES.map((a,i)=>`<button class="chip ${S.age===i?'on':''}" data-pa="${i}" aria-pressed="${S.age===i}">${a}</button>`).join('')}</div>`;

/* ===== تمرین، معمای روز، غافلگیری، نشان‌ها ===== */
const rnd=n=>Math.floor(Math.random()*n);
const allSpots=()=>[...new Set(VENUES.flatMap(v=>v[1]))];
function newPractice(k,th){k??=PR&&PR.mode==='practice'?PR.kind:rnd(5);th??=PR&&PR.th||3+rnd(10);PR={mode:'practice',kind:k,th,age:S.age,theme:k===9?th:undefined,p:rnd(36),seed:rnd(256),q:k===9?newQ(th,S.age,0,PR&&PR.q&&PR.th===th?[PR.q]:[]):null,w:{},h:{},s:{}}}
function newDaily(){const d=today(),r=rng([...d].reduce((a,c)=>a*31+c.charCodeAt(0)|0,S.age*7)),th=3+Math.floor(r()*10);r();const L=allSpots();
  if(S.daily&&S.daily.day===d&&S.daily.age===S.age){PR=S.daily;return}
  PR=S.daily={mode:'daily',day:d,age:S.age,kind:10,theme:th,th,q:newQ(th,S.age,0,[],r),p:L[Math.floor(r()*L.length)],t:1+Math.floor(r()*4),seed:Math.floor(r()*256),w:{},h:{},s:{}};save()}
const soloStage=()=>PR.mode==='daily'?(PR.s.q?'p':'q'):PR.kind===9?'q':'p';
const soloPuzzle=()=>makePuzzle2(spotOf({p:PR.p}),PR.mode==='daily'?PR.t:PR.kind,PR.age,PR.seed,SPOTS.map(s=>s[1]));
function soloCard(){const s=soloStage(),t=PR.theme===undefined?0:PR.theme,body=`<div id="pz"></div><div class="won" id="won" hidden></div>${hintBox()}`;return`<div class="solo">${PR.theme===undefined?`<article class="tc c-plain"><div class="tb">${body}</div></article>`:card(t,s==='q'?0:1,PR.mode==='daily'?2:1,s,body)}</div>`}
function wireSolo(){const s=soloStage(),mem={get:()=>PR.w[s],set:v=>{PR.w[s]=v;save()}},done=()=>{PR.s[s]=1;if(PR.mode==='practice'){S.prac++}else if(s==='p')S.days[today()]=1;save();fin()};
  const fin=()=>{const w=$('#won');w.hidden=false;$('.hints').hidden=true;
    if(PR.mode==='practice'){w.innerHTML=`${s==='q'?`<p class="fact"><b>دانستنی:</b> ${esc(makeQ(PR.th,PR.age,PR.q).fact)}</p>`:''}<button class="btn" data-pnext>بعدی</button>`}
    else if(s==='q')w.innerHTML=`<p class="fact"><b>دانستنی:</b> ${esc(makeQ(PR.th,PR.age,PR.q).fact)}</p><button class="btn" data-dnext>معمای دوم</button>`;
    else w.innerHTML=`<p class="fact">معمای امروز کامل شد! ${fa(streak())} روز پشت سر هم.</p><button class="btn" data-go="home">برگشت به مسیر</button>`;w.scrollIntoView({block:'nearest'})};
  if(s==='q'){const q=makeQ(PR.th,PR.age,PR.q);$('#pz').innerHTML=qHTML(q);wireQ($('#pz .qz'),q,mem,done,!!PR.s.q&&PR.mode==='practice');drawHints(q.hints,PR,'q');if(PR.s.q)fin()}
  else{const p=soloPuzzle();$('#pz').innerHTML=puzzleHTML(p);if(p.type===0){const o=shuffle(rng(PR.seed),SPOTS.map((_,i)=>i).filter(i=>i!==PR.p)).slice(0,3),L=shuffle(rng(PR.seed+5),[PR.p,...o]);$('#pz').innerHTML=puzzleHTML(p)+qHTML({kind:'choice',ask:'جواب کدام است؟',opts:L.map(i=>SPOTS[i][0]),a:L.indexOf(PR.p)});wireQ($('#pz .qz'),{kind:'choice',opts:L.map(i=>SPOTS[i][0]),a:L.indexOf(PR.p)},mem,done,!!PR.s.p)}
    else wire($('#pz .pz'),p,mem,()=>{if(!PR.s.p)done()},'آفرین، حلش کردی!');drawHints(p.hints,PR,'p');if(PR.s.p)fin()}}
function streak(){let n=0;const d=new Date();for(;;){const k=`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;if(!S.days[k])return n;n++;d.setDate(d.getDate()-1)}}
function rollSurprise(){const v=rnd(5),th=3+rnd(10),L=shuffle(Math.random,VENUES[v][1]).slice(0,3+rnd(4)),B=bankOf(th).topics.length;let mask=0;if(Math.random()<.6)for(let i=0;i<1+rnd(2);i++)mask|=1<<rnd(B);const ty=shuffle(Math.random,[0,1,2,3,4,0]);SU={theme:th,venue:v,mask,items:L.map((p,i)=>({p,t:ty[i],s:rnd(256)}))}}
function badgeList(){const med=(b,c='#c79a3a')=>`<svg viewBox="-60 -60 120 120" aria-hidden="true"><path d="${gearD(0,0,56,16,6)}" fill="${c}"/><circle r="43" fill="#fbf4e2"/>${b}</svg>`;
  return[...THEMES.map((t,i)=>({name:t.name,on:!!S.badges[i],got:S.badges[i]>1?`${fa(S.badges[i])} بار`:'',how:'یک مأموریت این دنیا را کامل کن',svg:med(i<3?g(0,28,.36,[chest(0,0,1.6),castle(0,0,1.4),rocket(0,0,1.7)][i]):g(0,30,.6,ICON[t.id][0]),['#c79a3a','#a8322a','#2f6f78'][i%3])})),
  {name:'بدون راهنما',on:!!S.badges.nohint,how:'مأموریتی را بدون راهنما تمام کن',svg:med('<path d="M0-34L10-10L36-10L15 6L23 32L0 16L-23 32L-15 6L-36-10L-10-10Z" fill="#c98f2e"/>','#33475c')},{name:'هفت روز',on:Object.keys(S.days).length>=7,how:`${fa(Object.keys(S.days).length)} از ۷ معمای روز`,svg:med('<path d="M-26-26H26V28H-26Z" fill="#a8322a"/><path d="M-20-10H20V22H-20Z" fill="#fff"/><text y="17" font-size="28" font-weight="800" text-anchor="middle" font-family="Vazir">۷</text>','#33475c')},{name:'ورزش ذهن',on:S.prac>=10,how:`${fa(Math.min(10,S.prac))} از ۱۰ تمرین`,svg:med('<path d="M-30-8H-20V8H-30ZM20-8H30V8H20ZM-20-20H-8V20H-20ZM8-20H20V20H8ZM-8-5H8V5H-8Z" fill="#4f6b3c"/>','#33475c')},{name:'طراح ماجرا',on:S.drafts.some(d=>d.ready)||!!S.badges.maker,how:'یک مأموریت بساز',svg:med('<path d="M-26-18L-8-24L8-16L26-22V20L8 26L-8 18L-26 24Z" fill="#a9b77a"/><path d="M-14 10Q0-10 14 2" stroke="#a8322a" stroke-width="5" stroke-dasharray="2 8" stroke-linecap="round" fill="none"/>','#33475c')}]}

/* ===== بعد از نشستن هر صفحه ===== */
const after={
 design:()=>{const s=D.step;
   if(s===5){const q=D.items[sel],m=mission(),none={get(){},set(){}};if(part==='q'&&D.theme>2){const Q=makeQ(D.theme,D.age,q.q);$('#pz').innerHTML=qHTML(Q);wireQ($('#pz .qz'),Q,none,()=>{})}else{const p=cardOf(m,sel);$('#pz').innerHTML=puzzleHTML(p);wire($('#pz .pz'),p,none,()=>{},'درست حل می‌شود.')}}
   if(s===4){const v=$('#vn');if(v)v.oninput=()=>{D.vn=v.value;touch();chk4()};$$('[data-cu]').forEach(el=>{const q=D.items[+el.dataset.cu];$$('input',el).forEach(i=>i.oninput=()=>{q.cu[i.dataset.f]=i.value;touch();chk4()})});chk4()}
   if(s===6){for(const i of['tre','msg'])$('#'+i).oninput=e=>{D[i]=e.target.value;touch();chk6()};chk6()}
   PATH.mark(D);if(s===9&&!D.ready){D.ready=true;S.badges.maker=1;save()}
   $('.trail .now')?.scrollIntoView({block:'nearest',inline:'center'})},
 play:()=>{const k=P.step,s=stageOf(),key=k+s;
   if(s==='q'){const q=makeQ(M.theme,M.age,M.items[k].q);$('#pz').innerHTML=qHTML(q);wireQ($('#pz .qz'),q,memOf(P,key),()=>{P.w[key+'f']=1;save();factUp(q)},!!P.w[key+'f']);drawHints(q.hints,P,key);if(P.w[key+'f'])factUp(q)}
   else{const p=cardOf(M,k);$('#pz').innerHTML=puzzleHTML(p);wire($('#pz .pz'),p,memOf(P,key),()=>{P.s[key]=1;save();hunt()},'آفرین، حلش کردی! حالا برو همان‌جا و تکهٔ کاغذی را پیدا کن.');drawHints(p.hints,P,key);if(P.s[key])hunt()}},
 win:()=>{SFX.win();if(!P.bdg){P.bdg=1;S.badges[M.theme]=(S.badges[M.theme]||0)+1;if(!Object.values(P.h).some(Boolean))S.badges.nohint=1;save()}if(M.theme<3)party()},
 practice:()=>wireSolo(),daily:()=>wireSolo(),
 settings:()=>{for(const k of['vm','vs'])$('#'+k).oninput=e=>{S[k]=+e.target.value;save();if(k==='vs')SFX.yes()}},
 home:()=>{},lesson:()=>PATH.wire()
};
const hunt=()=>{PATH.jobTo(M.theme>2?2:1);$('.dock')?.classList.add('go')};
function factUp(q){const w=$('#won');w.hidden=false;$('.hints').hidden=true;w.innerHTML=`<p class="fact"><b>دانستنی:</b> ${esc(q.fact)}</p><button class="btn" data-door>${THEMES[M.theme].go==='شوت!'?'بزن بریم رختکن':'معمای مخفیگاه را باز کن'}</button>`;w.scrollIntoView({block:'nearest',behavior:calm()?'auto':'smooth'})}
function chk4(){$$('[data-cu]').forEach(el=>{const q=D.items[+el.dataset.cu].cu,e=$('.cue',el),w=wordOf(q.n);const t=q.n&&w.length<2?'اسم باید دست‌کم ۲ حرف فارسی داشته باشد.':nameHidden(q.n,q.a)||nameHidden(q.n,q.b)?'اسم جا داخل سرنخ است و جواب لو می‌رود. سرنخ را عوض کن.':privBad(q.n+' '+q.a+' '+q.b)?'شماره یا نشانی ننویس.':q.a.trim().length<4||q.b.trim().length<4||!q.n?'اسم و دو سرنخ لازم است. اسم واقعی آدم‌ها را ننویس.':w.length>10||w.length<3?'با این اسم، معماهای چیستان، رمز و حروف ساخته می‌شود.':'خوب است! از همین‌ها معما می‌سازیم.';e.textContent=t;e.classList.toggle('bad',!cuOK(D.items[+el.dataset.cu]))});const b=$('[data-next]');if(b)b.disabled=!can(4)}
function chk6(){const bad=privBad(D.tre+' '+D.msg),n=$('#priv');n.classList.toggle('bad',bad);n.textContent=bad?'به نظر می‌رسد شماره یا نشانی نوشته‌ای. آن را پاک کن تا ادامه بدهیم.':'اسم واقعی، آدرس، شماره تلفن یا لینک ننویس.';$('[data-next]').disabled=!can(6);$$('.trail button').forEach((b,i)=>b.disabled=i+1>reach())}

/* ===== وارد کردن کد تکه ===== */
let busy=false;
const locked=()=>Math.max(0,Math.ceil(((P.lock||0)-Date.now())/1000));
function codeSheet(){const d=ask(`<form id="cf"><h2>کد روی تکهٔ کاغذی</h2><label for="pc">چهار رقم را بنویس</label><input id="pc" inputmode="numeric" autocomplete="off" dir="ltr" maxlength="4" placeholder="••••"><p class="say" id="cs" aria-live="assertive"></p><div class="row"><button class="btn">${THEMES[M.theme].go}</button><button type="button" class="btn alt" data-x>هنوز نه</button></div></form>`,[],'code');
  const i=$('#pc');i.oninput=()=>i.value=fa(enDigits(i.value).replace(/\D/g,''));$('[data-x]',d).onclick=shut;$('#cf').onsubmit=e=>{e.preventDefault();tryCode()};i.focus();if(locked())wait()}
function wait(){const s=$('#cs'),i=$('#pc');if(!s||!P)return;const n=locked();i.disabled=n>0;$('#cf .btn').disabled=n>0;if(!n){s.className='say';s.textContent='حالا دوباره امتحان کن.';i.value='';i.focus();return}s.className='say bad';s.textContent=`کمی استراحت کن و خوب بگرد. ${fa(n)} ثانیه تا امتحان بعدی.`;setTimeout(wait,500)}
function tryCode(){if(busy||locked())return;const v=enDigits($('#pc').value),s=$('#cs'),bad=t=>{SFX.no();s.className='say bad';s.textContent=t;const c=$('#cf');c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake');$('#pc').select()};
  if(v.length!==4)return bad('کد باید ۴ رقم باشد.');const k=P.step,c=+v;
  if(c!==M.items[k].c){const j=M.items.findIndex(q=>q.c===c);if(j>k)return bad('این کد مال یک تکهٔ دیگر است. نگهش دار، بعداً لازم می‌شود.');if(j>=0)return bad('این تکه را قبلاً روشن کرده‌ای. دنبال تکهٔ بعدی بگرد.');
    P.bad=(P.bad||0)+1;if(P.bad>=5){P.bad=0;P.lock=Date.now()+20000;save();SFX.no();return wait()}save();return bad('این کد درست نیست. دوباره به تکهٔ کاغذی نگاه کن.')}
  busy=true;P.bad=0;P.step++;const last=P.step===M.items.length;if(last){P.done=true;NET.done()}save();SFX.open();shut();
  $('.dock')?.remove();$('#app').classList.add('lit');$('.mapd').open=true;$('.mapd .mapbox').innerHTML=mapOf(M,{lit:P.step,fresh:k});$('.mapd summary').textContent=last?'تکهٔ آخر پیدا شد!':'یک تکه روشن شد!';$('.mapd').scrollIntoView({block:'start',behavior:calm()?'auto':'smooth'});
  const m=M;setTimeout(()=>{busy=false;if(M===m&&view==='play'){if(last)go('win',{replace:true});else{paint();$('.mainc').scrollIntoView({block:'start'})}}},last?2300:2100)}

/* ===== جشن پایان هر تم ===== */
const wing='<path d="M0 0Q-60-90-190-70Q-150-50-130-34Q-170-34-190-10Q-130-14-100 6Q-120 14-126 34Q-60 26 0 20Z"/>';
const CELES={
 sports:()=>`${rep(26,i=>`<i class="fan" style="--i:${i}"></i>`)}<svg class="cup" viewBox="-60 -110 120 116">${PROPS.sports[0]}</svg>${rep(30,i=>`<i class="rib" style="--x:${(i*37)%100};--d:${(i%9)*.18}s;--c:${['#e0b23c','#c4502e','#fff','#2c5d9b'][i%4]}"></i>`)}`,
 art:()=>'<i class="cur a"></i><i class="cur b"></i>',
 crime:()=>'<b class="bigst">حل شد</b>',
 wildlife:()=>rep(6,i=>`<svg class="ani" style="--i:${i}" viewBox="-62 -108 124 114">${ICON.wildlife[[0,2,5,1,3,4][i]]}</svg>`),
 geo:()=>`<svg class="plane" viewBox="-70 -95 140 100">${PROPS.geo[0]}</svg><b class="bigst rnd">رسید</b>`,
 space:()=>`<b class="cd">۳</b><b class="cd">۲</b><b class="cd">۱</b><svg class="rkt" viewBox="-40 -110 80 130">${PROPS.space[0]}</svg>`,
 sea:()=>`<i class="ray"></i><i class="ray r2"></i>${rep(16,i=>`<svg class="fsh" style="--i:${i};--y:${(i*29)%90}" viewBox="0 -14 52 28"><path d="M0 0q18-14 36 0l12-9v18l-12-9q-18 14-36 0Z" fill="${['#f2c14e','#d9604e','#fff'][i%3]}"/></svg>`)}`,
 myth:()=>`<svg class="sim" viewBox="-200 -110 400 220"><g fill="#d9a62e">${wing}<g transform="scale(-1 1)">${wing}</g></g><g fill="#1f7f8c" transform="scale(.72)">${wing}<g transform="scale(-1 1)">${wing}</g></g><path d="M0-46Q20-46 20-26L34-20L18-14Q22 20 0 30Q-22 20-16-20Q-14-46 0-46Z" fill="#c4502e"/><path d="M0 26Q-20 60-60 90M0 28V100M0 26Q20 60 60 90" fill="none" stroke="#d9a62e" stroke-width="9" stroke-linecap="round"/></svg>${rep(9,i=>`<i class="fth" style="--x:${8+i*10};--d:${i*.35}s"></i>`)}`,
 time:()=>rep(5,i=>`<svg class="gr" style="--i:${i}" viewBox="-60 -60 120 120"><path d="${gearD(0,0,56,14,10)}" fill="${['#c79a3a','#a87a35','#8a6230'][i%3]}"/><circle r="16" fill="#1f3b3a"/></svg>`),
 food:()=>`<svg class="clo" viewBox="-80 -100 160 110"><path d="M-66 0Q-66-74 0-74Q66-74 66 0Z" fill="#c3cbd0"/><path d="M-50-10Q-46-54-14-62" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><circle cy="-80" r="9" fill="#8a9196"/></svg>${rep(5,i=>`<i class="stm" style="--x:${36+i*7};--d:${i*.25}s"></i>`)}`};
const CELE=t=>t<3?'':`<div class="cele z-${THEMES[t].id}" aria-hidden="true">${CELES[THEMES[t].id]()}</div>`;
function party(){if(calm())return;const c=$('#fx'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;c.hidden=false;const col=['#ffd23f','#d4342c','#2fb5a5','#fff','#5b34b5','#e8772e'];
  const A=Array.from({length:150},()=>({x:Math.random()*c.width,y:-Math.random()*c.height,v:2+Math.random()*4,s:6+Math.random()*9,r:Math.random()*6,w:Math.random()*.2-.1,c:pick(Math.random,col)})),t0=performance.now();
  const f=t=>{x.clearRect(0,0,c.width,c.height);if(t-t0>8000||view!=='win'){c.hidden=true;return}for(const p of A){p.y+=p.v;p.x+=Math.sin(p.y/40);p.r+=p.w;if(p.y>c.height&&t-t0<5000)p.y=-20;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66);x.restore()}requestAnimationFrame(f)};requestAnimationFrame(f)}

/* ===== رویدادها ===== */
$('#top').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if('mute'in b.dataset){S.mute=!S.mute;save();dress();SFX.pick()}else{SFX.tap();'guide'in b.dataset?openGuide():'exit'in b.dataset?go('home'):menu()}});
$('#app').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset,has=k=>k in d;
  if(b.closest('#pz'))return;if(!has('hint'))SFX.tap();
  if(PATH.click(d))return;
  if(has('base'))return roboBase();
  if(has('go')){const a=d.go;if(a==='new')return startNew();if(a==='note')return notebook();if(a==='resume'){if(!openMission(S.cur))toast('این مأموریت باز نشد. لینک را دوباره باز کن.');return}if(a==='practice'||a==='daily')PR=null;if(a==='surprise')SU=null;D=null;return go(a)}
  if(has('open')){if(!openMission($('#mcode').value)){SFX.no();badCode()}return}
  if(has('cgo'))return void openMission(caseList()[d.cgo][0]);
  if(has('creset')){const[c]=caseList()[d.creset];return ask('<h2>این مأموریت از اول؟</h2><p>پیشرفت همین مأموریت پاک می‌شود. لینک، کدها و نقشهٔ چاپ‌شده عوض نمی‌شوند.</p>',[['نه'],['بله، از اول',()=>{setMission(c);wipeMission()},'warn']])}
  if(has('cdel')){const[c]=caseList()[d.cdel];return ask('<h2>این پرونده حذف شود؟</h2><p>مأموریت و پیشرفتش از این دستگاه پاک می‌شود. اگر لینکش را داری، دوباره می‌توانی از اول بازش کنی.</p>',[['نه، بماند'],['حذف کن',()=>{delete S.missions[c];if(S.cur===c)S.cur=null;M=P=null;save();paint()},'warn']])}
  if(has('dgo'))return openDraft(S.drafts[d.dgo]);
  if(has('ddel'))return ask('<h2>این مأموریت ساخته‌شده حذف شود؟</h2><p>لینکی که فرستاده‌ای کار می‌کند، ولی دیگر نمی‌توانی آن را ویرایش یا دوباره چاپ کنی.</p>',[['نه، بماند'],['حذف کن',()=>{S.drafts.splice(d.ddel,1);D=null;save();paint()},'warn']]);
  if(has('pk')){newPractice(+d.pk);return paint(false)}if(has('pt')){newPractice(9,+d.pt);return paint(false)}
  if(has('pa')){S.age=+d.pa;save();if(view==='practice')newPractice();return paint(false)}
  if(has('pnext')){newPractice();return paint(false)}if(has('dnext'))return paint(false);
  if(has('suroll')){rollSurprise();const n=$('.whl');n.classList.remove('go');void n.offsetWidth;n.classList.add('go');SFX.hop();return setTimeout(()=>{if(view==='surprise')paint(false)},calm()?0:900)}
  if(has('suok')){const s=SU,pre={char:rnd(3),age:S.age,theme:s.theme,mask:s.mask,venue:s.venue,step:4};SU=null;D=Object.assign(newDraft(),pre);D.items=s.items.map(q=>({...q,c:codeFor(s.venue+':'+q.p),q:null}));const nd=D;return needPin(()=>{S.drafts.push(nd);D=nd;M=null;defaults();save();go('design')})}
  if(has('size')){S.size=+d.size;save();return paint(false)}if(has('calm')){S.calm=!S.calm;save();return paint(false)}if(has('wipe'))return wipeAll();
  if(has('begin')){P.begun=true;save();SFX.open();NET.play();return go('play',{replace:true})}
  if(has('door')){P.s[P.step+'q']=1;save();SFX.open();return paint()}
  if(has('found'))return codeSheet();
  if(has('turn'))return startNew();
  if(has('replay')){return ask('<h2>از اول بازی می‌کنی؟</h2><p>پیشرفت این مأموریت از نو شروع می‌شود. کدها و نقشه همان قبلی‌اند.</p>',[['بله، از اول',wipeMission],['نه']])}
  if(!D)return;
  const auto=()=>{touch();SFX.pick();redraw();const s=D.step;setTimeout(()=>{if(view==='design'&&D&&D.step===s)toStep(s+1)},420)};
  if(has('char')){D.char=+d.char;return auto()}
  if(has('age')){D.age=+d.age;S.age=D.age;return auto()}
  if(has('theme')){if(D.theme!==+d.theme)D.mask=0;D.theme=+d.theme;touch();SFX.pick();if(D.theme<3)return auto();redraw();$('#tps').scrollIntoView({block:'nearest',behavior:calm()?'auto':'smooth'});return}
  if(has('tp')){const i=+d.tp;if(i<0)D.mask=0;else{const m=D.mask^1<<i;if([...m.toString(2)].filter(x=>x==='1').length>3)return toast('۳ موضوع کافی است. یکی را بردار تا جا باز شود.');D.mask=m}touch();SFX.pick();return redraw()}
  if(has('ven')){const v=+d.ven;if(v===D.venue)return;const set=()=>{D.venue=v;D.items=[];D.hid=[];touch();if(v===5)addCu();redraw()};return D.items.length?ask('<h2>مکان عوض شود؟</h2><p>مخفیگاه‌هایی که انتخاب کرده‌ای برداشته می‌شوند.</p>',[['بله، عوض کن',set],['نه']]):set()}
  if(has('spot')){const p=+d.spot,k=D.items.findIndex(q=>!q.cu&&q.p===p);if(k>=0)D.items.splice(k,1);else if(D.items.length<6)D.items.push({p,t:-1,s:rnd(256),c:codeFor(D.venue+':'+p),q:null});else return toast('۶ مخفیگاه کافی است. یکی را بردار تا جا باز شود.');D.hid=[];touch();SFX.pick();return redraw()}
  if(has('addcu')){addCu();return redraw()}
  if(has('del')){D.items.splice(+d.del,1);D.hid=[];touch();return redraw()}
  if(has('sel')){sel=+d.sel;return redraw()}if(has('part')){part=d.part;return redraw()}
  if(has('type')){D.items[sel].t=+d.type;touch();SFX.pick();return redraw()}
  if(has('roll')){const q=D.items[sel];if(part==='p')q.s=(q.s+1)%256;else q.q=newQ(D.theme,D.age,D.mask,D.items.map(x=>x.q));touch();return redraw()}
  if(has('fill')){const i=$('#'+d.fill);i.value=b.textContent;D[d.fill]=i.value;touch();return chk6()}
  if(has('print')){$('#print').innerHTML=printHTML();D.printed=sigOf(D);save();return document.fonts.ready.then(()=>window.print())}
  if(has('dl'))return dl(d.dl);
  if(has('hid')){const i=+d.hid;D.hid=D.hid.includes(i)?D.hid.filter(x=>x!==i):[...D.hid,i];save();return redraw()}
  if(has('copy')||has('share')||has('here'))PATH.sent();
  if(has('copy')){const t=$('#'+d.copy);return copy(t.value,t)}
  if(has('share'))return navigator.share({title:'پروندهٔ سری',text:'یک مأموریت کارآگاهی برای تو!',url:$('#lnk').value}).catch(()=>{});
  if(has('here')){const c=$('#cod').value;return ask('<h2>نوبت کارآگاه</h2><p>دستگاه را به کارآگاه بده. وقتی آماده بود، دکمه را بزند.</p>',[['من کارآگاهم، شروع کن',()=>openMission(c)],['هنوز نه']])}
  if(has('back'))return toStep(D.step-1);if(has('next'))return toStep(D.step+1);if(has('step'))return toStep(+d.step)
});
function addCu(){const u=Date.now()+rnd(999);D.items.push({p:255,u,cu:{n:'',a:'',b:''},t:-1,s:rnd(256),c:codeFor('cu:'+u),q:null});D.hid=[];touch()}
function badCode(t='این کد کامل نیست یا اشتباه است. همهٔ لینک یا کد را کپی کن.'){const s=$('#cerr');s.className='say bad';s.textContent=t}
$('#app').addEventListener('change',e=>{if(e.target.id==='cards'){D.cards=e.target.checked;save()}});
function fromHash(){if(!/^#m-/.test(location.hash))return false;if(openMission(location.hash))return true;go('enter',{replace:true});badCode('لینک مأموریت ناقص است. کد مأموریت را از طراح بگیر و اینجا بچسبان.');return true}
$('#app').addEventListener('toggle',e=>{if('peek'in e.target.dataset)peek=e.target.open},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
load();
{const R=rng(3),n=()=>(R()*5).toFixed(1),N=26,pts=[];for(let i=0;i<N;i++)pts.push(`${(i/N*100).toFixed(1)}% ${n()}px`);for(let i=0;i<N;i++)pts.push(`calc(100% - ${n()}px) ${(i/N*100).toFixed(1)}%`);for(let i=N;i>0;i--)pts.push(`${(i/N*100).toFixed(1)}% calc(100% - ${n()}px)`);for(let i=N;i>0;i--)pts.push(`${n()}px ${(i/N*100).toFixed(1)}%`);document.documentElement.style.setProperty('--torn',`polygon(${pts.join()})`)}
{const c=location.hash;try{history.replaceState({v:'home'},'',clean())}catch(e){}if(/^#m-/.test(c)){if(!openMission(c)){go('enter');badCode('لینک مأموریت ناقص است. کد مأموریت را از طراح بگیر و اینجا بچسبان.')}}else{view='home';paint()}}
