import re
A="/home/user/Localtutors-page/boureg-site/assets/"
dark=open(A+"boureg-logo.svg").read()          # ink words, rust house
rev=open(A+"boureg-logo-reversed.svg").read()
light=rev.replace('<rect width="374" height="96" fill="#1E2320"></rect>','')   # bone words, rust house
def logo(svg, house=None):
    s=re.sub(r' width="1122" height="288"','',svg)
    if house: s=s.replace('fill="#B4472A" stroke="#B4472A"',f'fill="{house}" stroke="{house}"')
    return s
RULER='<svg class="ruler" viewBox="0 0 1260 60" preserveAspectRatio="xMinYMid slice"><rect width="1260" height="60" fill="#E2A03F"/><rect width="18" height="60" fill="#1E2320"/><g stroke="#1E2320" stroke-width="2">'+"".join(f'<path d="M{24+20*i} 0v{30 if i%10==0 else 20 if i%5==0 else 12}"/>' for i in range(61))+'</g><g fill="#1E2320" font-family="Archivo" font-weight="800" font-size="20">'+"".join(f'<text x="{29+200*i}" y="46">{i} m</text>' for i in range(7))+'</g></svg>'

cards = [
# 1 sand, morning window
f'''<section class="card c1" id="q1">
  <span class="tape">Vir elke vrou</span>
  <svg class="art win" viewBox="0 0 220 220" fill="none" stroke="#1E2320" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><circle cx="150" cy="78" r="30" fill="#E2A03F" stroke="none"/><rect x="30" y="20" width="160" height="180" rx="6"/><path d="M110 20v180M30 110h160"/><path d="M30 20c30 40 30 120 8 180M190 20c-30 40-30 120-8 180" stroke="#B4472A"/><path d="M14 200h192"/></svg>
  <h1>Elke vrou verdien 'n huis waarin sy <em>graag wakker word.</em></h1>
  <footer>{logo(dark)}<p>Ervare vakmanne. Reg gebou.</p></footer>
</section>''',
# 2 rust, dreams built
f'''<section class="card c2" id="q2">
  <span class="tape tape--light">Bou reg</span>
  <h1>Drome word nie gekoop nie.<br><em>Hulle word gebou.</em></h1>
  <div class="ruler-band">{RULER}</div>
  <footer>{logo(light, "#1E2320")}<p>Ervare vakmanne. Reg gebou.</p></footer>
</section>''',
# 3 olive, your turn
f'''<section class="card c3" id="q3">
  <span class="tape tape--sun">Jy ook</span>
  <h1>Jy maak almal se drome waar. Wanneer is dit <em>jou beurt?</em></h1>
  <svg class="art kitchen" viewBox="0 0 400 200" fill="none" stroke="#FFFBF4" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="10" width="380" height="56" rx="4"/><path d="M137 10v56M264 10v56"/><rect x="10" y="110" width="380" height="80" rx="4"/><path d="M0 110h400M137 110v80M264 110v80M115 135v22M159 135v22M286 135v22"/></svg>
  <footer>{logo(light)}<p>Ervare vakmanne. Reg gebou.</p></footer>
</section>''',
# 4 bone, note card
f'''<section class="card c4" id="q4">
  <div class="note">
    <span class="tape">Onthou</span>
    <h1>'n Mooi huis is nie 'n&nbsp;luukse nie. Dis waar <em>jou lewe</em> gebeur.</h1>
    <svg class="scribble" viewBox="0 0 400 30" fill="none" stroke="#B4472A" stroke-width="7" stroke-linecap="round"><path d="M6 20c60-14 120-14 190-6s140 4 198-8"/></svg>
  </div>
  <svg class="art mug" viewBox="0 0 200 200" fill="none" stroke="#1E2320" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M40 90h96v50c0 22-18 40-40 40h-16c-22 0-40-18-40-40z" fill="#E2A03F"/><path d="M136 104h12c12 0 20 8 20 18s-8 18-20 18h-12"/><path d="M70 70c-8-12 8-18 0-34M100 70c-8-12 8-18 0-34" stroke="#B4472A"/></svg>
  <footer>{logo(dark)}<p>Ervare vakmanne. Reg gebou.</p></footer>
</section>''',
# 5 ink, filled with love
f'''<section class="card c5" id="q5">
  <svg class="art house" viewBox="0 0 220 200" fill="none" stroke="#FFFBF4" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M110 16l90 70v100H20V86z"/><path d="M110 150c-30-20-44-34-44-52 0-12 9-21 21-21 10 0 17 6 23 14 6-8 13-14 23-14 12 0 21 9 21 21 0 18-14 32-44 52z" fill="#B4472A" stroke="#B4472A"/></svg>
  <h1>Jy het jou huis met liefde gevul. Nou verdien dit om ook <em>mooi te wees.</em></h1>
  <footer>{logo(light)}<p>Ervare vakmanne. Reg gebou.</p></footer>
</section>''',
]
css = '''
:root{--rust:#B4472A;--rust-deep:#8E3720;--sun:#E2A03F;--ink:#1E2320;--muted:#5C5A52;--sand:#F3EADC;--bone:#FFFBF4;--line:#E0D3BF;--olive:#55613F}
*{box-sizing:border-box;margin:0}
body{background:#999;display:grid;gap:40px;padding:40px;font-family:"Public Sans",sans-serif}
.card{position:relative;width:1080px;height:1350px;padding:96px 88px;overflow:hidden;display:flex;flex-direction:column}
h1{font-family:"Archivo",sans-serif;font-weight:800;font-stretch:112%;letter-spacing:-0.025em;font-size:92px;line-height:1.04;text-wrap:balance}
h1 em{font-style:normal}
.tape{align-self:flex-start;display:inline-block;padding:12px 22px;background:var(--ink);color:var(--bone);font-weight:700;font-size:28px;letter-spacing:.16em;text-transform:uppercase;transform:rotate(-2deg)}
.tape--light{background:var(--bone);color:var(--rust-deep)}
.tape--sun{background:var(--sun);color:var(--ink)}
footer{margin-top:auto;display:flex;align-items:center;justify-content:space-between;gap:24px}
footer svg{width:300px;height:auto}
footer p{font-size:28px;font-weight:600}
/* 1 */
.c1{background:var(--sand);color:var(--ink)}
.c1 h1{margin-top:56px;font-size:104px}
.c1 h1 em{color:var(--rust)}
.c1 .win{position:absolute;right:72px;top:72px;width:230px;transform:rotate(3deg)}
.c1 .tape{margin-bottom:0}
.c1 h1{margin:auto 0}
.c1 footer{margin-top:0}
.c1 footer p{color:var(--muted)}
/* 2 */
.c2{background:var(--rust);color:var(--bone)}
.c2 h1{margin-top:120px;font-size:116px}
.c2 h1 em{color:var(--ink)}
.c2 .ruler-band{width:1300px;margin:96px 0 0 -110px;transform:rotate(-3deg)}
.c2 .ruler{width:100%;height:96px}
.c2 footer p{color:var(--bone)}
/* 3 */
.c3{background:var(--olive);color:var(--bone)}
.c3 h1{margin-top:72px;font-size:100px}
.c3 h1 em{color:var(--sun)}
.c3 .kitchen{width:100%;margin-top:auto;margin-bottom:72px;opacity:.95}
.c3 footer{margin-top:0}
/* 4 */
.c4{background:var(--bone);color:var(--ink)}
.c4 .note{position:relative;margin-top:40px;padding:110px 72px 80px;background:var(--sand);border-radius:6px;transform:rotate(-1.5deg);box-shadow:0 30px 60px rgba(30,35,32,.12)}
.c4 .note .tape{position:absolute;top:-24px;left:50%;transform:translateX(-50%) rotate(2deg)}
.c4 h1{font-size:94px}
.c4 h1 em{color:var(--rust)}
.c4 .scribble{width:440px;margin-top:6px}
.c4 .mug{position:absolute;right:80px;bottom:200px;width:200px;transform:rotate(-6deg)}
.c4 footer p{color:var(--muted)}
/* 5 */
.c5{background:var(--ink);color:var(--bone)}
.c5 .house{width:220px;margin-top:8px}
.c5 h1{margin:auto 0;font-size:104px}
.c5 footer{margin-top:0}
.c5 h1 em{color:var(--sun)}
.c5 footer p{color:#C9C4B8}
'''
html=f'''<!doctype html><html lang="af"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,800&family=Public+Sans:wght@600;700&display=swap" rel="stylesheet">
<style>{css}</style></head><body>{"".join(cards)}</body></html>'''
open("/tmp/claude-0/-home-user-Localtutors-page/77daf5ca-b505-560b-9b9a-0587ad2d1989/scratchpad/quotes/cards.html","w").write(html)
