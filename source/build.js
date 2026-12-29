/* ساخت صفحهٔ «چند سالته؟»: node build.js <پوشهٔ مخزن karagah> <پوشهٔ مخزن karagah0> <خروجی>
   نقاشی‌ها و قلم‌ها از خود بازی‌ها برداشته می‌شوند. */
const fs=require('fs'),[,,A,B,out]=process.argv,rd=f=>fs.readFileSync(f,'utf8');
const v1=rd(B+'/index.html'),kd=rd(B+'/kids/index.html');
const faces=v1.match(/@font-face\{[^}]*\}/g).filter(f=>/Lalezar|Vazir/.test(f)).join('\n');
const PIC=JSON.parse(kd.match(/const PIC=(\{.*?\});\n/)[1]);
const load=(p,names)=>new Function(rd(p+'/engine.js')+rd(p+'/art.js')+';return{'+names+'}')();
const a1=load(B+'/source','mapArt,chest'),a2=load(A+'/version-2/source','comic');
const chick=`<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M-300 152Q-60 160 0 150Q50 128 100 146T200 140Q300 150 500 140V280H-300Z" fill="#4f9a3c"/><path d="M-300 164Q-80 180 0 172Q60 150 120 168T200 164Q320 172 500 160V280H-300Z" fill="#3c7f2e"/><g fill="#ffe27a"><circle cx="24" cy="166" r="5"/><circle cx="176" cy="176" r="5"/><circle cx="160" cy="156" r="4"/></g><svg x="38" y="50" width="128" height="128" viewBox="0 0 32 32">${PIC['front-facing-baby-chick']}</svg><path d="M44 72Q100 46 158 72Q146 86 101 74Q56 86 44 72Z" fill="#7a5230"/><path d="M66 66Q66 22 101 26Q136 22 136 66Q101 52 66 66Z" fill="#9a6b3f"/><path d="M116 26Q136 30 136 66Q126 60 114 58Q122 42 116 26Z" fill="#7a5230"/><path d="M66 66Q101 48 136 66L135 56Q101 40 67 56Z" fill="#d4342c"/><path d="M150 168L160 142" stroke="#5a3420" stroke-width="9" stroke-linecap="round"/><circle cx="166" cy="120" r="23" fill="#dff6ff" fill-opacity=".8" stroke="#e0a935" stroke-width="7"/><path d="M154 116Q157 106 167 104" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>`;
const gold=`<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M-300 150Q100 122 500 150V280H-300Z" fill="#c9772f"/><g transform="translate(14 24) rotate(-6 80 60) scale(.142)"><path d="M-34-34H1234V834H-34Z" fill="#fff3d4"/>${a1.mapArt(0,4)}</g>${a1.chest(128,188,1.08,true)}</svg>`;
const file=`<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M18 40L30 22H92L104 40H186V200H18Z" fill="#a9803f"/><path d="M34 34H176V200H34Z" fill="#f3ead6"/><g transform="translate(35 38) scale(.69)">${a2.comic(0)}</g><path d="M10 160H190V200H10Z" fill="#cfa35a"/><path d="M10 160H190V166H10Z" fill="#e3bd78"/><g transform="rotate(-9 60 170)"><path d="M16 142H100V186H16Z" fill="#cfa35a" stroke="#a3150f" stroke-width="5"/><text x="58" y="176" text-anchor="middle" font-family="Lalezar" font-size="34" fill="#a3150f">سری</text></g></svg>`;
const logo=rd(__dirname+'/robot.svg').trim(),fav='data:image/svg+xml,'+encodeURIComponent(logo);
const G=[['g','https://xgameroboto-lgtm.github.io/karagah/joojeh/','۳ تا ۵','سال','جوجه‌کارآگاه','همراه مامان یا بابا، بدون خواندن و نوشتن',chick],
['y','https://xgameroboto-lgtm.github.io/karagah/ganjyab/','۵ تا ۱۰','سال','گنج‌یاب','نقشه، معما و یک گنج پنهان در خانه',gold],
['r','https://xgameroboto-lgtm.github.io/karagah/parvandeh/','۱۱','سال به بالا','پروندهٔ سری','پرونده‌های مرموز برای نوجوان‌ها و بزرگ‌ترها',file]];
const D='سنت را انتخاب کن تا بازی مناسب خودت باز شود: جوجه‌کارآگاه (۳ تا ۵)، گنج‌یاب (۵ تا ۱۰)، پروندهٔ سری (۱۱ به بالا).',U='https://xgameroboto-lgtm.github.io/karagah/';
fs.writeFileSync(out,`<!DOCTYPE html>
<html lang="fa" dir="rtl"><head><meta charset="utf-8"><title>چند سالته؟ | کارآگاه نقشهٔ گمشده</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#12283a">
<meta name="description" content="${D}"><meta property="og:type" content="website"><meta property="og:url" content="${U}"><meta property="og:title" content="چند سالته؟ بازی خودت را پیدا کن"><meta property="og:description" content="${D}"><meta property="og:image" content="${U}preview.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${fav}">
<!-- Fonts: Lalezar, Vazirmatn (SIL Open Font License 1.1). Chick: Fluent Emoji Flat (MIT, Microsoft Corporation) -->
<style>${faces}
*{box-sizing:border-box}body{margin:0;min-height:100vh;min-height:100dvh;color:#fff3d4;background:#12283a;font:500 17px/1.6 Vazir,Tahoma,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(12px,2.4vh,26px);padding:18px 16px;overflow-x:clip}
header{text-align:center}header small{display:block;font:400 clamp(17px,2.4vw,24px)/1.4 Lalezar,Vazir,sans-serif;color:#ffd98a}h1{margin:0;font:400 clamp(46px,9vw,92px)/1.1 Lalezar,Vazir,sans-serif;color:#fff;text-shadow:0 5px 0 #06131e}header p{margin:4px 0 0;font-weight:700}
nav{position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:28px;width:min(1080px,100%)}
nav:before{content:'';position:absolute;inset:50% -60px auto;border-top:7px dotted #ffd98a66}
nav a{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;text-decoration:none;color:#17131a;border:5px solid #06131e;border-radius:26px;overflow:hidden;box-shadow:0 10px 0 #06131e;transition:transform .15s,box-shadow .15s}
nav a:hover{transform:translateY(-6px);box-shadow:0 16px 0 #06131e}nav a:active{transform:translateY(7px);box-shadow:0 3px 0 #06131e}nav a:focus-visible{outline:5px solid #fff;outline-offset:4px}
.pic{width:100%;display:block;overflow:hidden}.pic svg{overflow:visible;display:block;width:100%;height:clamp(150px,34vh,290px)}
.tx{padding:8px 14px 18px;flex:1;width:100%}.tx b{display:block;font:400 clamp(36px,4.6vw,60px)/1.15 Lalezar,Vazir,sans-serif}.tx b span{font-size:.55em}.tx strong{display:block;font:400 clamp(24px,2.7vw,33px)/1.3 Lalezar,Vazir,sans-serif}.tx i{display:block;font-style:normal;font-size:15px;font-weight:600;text-wrap:balance}
.g .pic{background:#bfe8f2}.g .tx{background:#7fc65a}.y .pic{background:#3fa9b5}.y .tx{background:#ffd23f}.r .pic{background:#2a1a22}.r .tx{background:#a3231b;color:#fff3d4}
footer{font-size:15px;display:flex;align-items:center;gap:16px}.logo svg{display:block;width:76px;height:76px}footer a{color:#ffd98a;display:inline-block;padding:8px 6px}
@media(max-width:760px){nav{grid-template-columns:1fr;gap:18px}nav:before{inset:-20px auto -20px 50%;border:0;border-inline-start:7px dotted #ffd98a66}nav a{flex-direction:row;text-align:start;align-items:stretch}.pic{width:38%;flex:none;display:grid;align-items:end}.pic svg{height:auto;min-height:142px}.tx{padding:8px 16px 10px;display:flex;flex-direction:column;justify-content:center}}
@media(prefers-reduced-motion:reduce){nav a{transition:none}}
</style></head><body>
<header><small>کارآگاه نقشهٔ گمشده</small><h1>چند سالته؟</h1><p>بزن روی سن خودت تا بازی‌ات باز شود.</p></header>
<nav aria-label="انتخاب سن">${G.map(([c,u,n,s,t,d,p])=>`<a class="${c}" href="${u}"><span class="pic">${p}</span><span class="tx"><b>${n} <span>${s}</span></b><strong>${t}</strong><i>${d}</i></span></a>`).join('\n')}</nav>
<footer><span class="logo">${logo.replace('<svg ','<svg aria-hidden="true" ')}</span><div>هر سه بازی رایگان است و ثبت‌نام نمی‌خواهد.<br>کانال گیم ربوتو: <a href="https://t.me/GameRoboto1">تلگرام</a> <a href="https://ble.ir/gameroboto">بله</a></div></footer>
</body></html>`);
