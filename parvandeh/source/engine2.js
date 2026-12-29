/* ===== موتور نسخهٔ دو =====
   مأموریت نسخهٔ یک با همان makePuzzle قدیمی ساخته می‌شود تا لینک‌های قبلی دست‌نخورده بمانند. */
/* یکسان کردن واژه برای جدول و رمز: بی فاصله، نیم‌فاصله و اعراب */
const norm=s=>String(s).normalize('NFC').replace(/[\u064b-\u065f\u0670\u0654\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ؤ/g,'و').replace(/[ئيى]/g,'ی').replace(/ك/g,'ک').replace(/[ةۀ]/g,'ه').replace(/ء/g,'');
const wordOf=s=>[...norm(s)].filter(c=>ALPHA.includes(c)).join('');
const nameHidden=(name,text)=>{const w=wordOf(name);return w.length>1&&wordOf(text).includes(w)};
/* یک مخفیگاه از روی شماره یا نوشتهٔ دلخواه طراح */
function spotOf(it){if(it.cu){const w=wordOf(it.cu.n);return{name:it.cu.n,w,clue:it.cu.a,rid:[0,1,2,3].map(()=>[`${it.cu.a} ${it.cu.b}`,`${it.cu.b} ${it.cu.a}`]),cu:true}}const s=SPOTS[it.p];return{name:s[0],w:s[1],clue:s[2],rid:s[3]}}
const typesFor=w=>w.length>=3&&w.length<=10?[0,1,2,3,4]:[0,1,2];

/* others: واژه‌های هم‌طول که نباید تصادفی ساخته شوند */
function makePuzzle2(sp,type,age,seed,others){
  const w=sp.w,L=[...w],n=L.length;let h=0;for(const c of w)h=h*33+ALPHA.indexOf(c)|0;
  const r=rng((seed*977+type*17+age*5+(h>>>0)%99991)|0),bad=others.filter(x=>x!==w&&x.length===n),words=[w,...bad];
  const p={type,age,n,hints:[]},kind=sp.cu?'اسم مخفیگاه':'اسم یک جا یا وسیله';
  const h3=`${/آ/.test(sp.name)?'در این معما «آ» را «ا» نوشته‌ایم. ':''}جواب ${fa(n)} حرف دارد. با «${L[0]}» شروع می‌شود و با «${L[n-1]}» تمام می‌شود.`;
  if(type===0){p.text=sp.rid[age][seed%2];p.ask='من کی یا چی هستم؟';p.hints=['جواب چیزی است که همین نزدیکی می‌شود پیدایش کرد. جمله را آرام و بلند بخوان.',sp.cu?`اسمش ${fa(n)} حرف دارد.`:sp.clue,h3]}
  if(type===1){
    let key;
    if(age===0){const extra=shuffle(r,ALPHA.filter(c=>!L.includes(c))).slice(0,3);key=shuffle(r,[...new Set(L),...extra]).map((c,i)=>[c,i+1])}
    else key=ALPHA.map((c,i)=>[c,i+1]);
    const val=c=>key.find(k=>k[0]===c)[1],s=2+Math.floor(r()*5);
    p.nums=L.map((c,i)=>age<2?val(c):age===2?val(c)+s:val(c)*2+i+1);p.src=key;p.ans=L;
    p.ask=['هر عدد یک حرف است. حرف هر عدد را پیدا کن.','هر عدد شمارهٔ یک حرف الفباست. رمز را باز کن.',`نگهبان به هر عدد ${fa(s)} تا اضافه کرده است. اول آن را کم کن، بعد حرف را پیدا کن.`,'شمارهٔ هر حرف اول دو برابر شده، بعد شمارهٔ جایگاهش در کلمه (۱، ۲، ۳ و…) به آن اضافه شده است. راه را برگرد.'][age];
    const m=['روی حرفی بزن که عددش همان عدد اول رمز است.','عدد اول را در جدول الفبا پیدا کن و روی حرفش بزن. از راست شروع کن.',`عدد اول ${fa(p.nums[0])} است. ${fa(s)} تا کم کن، می‌شود ${fa(p.nums[0]-s)}.`,`عدد اول ${fa(p.nums[0])} است. یکی کم کن و نصفش کن، می‌شود ${fa((p.nums[0]-1)/2)}.`][age];
    p.hints=[m,sp.clue,h3]}
  if(type===2){
    const extraN=[0,1,2,3][age];let pool,t=0;
    do{pool=[...L,...Array.from({length:extraN},()=>pick(r,ALPHA))];t++}while(bad.some(q=>canMake(pool,q))&&t<500);
    t=0;do{p.src=shuffle(r,pool).map(c=>[c]);t++}while(p.src.map(x=>x[0]).join('').includes(w)&&new Set(pool).size>1&&t<200);
    p.once=true;p.ans=L;
    p.ask=`حرف‌ها را مرتب کن تا ${kind} ساخته شود. جواب ${fa(n)} حرف دارد.${extraN?` ${fa(extraN)} حرف اضافه هم قاطی شده است!`:''}`;
    p.hints=[`حرف اولش «${L[0]}» است.`,sp.clue,h3]}
  if(type===3){
    const base=[4,6,7,8][age],tall=n>8,R=tall?n:base,C=tall?base:Math.max(base,n);
    const dirs=tall?[[1,0]]:[[[0,1]],[[0,1],[1,0]],[[0,1],[1,0],[1,1],[1,-1]],[[0,1],[1,0],[1,1],[1,-1],[0,-1],[-1,0],[-1,-1],[-1,1]]][age];
    let cells,path,t=0,ok;
    do{ok=false;const[dr,dc]=pick(r,dirs),r0=Math.floor(r()*R),c0=Math.floor(r()*C);
      path=L.map((_,k)=>[r0+dr*k,c0+dc*k]);
      if(path.some(([y,x])=>y<0||x<0||y>=R||x>=C))continue;
      path=path.map(([y,x])=>y*C+x);
      const bait=age>1?[...ALPHA,...L,...L]:ALPHA;
      cells=Array.from({length:R*C},()=>pick(r,bait));path.forEach((i,k)=>cells[i]=L[k]);
      ok=hits2(cells,R,C,words)===(w===[...w].reverse().join('')?2:1);
    }while(!ok&&++t<20000);
    Object.assign(p,{R,C,cells,path});
    p.ask=`${kind} با ${fa(n)} حرف پنهان شده است. `+(tall?'از بالا به پایین بخوان':['از راست بخوان','از راست به چپ یا از بالا به پایین بخوان','شاید کج هم باشد','در یکی از هشت جهت است، حتی وارونه'][age])+' و روی حرف‌هایش بزن.';
    p.hints=[tall?`کلمه در ستون ${fa(path[0]%C+1)} از راست است.`:`کلمه از ردیف ${fa((path[0]/C|0)+1)} شروع می‌شود.`,sp.clue,h3]}
  if(type===4){
    const S=Math.max([4,5,6,6][age],n>7?6:n>5&&age===1?6:0);let path,cells,t=0,ok;
    do{path=[Math.floor(r()*S*S)];
      while(path.length<n){const nx=[];for(let b=0;b<S*S;b++)if(!path.includes(b)&&isKnight(S,path[path.length-1],b)&&(age!==1||path.slice(0,-1).every(a=>!isKnight(S,a,b))))nx.push(b);if(!nx.length)break;path.push(pick(r,nx))}
      ok=path.length===n;if(!ok)continue;
      const bait=age===3?[...ALPHA,...L]:ALPHA;
      cells=Array.from({length:S*S},()=>pick(r,bait));path.forEach((i,k)=>cells[i]=L[k]);
      ok=knights2(cells,S,path[0],words)===1;
    }while(!ok&&++t<20000);
    p.fail=!ok;
    Object.assign(p,{S,cells,start:path[0],ans:L,marks:age<2?path.slice():null,numbered:age===0});
    const step=(a,b)=>{const dy=(b/S|0)-(a/S|0),dx=b%S-a%S,v=`${fa(Math.abs(dy))} خانه ${dy<0?'بالا':'پایین'}`,q=`${fa(Math.abs(dx))} خانه ${dx<0?'راست':'چپ'}`;return Math.abs(dy)>1?`${v}، ${q}`:`${q}، ${v}`};
    if(age===2)p.moves=path.slice(1).map((b,i)=>step(path[i],b));
    p.ask=['اسب را به ترتیب شماره‌ها ببر و حرف‌ها را جمع کن.','اسب فقط روی خانه‌های رنگی می‌پرد: دو خانه مستقیم و یک خانه به پهلو. حرف‌ها را به ترتیب جمع کن.','اسب را با این پرش‌ها حرکت بده و حرف‌ها را جمع کن.',`اسب شطرنج از خانهٔ خودش شروع می‌کند و با ${fa(n-1)} پرش، ${kind} را می‌سازد. مسیر را کشف کن.`][age];
    p.hints=[age===0?'اول روی خانهٔ شمارهٔ ۲ بزن، بعد شمارهٔ ۳.':`پرش اول: ${step(path[0],path[1])}.`,sp.clue,h3]}
  return p;
}
function hits2(cells,R,C,words){let n=0;for(const w of words)for(let i=0;i<R*C;i++){if(cells[i]!==w[0])continue;const r=i/C|0,c=i%C;for(let dr=-1;dr<2;dr++)for(let dc=-1;dc<2;dc++){if(!dr&&!dc)continue;let ok=true;for(let k=1;k<w.length&&ok;k++){const y=r+dr*k,x=c+dc*k;ok=y>=0&&x>=0&&y<R&&x<C&&cells[y*C+x]===w[k]}if(ok)n++}}return n}
function knights2(cells,S,start,words){let n=0;const seen=new Set;const go=(at,w,k)=>{if(n>1||cells[at]!==w[k])return;if(k===w.length-1){n++;return}seen.add(at);for(const[a,b]of KN){const y=(at/S|0)+a,x=at%S+b;if(y>=0&&x>=0&&y<S&&x<S&&!seen.has(y*S+x))go(y*S+x,w,k+1)}seen.delete(at)};for(const w of words)go(start,w,0);return n}
/* معمای یک کارت، برای هر دو نسخهٔ لینک */
const othersOf=m=>m.v===1?[]:(VENUES[m.venue][1].map(i=>SPOTS[i][1])).concat(m.items.filter(q=>q.cu).map(q=>wordOf(q.cu.n)));
const cardOf=(m,k)=>{const q=m.items[k];return m.v===1?makePuzzle(q.p,q.t,m.age,q.s):makePuzzle2(spotOf(q),q.t,m.age,q.s,othersOf(m))};

/* ===== لینک: نسخهٔ یک همان قالب قبلی است، نسخهٔ دو تم و مکان و مخفیگاه دلخواه هم دارد ===== */
const wrap=b=>{const h=sum16(b),r=rng(h),x=[h>>8,h&255,...b.map(v=>v^Math.floor(r()*256))];return btoa(String.fromCharCode(...x)).replace(/=+$/,'').replace(/\+/g,'-1').replace(/\//g,'-0')};
function encodeAny(m){
  if(m.v===1)return encodeMission({char:m.char,age:m.age,world:m.theme,id:m.id,items:m.items,tre:m.tre,msg:m.msg});
  const b=[2,m.char|m.age<<2,m.venue,m.theme,m.topics>>8,m.topics&255,m.items.length,m.id>>8,m.id&255];
  const str=(s,wide)=>{const t=packText(s);if(wide)b.push(t.length>>8);b.push(t.length&255,...t)};
  for(const q of m.items){b.push(q.cu?255:q.p,q.t,q.s,q.c>>8,q.c&255,q.q[0],q.q[1]);if(q.cu)for(const s of[q.cu.n,q.cu.a,q.cu.b])str(s)}
  str(m.vn||'');str(m.tre,1);str(m.msg,1);return wrap(b);
}
function decodeAny(s){
  const o=decodeMission(s);
  if(o)return{v:1,char:o.char,age:o.age,venue:0,theme:o.world,topics:0,id:o.id,items:o.items,tre:o.tre,msg:o.msg,vn:''};
  try{
    s=String(s);const k=s.lastIndexOf('#m-');if(k>=0)s=s.slice(k+3);
    s=s.replace(/[^A-Za-z0-9-]/g,'').replace(/^m-/,'');
    const x=[...atob(s.replace(/-1/g,'+').replace(/-0/g,'/'))].map(c=>c.charCodeAt(0)),h=x[0]<<8|x[1],r=rng(h),b=x.slice(2).map(v=>v^Math.floor(r()*256));
    if(b.length<30||sum16(b)!==h||b[0]!==2)return null;
    const m={v:2,char:b[1]&3,age:b[1]>>2&3,venue:b[2],theme:b[3],topics:b[4]<<8|b[5],id:b[7]<<8|b[8],items:[]},n=b[6];let i=9;
    const str=wide=>{let l=b[i++];if(wide)l=l<<8|b[i++];const t=unpackText(b.slice(i,i+l));i+=l;return t};
    if(n<3||n>6||m.char>2||!VENUES[m.venue]||!THEMES[m.theme])return null;
    for(let j=0;j<n;j++){const q={p:b[i],t:b[i+1],s:b[i+2],c:b[i+3]<<8|b[i+4],q:[b[i+5],b[i+6]]};i+=7;if(q.p===255)q.cu={n:str(),a:str(),b:str()};else if(!SPOTS[q.p])return null;if(q.t>4||q.c<1000||q.c>9999)return null;if(q.cu&&wordOf(q.cu.n).length<2)return null;
      if(m.theme>2&&!makeQ(m.theme,m.age,q.q))return null;m.items.push(q)}
    m.vn=str();m.tre=str(1);m.msg=str(1);return m;
  }catch(e){return null}
}

/* ===== سؤال تم: از بانک یا از بازی‌های ویژه =====
   شناسهٔ سؤال: [زیرموضوع، نسخه]. نسخهٔ ۰ تا ۵: موردها، ۶ و ۷: جور کردن، ۳۲ به بالا: بازی ویژه. */
const bankOf=t=>BANK[t-3];
function makeQ(theme,age,[tp,v]){
  const B=bankOf(theme);if(!B)return null;
  if(v>=32){const s=(SPECIAL[B.id]||[])[v-32];if(!s||!s.a.includes(age))return null;return s.tp===tp?prep(s,theme*100+v):null}
  const T=B.topics[tp];if(!T||v>7||!T[2][v%6])return null;const[name,pre,E]=T,r=rng(theme*7919+tp*331+v*37+age*3);
  const short=e=>e[0];
  if(v>=6){if(age<2)return null;const k=age===2?4:5,set=shuffle(r,E).slice(0,k),col=v===6?1+(age>2):2+(age>2);
    const R=shuffle(r,set.map((_,i)=>i));
    return{kind:'match',topic:tp,ask:`هر مورد را به توضیح خودش وصل کن.`,L:set.map(short),R:R.map(i=>set[i][Math.min(3,col)]+'.'),ok:set.map((_,i)=>R.indexOf(i)),
      hints:[`«${set[0][0]}»: ${set[0][1]}.`,`«${set[1][0]}»: ${set[1][1]}.`,`«${set[2][0]}» به شمارهٔ ${fa(R.indexOf(2)+1)} وصل می‌شود.`],fact:`${set[0][0]} ${set[0][3]}.`}}
  const e=E[v],oth=shuffle(r,E.filter(x=>x!==e));
  if(age===3){ /* یک جملهٔ نادرست میان چهار جمله */
    const s=oth.slice(0,3).map((x,i)=>[`${x[0]} ${x[2+(i%2)]}.`,0]);const f=[`${e[0]} ${oth[3][3]}.`,1];
    const all=shuffle(r,[f,...s]),a=all.findIndex(x=>x[1]),w=all.map((_,i)=>i).filter(i=>i!==a);
    return{kind:'choice',topic:tp,lie:true,ask:`سه جمله درست است و یکی نادرست. جملهٔ نادرست را پیدا کن.`,opts:all.map(x=>x[0]),a,
      hints:[`${e[0]} ${e[2]}.`,`جملهٔ ${fa(w[0]+1)} درست است.`,`${oth[3][0]} ${oth[3][3]}.`],fact:`${e[0]} ${e[3]}.`}}
  const cut=[3,4,4][age],opts=shuffle(r,[e,...oth.slice(0,cut-1)]),a=opts.indexOf(e),wrong=opts.map((_,i)=>i).filter(i=>i!==a);
  return{kind:'choice',topic:tp,ask:age===2?`${pre} هر دو ویژگی را دارد؟`:`${pre} ${e[1+age]}؟`,clues:age===2?[e[2]+'.',e[3]+'.']:null,opts:opts.map(short),a,
    hints:[`${pre} ${e[age===0?2:1]}؟ همان جواب است.`,`جواب «${opts[wrong[0]][0]}» نیست.`,`حرف اول جواب «${e[0][0]}» است.`],fact:`${e[0]} ${e[age===2?1:3]}.`};
}
/* تم‌هایی که سؤال تازه‌شان فقط از بازی‌های ویژه می‌آید. سؤال‌های بانک این تم‌ها فقط برای لینک‌های قبلی مانده‌اند. */
const NOBANK=['crime'],oldQ=(theme,q)=>theme>2&&NOBANK.includes(bankOf(theme).id)&&q[1]<32;
const topicsOf=(theme,mask)=>{const n=bankOf(theme).topics.length,a=[];for(let i=0;i<n;i++)if(!mask||mask>>i&1)a.push(i);return a};
/* همهٔ شناسه‌های ممکن برای تم، سن و زیرموضوع‌ها */
function allQ(theme,age,mask){const T=topicsOf(theme,mask),o=[];
  (SPECIAL[bankOf(theme).id]||[]).forEach((s,i)=>{if(s.a.includes(age)&&T.includes(s.tp))o.push([s.tp,32+i])});
  if(!NOBANK.includes(bankOf(theme).id))for(const t of T)for(let v=0;v<(age<2?6:8);v++)o.push([t,v]);return o}
/* انتخاب سؤال تازه که در مأموریت تکرار نشده باشد */
function newQ(theme,age,mask,used,rnd=Math.random){
  const key=q=>q.join(),U=new Set(used.map(key)),A=allQ(theme,age,mask).filter(q=>!U.has(key(q))),T=topicsOf(theme,mask);
  /* نوبت زیرموضوعی که کمتر آمده، و نیمی از وقت‌ها بازی ویژه */
  const cnt=t=>used.filter(q=>q[0]===t).length,min=Math.min(...T.map(cnt));
  let P=A.filter(q=>cnt(q[0])===min);const S=A.filter(q=>q[1]>=32),us=used.filter(q=>q[1]>=32).length;
  if(S.length&&us*2<=used.length)P=S;if(!P.length)P=A;return pick(rnd,P)||[T[0],0]}
