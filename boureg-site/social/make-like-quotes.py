import re
A="/home/user/Localtutors-page/boureg-site/assets/"
mark=open(A+"boureg-mark.svg").read()
mark=re.sub(r'#B4472A','var(--mk)',mark)
mark=re.sub(r' width="\d+" height="\d+"','',mark,count=1)
Q = [
 # id, bg, text colour, accent, quote (accent wrapped in<br><em>), small line
 ("1","#F3EADC","#1E2320","#B4472A","Huis is nie 'n plek nie.<br><em>Dis 'n gevoel.</em>"),
 ("2","#B4472A","#FFFBF4","#F3C98A","Elke vrou verdien 'n huis wat haar<br><em>gelukkig maak.</em>"),
 ("3","#FFFBF4","#1E2320","#B4472A","My droom is nie 'n groot huis nie.<br><em>Net genoeg kasplek.</em>"),
 ("4","#55613F","#FFFBF4","#E2A03F","Geluk is om by die huis te kom en te weet:<br><em>dis myne.</em>"),
 ("5","#1E2320","#FFFBF4","#E2A03F","'n Skoon kombuis en 'n stil huis.<br><em>Meer vra 'n ma&nbsp;nie.</em>"),
]
cards=""
for i,bg,fg,ac,q in Q:
    q=q.replace("'n ","'n&nbsp;")
    cards+=f'''<section class="card" id="l{i}" style="--bg:{bg};--fg:{fg};--ac:{ac};--mk:{'#1E2320' if i=='2' else '#B4472A'}">
  <span class="qm" aria-hidden="true">&ldquo;</span>
  <h1>{q}</h1>
  <span class="rule"></span>
  <p class="by">{mark}<span>BouReg</span></p>
</section>'''
css='''*{box-sizing:border-box;margin:0}
body{background:#999;display:grid;gap:40px;padding:40px}
.card{width:1080px;height:1350px;padding:120px 110px;background:var(--bg);color:var(--fg);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;position:relative}
.qm{font-family:"Archivo",sans-serif;font-weight:800;font-size:300px;line-height:.6;height:150px;color:var(--ac)}
h1{margin-top:40px;font-family:"Archivo",sans-serif;font-weight:700;font-stretch:108%;letter-spacing:-0.02em;font-size:104px;line-height:1.1;text-wrap:balance}
h1 em{font-style:normal;color:var(--ac)}
.rule{display:block;width:96px;height:6px;border-radius:3px;background:var(--ac);margin-top:64px}
.by{position:absolute;bottom:80px;left:0;right:0;display:flex;align-items:center;justify-content:center;gap:14px;font-family:"Public Sans",sans-serif;font-weight:700;font-size:30px;letter-spacing:.04em;opacity:.85}
.by svg{width:40px;height:40px}
'''
html=f'''<!doctype html><html lang="af"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,600..800&family=Public+Sans:wght@700&display=swap" rel="stylesheet">
<style>{css}</style></head><body>{cards}</body></html>'''
open("/tmp/claude-0/-home-user-Localtutors-page/77daf5ca-b505-560b-9b9a-0587ad2d1989/scratchpad/quotes/likes.html","w").write(html)
