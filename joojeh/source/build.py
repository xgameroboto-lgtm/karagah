#!/usr/bin/env python3
"""ساخت فایل نهایی: python3 build.py <آدرس آنلاین> <پوشهٔ قلم‌ها> <icons.json بستهٔ @iconify-json/fluent-emoji-flat> <خروجی> [نشانی حافظهٔ آنلاین]"""
import base64,json,os,re,sys
online,F,icons,out=sys.argv[1:5];NETU=(sys.argv+[''])[5]
here=os.path.dirname(os.path.abspath(__file__))
r=lambda f:open(os.path.join(here,f),encoding='utf8').read()
b=lambda p:base64.b64encode(open(os.path.join(F,p),'rb').read()).decode()
L='x-fontsource-lalezar-5.3.1.tgz/package/files/lalezar-%s-400-normal.woff2'
W='x-fontsource-variable-vazirmatn-5.3.1.tgz/package/files/vazirmatn-%s-wght-normal.woff2'
AR='U+0600-06FF,U+200C-200E,U+2010-2011,U+FB50-FDFF,U+FE70-FEFC';LA='U+0000-00FF,U+2000-200B,U+2018-2026'
faces=''.join("@font-face{font-family:%s;font-weight:%s;src:url(data:font/woff2;base64,%s) format('woff2');unicode-range:%s}\n"%(n,w,b(p%s),u) for n,p,w in(('Lalezar',L,'400'),('Vazir',W,'100 900')) for s,u in(('arabic',AR),('latin',LA)))
J=json.load(open(icons,encoding='utf8'));A=J.get('aliases',{})
ids=re.findall(r"'([a-z0-9-]+)':'",re.search(r'const NAME=\{(.*?)\};',r('data.js'),re.S).group(1))
def body(i):
    k=i if i in J['icons'] else A[i]['parent']
    s=J['icons'][k]['body']
    return re.sub(r'(id="|url\(#|href="#)',lambda m:m.group(1)+'k'+i+'-',s)
pics='/* Fluent Emoji Flat, (c) Microsoft Corporation, MIT License: https://github.com/microsoft/fluentui-emoji */\nconst PIC='+json.dumps({i:body(i) for i in ids})+';\n'
html='''<!DOCTYPE html>
<html lang="fa" dir="rtl"><head><meta charset="utf-8"><title>جوجه‌کارآگاه | کارآگاه نقشهٔ گمشده</title>
<meta property="og:title" content="جوجه‌کارآگاه، ۳ تا ۵ سال"><meta property="og:description" content="بازی گنج‌یابی خانگی برای ۳ تا ۵ سال، همراه مامان یا بابا. رایگان و بدون ثبت‌نام.">
<meta name="description" content="بازی گنج‌یابی خانگی برای کودکان ۳ تا ۵ سال همراه والدین">
<meta name="author" content="azm.molaie@gmail.com">
<!-- برنامه‌نویسی و پشتیبانی کد: azm.molaie@gmail.com -->
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%22-12 -12 784 784%22%3E%3Cdefs%3E%3CclipPath id=%22rc%22%3E%3Ccircle cx=%22380%22 cy=%22380%22 r=%22308%22/%3E%3C/clipPath%3E%3CclipPath id=%22rh%22%3E%3Cellipse cx=%22378%22 cy=%22311%22 rx=%22281%22 ry=%22193%22/%3E%3C/clipPath%3E%3CclipPath id=%22rv%22%3E%3Cpath d=%22M138 312C138 246 186 230 290 230H466C570 230 617 250 617 312C617 376 570 395 466 395H290C186 395 138 378 138 312Z%22/%3E%3C/clipPath%3E%3C/defs%3E%3Ccircle cx=%22380%22 cy=%22380%22 r=%22392%22 fill=%22%23fff%22/%3E%3Ccircle cx=%22380%22 cy=%22380%22 r=%22374%22 fill=%22none%22 stroke=%22%23ffe254%22 stroke-width=%2212%22/%3E%3Ccircle cx=%22380%22 cy=%22380%22 r=%22339%22 fill=%22none%22 stroke=%22%23ffe254%22 stroke-width=%2223%22/%3E%3Ccircle cx=%22380%22 cy=%22380%22 r=%22308%22 fill=%22%23ffe254%22/%3E%3Cg clip-path=%22url(%23rc)%22 stroke=%22%232b5592%22 stroke-width=%2211%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M256 484C206 520 158 566 128 640L190 720H570L632 640C602 566 550 520 500 484Z%22 fill=%22%2362a4e0%22/%3E%3Cpath d=%22M268 490C236 540 216 610 212 720H548C544 610 522 540 488 490Z%22 fill=%22%23abd0e4%22/%3E%3Cpath d=%22M470 490C500 545 520 620 524 720H548C544 610 522 540 488 490Z%22 fill=%22%2394bfda%22 stroke=%22none%22/%3E%3Cpath d=%22M488 490C522 540 544 610 548 720%22 fill=%22none%22/%3E%3C/g%3E%3Cellipse cx=%22378%22 cy=%22311%22 rx=%22281%22 ry=%22193%22 fill=%22%2362a4e0%22/%3E%3Cg clip-path=%22url(%23rh)%22%3E%3Cpath d=%22M470 118C600 170 640 270 618 350C596 430 540 470 440 510H680V118Z%22 fill=%22%235797d4%22/%3E%3C/g%3E%3Cellipse cx=%22378%22 cy=%22311%22 rx=%22281%22 ry=%22193%22 fill=%22none%22 stroke=%22%232b5592%22 stroke-width=%2211%22/%3E%3Cpath d=%22M138 312C138 246 186 230 290 230H466C570 230 617 250 617 312C617 376 570 395 466 395H290C186 395 138 378 138 312Z%22 fill=%22%23abd0e4%22/%3E%3Cg clip-path=%22url(%23rv)%22%3E%3Cpath d=%22M560 230C616 270 616 350 560 395H630V230Z%22 fill=%22%239cc5de%22/%3E%3C/g%3E%3Cpath d=%22M138 312C138 246 186 230 290 230H466C570 230 617 250 617 312C617 376 570 395 466 395H290C186 395 138 378 138 312Z%22 fill=%22none%22 stroke=%22%232b5592%22 stroke-width=%2211%22/%3E%3Cpath d=%22M234 330C234 277 313 277 313 330M442 330C442 277 521 277 521 330%22 fill=%22none%22 stroke=%22%232b5592%22 stroke-width=%2211%22 stroke-linecap=%22round%22/%3E%3C/svg%3E">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#0a6c8f">
<!-- Fonts: Lalezar, Vazirmatn (SIL Open Font License 1.1). Pictures: Fluent Emoji Flat (MIT, Microsoft Corporation) -->
<style id="css">'''+faces+r('style.css')+r('tg.css')+r('kids.css')+r('net.css')+'''</style></head><body>
<div id="bg"></div><div id="top"><button id="mute"></button><button id="homeb"></button></div>
<main id="app"></main><div id="print"></div><canvas id="fx" hidden></canvas><div id="toast" role="status"></div><div id="dlg" role="dialog" aria-modal="true" hidden></div>
<script>{
'''+r('data.js')+pics+r('art.js')+r('tg.js')+r('net.js').replace('__NET__',NETU)+r('kids.js').replace('__ONLINE__',online)+'''
}</script></body></html>'''
open(out,'w',encoding='utf8').write(html);print(len(html))
