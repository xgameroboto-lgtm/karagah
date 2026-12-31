"""ساخت فایل نهایی: python3 -I build.py <آدرس آنلاین> <پوشهٔ فونت‌ها> <خروجی> [نشانی حافظهٔ آنلاین]"""
import re,base64,sys,os,glob
here=os.path.dirname(os.path.abspath(__file__));url,fd,out=sys.argv[1:4];NETU=(sys.argv+[''])[4]
AR='U+0600-06FF,U+200C-200E,U+2010-2011,U+FB50-FDFF,U+FE70-FEFC';LA='U+0000-00FF,U+2000-200B,U+2018-2026'
FONTS=[('Katibeh','katibeh',400),('Lalezar','lalezar',400),('Changa','changa',800),('ReemKufi','reem-kufi',700),('Markazi','markazi-text',700),('Mirza','mirza',700),('ElMessiri','el-messiri',700),('Handjet','handjet',600),('Marhey','marhey',700),('Gulzar','gulzar',400),('ArefRuqaa','aref-ruqaa',700),('Lemonada','lemonada',700)]
faces=''
def add(n,path,w,u):
  global faces
  b=base64.b64encode(open(path,'rb').read()).decode();faces+="@font-face{font-family:%s;font-weight:%s;src:url(data:font/woff2;base64,%s) format('woff2');unicode-range:%s}\n"%(n,w,b,u)
for s,u in(('arabic',AR),('latin',LA)):
  add('Vazir',glob.glob(fd+'/vazir-var/vazirmatn-%s-wght-normal.woff2'%s)[0],'100 900',u)
for n,p,w in FONTS:add(n,glob.glob(fd+'/fontsource-%s-6.0.0.tgz/package/files/%s-arabic-%d-normal.woff2'%(p,p,w))[0],'400 900',AR)
r=lambda f:open(os.path.join(here,f),encoding='utf8').read()
JS=['engine.js','art.js','geo.js','bank1.js','bank2.js','places.js','engine2.js','special.js','crime.js','icons.js','spots.js','props.js','themes.js','desk.js','tg.js','net.js','guide.js','path.js','app.js']
html='''<!DOCTYPE html>
<html lang="fa" dir="rtl"><head><meta charset="utf-8"><title>پروندهٔ سری | کارآگاه نقشهٔ گمشده</title>
<meta property="og:title" content="پروندهٔ سری، ۱۱ سال به بالا"><meta property="og:description" content="بازی کارآگاهی و معمایی برای نوجوان‌ها و بزرگ‌ترها، ۱۱ سال به بالا. رایگان و بدون ثبت‌نام.">
<meta name="claude:search" content="A Persian, right-to-left treasure hunt game for families. One player builds a mission: a place (home, garden, school, office, amusement park or a custom place), hiding spots, one of ten illustrated themes or three classic worlds, puzzles, a printable cut-up map and a secret message. The other opens the mission link, answers theme questions, solves puzzles, enters codes found on paper pieces and completes the map. Also solo practice, a puzzle of the day, badges and a notebook. Detective game, scavenger hunt, escape room.">
<meta name="author" content="azm.molaie@gmail.com">
<!-- برنامه‌نویسی و پشتیبانی کد: azm.molaie@gmail.com -->
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%22-12 -12 784 784%22%3E%3Cdefs%3E%3CclipPath id=%22rc%22%3E%3Ccircle cx=%22380%22 cy=%22380%22 r=%22308%22/%3E%3C/clipPath%3E%3CclipPath id=%22rh%22%3E%3Cellipse cx=%22378%22 cy=%22311%22 rx=%22281%22 ry=%22193%22/%3E%3C/clipPath%3E%3CclipPath id=%22rv%22%3E%3Cpath d=%22M138 312C138 246 186 230 290 230H466C570 230 617 250 617 312C617 376 570 395 466 395H290C186 395 138 378 138 312Z%22/%3E%3C/clipPath%3E%3C/defs%3E%3Ccircle cx=%22380%22 cy=%22380%22 r=%22392%22 fill=%22%23fff%22/%3E%3Ccircle cx=%22380%22 cy=%22380%22 r=%22374%22 fill=%22none%22 stroke=%22%23ffe254%22 stroke-width=%2212%22/%3E%3Ccircle cx=%22380%22 cy=%22380%22 r=%22339%22 fill=%22none%22 stroke=%22%23ffe254%22 stroke-width=%2223%22/%3E%3Ccircle cx=%22380%22 cy=%22380%22 r=%22308%22 fill=%22%23ffe254%22/%3E%3Cg clip-path=%22url(%23rc)%22 stroke=%22%232b5592%22 stroke-width=%2211%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M256 484C206 520 158 566 128 640L190 720H570L632 640C602 566 550 520 500 484Z%22 fill=%22%2362a4e0%22/%3E%3Cpath d=%22M268 490C236 540 216 610 212 720H548C544 610 522 540 488 490Z%22 fill=%22%23abd0e4%22/%3E%3Cpath d=%22M470 490C500 545 520 620 524 720H548C544 610 522 540 488 490Z%22 fill=%22%2394bfda%22 stroke=%22none%22/%3E%3Cpath d=%22M488 490C522 540 544 610 548 720%22 fill=%22none%22/%3E%3C/g%3E%3Cellipse cx=%22378%22 cy=%22311%22 rx=%22281%22 ry=%22193%22 fill=%22%2362a4e0%22/%3E%3Cg clip-path=%22url(%23rh)%22%3E%3Cpath d=%22M470 118C600 170 640 270 618 350C596 430 540 470 440 510H680V118Z%22 fill=%22%235797d4%22/%3E%3C/g%3E%3Cellipse cx=%22378%22 cy=%22311%22 rx=%22281%22 ry=%22193%22 fill=%22none%22 stroke=%22%232b5592%22 stroke-width=%2211%22/%3E%3Cpath d=%22M138 312C138 246 186 230 290 230H466C570 230 617 250 617 312C617 376 570 395 466 395H290C186 395 138 378 138 312Z%22 fill=%22%23abd0e4%22/%3E%3Cg clip-path=%22url(%23rv)%22%3E%3Cpath d=%22M560 230C616 270 616 350 560 395H630V230Z%22 fill=%22%239cc5de%22/%3E%3C/g%3E%3Cpath d=%22M138 312C138 246 186 230 290 230H466C570 230 617 250 617 312C617 376 570 395 466 395H290C186 395 138 378 138 312Z%22 fill=%22none%22 stroke=%22%232b5592%22 stroke-width=%2211%22/%3E%3Cpath d=%22M234 330C234 277 313 277 313 330M442 330C442 277 521 277 521 330%22 fill=%22none%22 stroke=%22%232b5592%22 stroke-width=%2211%22 stroke-linecap=%22round%22/%3E%3C/svg%3E">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#4a2f1e">
<!-- Fonts (SIL Open Font License 1.1): Vazirmatn, Katibeh, Lalezar, Changa, Reem Kufi, Markazi Text, Mirza, El Messiri, Handjet, Marhey, Gulzar, Aref Ruqaa, Lemonada. Map outlines: Natural Earth (public domain). -->
<style id="css">'''+faces+re.sub(r'/\*.*?\*/','',r('style.css')+r('themes.css')+r('guide.css')+r('tg.css')+r('net.css')+r('path.css'),flags=re.S)+'''</style></head><body data-t="core" data-on="desk">
<div id="bg"></div><div id="top"></div><main id="app"></main><div id="nosave" hidden>در این مرورگر پیشرفت ذخیره نمی‌شود. بازی کار می‌کند، ولی صفحه را نبند.</div>
<div id="print"></div><canvas id="fx" hidden></canvas><dialog id="dlg"></dialog><div id="toast" role="status"></div>
<script>{
'''+''.join(r(f) for f in JS).replace('__ONLINE__',url).replace('__NET__',NETU)+'''
}</script></body></html>'''
open(out,'w',encoding='utf8').write(html);print(len(html))
