import json,re,shutil,os,html
BRAND="Forma";DOMAIN="https://www.forma.lt";EMAIL="labas@forma.lt";PHONE="+370 612 34567";ADDR="Gedimino pr. 12, Vilnius"
SRC=os.path.dirname(os.path.abspath(__file__));OUT=os.path.dirname(SRC)
D=json.load(open(SRC+"/data.json",encoding="utf-8"));P=D["projects"]
FULL={'1600210491369': 'e753d80a41f3', '1618220179428': '22790b461013', '1600573472591': 'ee6b68d14c68', '1600566752355': '35792bedcfea', '1580489944761': '15a19d654956', '1500648767791': '00dcc994a43e'}
U=lambda i,w=1200:f"https://images.unsplash.com/photo-{i}-{FULL[i]}?auto=format&fit=crop&w={w}&q=80"
NAV=[("projektai.html","Projektai"),("paslaugos.html","Paslaugos"),("kainos.html","Kainos"),("apie.html","Apie mus"),("kontaktai.html","Kontaktai")]
FONT="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Fraunces:ital,opsz,wght@0,9..144,400;1,9..144,400&display=swap"
def page(f,title,desc,body,cur=None,extra="",index=True):
    nav="".join(f'<a href="{h}"'+(' aria-current="page"' if h==f else "")+f">{t}</a>" for h,t in NAV)
    ft="".join(f'<a href="{h}">{t}</a>' for h,t in NAV)
    return f'''<!doctype html><html lang="lt"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(title)}</title><meta name="description" content="{html.escape(desc)}">{"" if index else '<meta name="robots" content="noindex">'}
<link rel="canonical" href="{DOMAIN}/{'' if f=='index.html' else f}"><meta property="og:title" content="{html.escape(title)}"><meta property="og:description" content="{html.escape(desc)}"><meta property="og:locale" content="lt_LT"><meta property="og:image" content="{U('1600210491369',1200)}">
<link rel="icon" href="favicon.svg" type="image/svg+xml"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="{FONT}"><link rel="stylesheet" href="style.css"></head>
<body><a class="skip" href="#main">Pereiti prie turinio</a>
<header class="hd"><div class="wrap"><a class="logo" href="index.html" aria-label="{BRAND} – pradžia">{BRAND.lower()}<i>.</i></a>
<button class="menu" aria-expanded="false" aria-controls="nav">Meniu</button><nav class="nav" id="nav" aria-label="Pagrindinė navigacija">{nav}<a class="btn" href="kontaktai.html#forma">Konsultacija</a></nav></div></header>
<main id="main">{body}</main>
<footer class="ft"><div class="wrap"><div class="g"><div><a class="logo" href="index.html">{BRAND.lower()}<i>.</i></a><p>Erdvės, kuriose gera gyventi.</p></div>
<div><h3>Svetainė</h3>{ft}</div><div><h3>Kontaktai</h3><a href="mailto:{EMAIL}">{EMAIL}</a><a href="tel:{PHONE.replace(' ','')}">{PHONE}</a><span>{ADDR}<br>I–V 9.00–18.00</span></div>
<div><h3>Informacija</h3><a href="privacy.html">Privatumo politika</a><a href="assets/naujakurio-gidas.pdf" download>Naujakurio gidas (PDF)</a></div></div>
<small>© 2026 {BRAND} interjero dizaino studija</small></div></footer>{extra}<script src="site.js" defer></script></body></html>'''
def img(u,alt,w=1200,h=900,lazy=True):return f'<img src="{u}" alt="{html.escape(alt)}" width="{w}" height="{h}"'+(' loading="lazy"' if lazy else ' fetchpriority="high"')+">"
def cat(p):return "butas" if p["category"].startswith("Butas") else "namas" if p["category"].startswith("Namas") else "komercinis"
def head(k,t,l):return f'<div class="wrap pagehead"><p class="kick">{k}</p><h1>{t}</h1><p class="lead">{l}</p></div>'
def cta(t="Papasakokite apie savo erdvę",s="Pirmas pokalbis – nemokamas ir be įsipareigojimų."):return f'<section class="sec band"><div class="wrap" style="text-align:center"><h2>{t}</h2><p class="lead" style="margin-inline:auto">{s}</p><div class="acts" style="justify-content:center"><a class="btn lt" href="kontaktai.html#forma">Susisiekti →</a></div></div></section>'
SV=[("full","Pilnas interjero projektavimas","Vientisa koncepcija, kurioje suderiname poreikius, erdvės galimybes ir estetiką."),("technical","Techninis projektas","Brėžiniai ir specifikacijos, kad rangovai galėtų tiksliai įgyvendinti koncepciją."),("supervision","Autorinė priežiūra","Vizitai objekte ir sprendimų derinimas, kad idėja būtų įgyvendinta tiksliai."),("consultation","Konsultacija","Tikslingas susitikimas, kai reikia profesionalaus žvilgsnio į planą, spalvas ar sprendimą.")]
ST=[("Susipažinimas","Kalbamės apie jūsų kasdienybę, norus ir tai, kaip erdvė turi jaustis."),("Koncepcija ir 3D","Kuriame kryptį, planus ir vizualizacijas, kad namus pamatytumėte iš anksto."),("Brėžiniai","Paruošiame aiškią dokumentaciją sklandžiam įgyvendinimui."),("Realizacija","Esame šalia nuo tinkamų meistrų iki paskutinio akcento.")]
steps=lambda:'<div class="steps">'+"".join(f"<div><h3>{a}</h3><p class='mut'>{b}</p></div>" for a,b in ST)+"</div>"
rows=lambda:'<div class="rows">'+"".join(f'<a class="row" href="kontaktai.html?paslauga={k}#forma"><span class="n">0{i+1}</span><h3>{t}</h3><span class="d mut">{d}</span><span class="ar" aria-hidden="true">→</span></a>' for i,(k,t,d) in enumerate(SV))+"</div>"
pages={}
# INDEX
feat="".join(f'<a class="pc" href="projektai.html#{i}"><div class="im">{img(p["images"][0][0].split("&w=")[0]+"&w=1000&q=80",p["images"][0][1],1000,750)}</div><small>{p["category"]} · {p["area"]}</small><h3>{p["title"]}</h3></a>' for i,p in list(enumerate(P))[:3])
pages["index.html"]=page("index.html",f"{BRAND} — interjero dizaino studija Vilniuje","Interjero dizaino studija Vilniuje: gyvenamosios ir komercinės erdvės nuo idėjos iki įgyvendinimo.",f'''
<div class="wrap hero"><div><p class="kick">Interjero dizaino studija · Vilnius</p><h1>Kuriame erdves, kuriose <em>gera gyventi.</em></h1><p class="lead">Jūsų istorija, paversta namais. Apgalvoti interjerai, kuriuose dera estetika, ramybė ir kasdienis patogumas.</p>
<div class="acts"><a class="btn" href="projektai.html">Peržiūrėti darbus</a><a class="btn ghost" href="kontaktai.html#forma">Gauti konsultaciją</a></div></div>{img(U("1600210491369",1000),"Saulės apšviesta svetainė su ąžuolo baldais ir šiltu tekstilės derinimu",1000,1250,False)}</div>
<section class="sec alt"><div class="wrap"><p class="kick">Atrinkti darbai</p><h2>Erdvės su <em>charakteriu.</em></h2><div class="feat">{feat}</div><div class="acts"><a class="btn ghost" href="projektai.html">Visi projektai →</a></div></div></section>
<section class="sec"><div class="wrap"><p class="kick">Paslaugos</p><h2>Nuo minties iki <em>namų.</em></h2>{rows()}</div></section>
<section class="sec band"><div class="wrap split"><div><p class="kick">Kaip dirbame</p><h2>Gera erdvė prasideda nuo <em>gero pokalbio.</em></h2><p class="lead">Keturi aiškūs žingsniai, be skubėjimo ir netikėtų eilučių.</p><a class="btn lt" href="paslaugos.html#procesas">Visas procesas →</a></div>{img(U("1618220179428",1000),"Šiltų medžiagų ir tekstilės pavyzdžiai",1000,800)}</div></section>
'''+cta())
# PROJECTS
cards=""
for i,p in enumerate(P):
    g="".join(img(u.split("&w=")[0]+"&w=500&q=75",a,500,500) for u,a in p["images"][1:4])
    cards+=f'''<article class="pcard" id="{i}" data-cat="{cat(p)}">{img(p["images"][0][0],p["images"][0][1],1200,900)}<p class="meta" style="margin:.9rem 0 0">{p["category"]} · {p["year"]}</p><h3>{p["title"]} <span class="mut" style="font-size:1rem">· {p["area"]}, {p["city"]}</span></h3><p class="mut">{p["description"]}</p>
<details><summary>Apie projektą</summary><div class="dt"><dl><dt>Iššūkis</dt><dd>{p["challenge"]}</dd><dt>Sprendimai</dt><dd>{p["solutions"]}</dd><dt>Medžiagos</dt><dd>{p["materials"]}</dd><dt>Biudžetas</dt><dd>{p["budget"]} <span class="mut">(orientacinis)</span></dd></dl><div class="gal">{g}</div><div class="acts"><a class="btn ghost" href="kontaktai.html#forma">Panašaus projekto noriu →</a></div></div></details></article>'''
n=lambda c:sum(cat(p)==c for p in P)
pages["projektai.html"]=page("projektai.html",f"Projektai — {BRAND}","Atrinkti interjero projektai: butai, namai ir komercinės erdvės.",head("Projektai","Erdvės su <em>charakteriu.</em>","Kiekvienas projektas prasideda nuo pokalbio ir kuriamas galvojant apie tai, kas svarbu jums.")+f'''<section class="wrap" style="padding-bottom:5rem"><ul class="chips" aria-label="Filtruoti projektus"><li><button class="chip" data-f="all" aria-pressed="true">Visi ({len(P)})</button></li><li><button class="chip" data-f="butas" aria-pressed="false">Butai ({n("butas")})</button></li><li><button class="chip" data-f="namas" aria-pressed="false">Namai ({n("namas")})</button></li><li><button class="chip" data-f="komercinis" aria-pressed="false">Komercinės ({n("komercinis")})</button></li></ul><div class="pgrid">{cards}</div></section>'''+cta())
# SERVICES
PK=[("full","Pilnas projektas",["Erdvės planavimas","Koncepcija ir 3D","Techninių brėžinių paketas","Medžiagų ir baldų atranka"]),("technical","Techninis projektas",["Matmenų ir baldų planai","Elektros ir apšvietimo planai","Sienų išklotinės","Medžiagų specifikacijos"]),("supervision","Autorinė priežiūra",["Reguliarūs vizitai objekte","Derinimas su rangovais","Medžiagų peržiūra","Klausimų koordinavimas"]),("consultation","Konsultacija",["Nuotolinis arba gyvas pokalbis","Atsakymai į svarbiausius klausimus","Idėjos ir rekomendacijos","Tolesnių žingsnių planas"])]
pk="".join(f'<div><h3>{t}</h3><ul>{"".join(f"<li>{x}</li>" for x in l)}</ul><a class="btn ghost" href="kontaktai.html?paslauga={k}#forma">Pateikti užklausą</a></div>' for k,t,l in PK)
pages["paslaugos.html"]=page("paslaugos.html",f"Paslaugos — {BRAND}","Pilnas ir techninis interjero projektas, autorinė priežiūra, konsultacijos ir sprendimai verslui.",head("Paslaugos","Pasirinkite savo <em>kelią.</em>","Galite rinktis visą kelią arba tik vieną paslaugą – apimtį aptariame po trumpo pokalbio.")+f'''<section class="wrap" style="padding-bottom:5rem">{rows()}</section>
<section class="sec alt"><div class="wrap"><p class="kick">Paketai</p><h2>Kas įeina į <em>kiekvieną.</em></h2><div class="pk">{pk}</div></div></section>
<section class="sec band" id="verslui"><div class="wrap split"><div><p class="kick">Verslui</p><h2>Erdvės, kurios kuria <em>vertę.</em></h2><p class="lead">Dirbame su NT vystytojais, biurais, restoranais ir apgyvendinimo projektais – nuo bandomojo buto iki viso objekto koncepcijos.</p><a class="btn lt" href="kontaktai.html?tipas=commercial#forma">Aptarkime bendradarbiavimą →</a></div>{img(U("1600573472591",1000),"Natūralių medžiagų ir tekstilės derinys komercinei erdvei",1000,800)}</div></section>
<section class="sec" id="procesas"><div class="wrap"><p class="kick">Procesas</p><h2>Keturi žingsniai iki <em>namų.</em></h2>{steps()}</div></section>'''+cta())
# PRICING
FQ=[("Kiek trunka interjero projektavimas?","Trukmė priklauso nuo ploto, apimties ir sprendimų derinimo. Terminą aptariame po pirmo pokalbio."),("Nuo ko pradėti, jei neturiu vizijos?","Aiški vizija nebūtina. Pradėsime nuo pokalbio apie jūsų kasdienybę, poreikius ir erdvę."),("Ar dirbate ne tik Vilniuje?","Projektus įgyvendiname Vilniuje ir kituose Lietuvos miestuose; dalis etapų gali vykti nuotoliniu būdu."),("Ar padedate parinkti rangovus?","Galime įtraukti autorinę priežiūrą ir bendradarbiauti su rangovais. Apimtis sutariama atskirai."),("Ar galiu užsisakyti tik vieną paslaugą?","Taip: konsultaciją, techninį projektą, 3D vizualizacijas ar autorinę priežiūrą."),("Kaip tvarkomi mano duomenys?","Naudojame juos tik atsakyti į užklausą. Plačiau – privatumo politikoje.")]
fq="".join(f"<details><summary>{q}</summary><p>{a}</p></details>" for q,a in FQ)
opt=lambda l:"".join(f'<option value="{v}">{t}</option>' for v,t in l)
rates=json.dumps(D["rates"])
pages["kainos.html"]=page("kainos.html",f"Kainos — {BRAND}","Orientacinė interjero projekto kainos skaičiuoklė pagal objekto tipą, paslaugą ir plotą.",head("Kainos","Sužinokime, ko reikia <em>jūsų erdvei.</em>","Pasirinkite parametrus – iškart pamatysite orientacinį intervalą.")+f'''<section class="wrap" style="padding-bottom:5rem"><div class="est"><form id="est" class="fg" novalidate><div><label for="type">Objekto tipas</label><select id="type" name="type"><option value="">Pasirinkite</option>{opt([("butas","Butas"),("house","Privatus namas"),("commercial","Komercinė erdvė")])}</select></div>
<div><label for="pack">Paslauga</label><select id="pack" name="pack"><option value="">Pasirinkite</option>{opt([(k,t) for k,t,_ in PK])}</select></div>
<div><label for="area">Plotas, m²</label><input id="area" name="area" type="number" min="1" max="10000" inputmode="numeric" placeholder="Pvz., 85"></div><div><label for="city">Miestas <span class="o">(nebūtina)</span></label><input id="city" name="city" autocomplete="address-level2" placeholder="Pvz., Vilnius"></div></form>
<div class="res" id="out" aria-live="polite"></div></div>
<div style="margin-top:5rem" class="faq"><h2>Dažni <em>klausimai.</em></h2>{fq}</div></section><script type="application/json" id="rates">{rates}</script>'''+cta())
# ABOUT
pages["apie.html"]=page("apie.html",f"Apie mus — {BRAND}","Interjero studija Vilniuje: ramios, funkcionalios erdvės iš natūralių medžiagų.",head("Apie studiją","Mažiau triukšmo. Daugiau <em>jausmo.</em>","Gražiausi namai nėra tie, kurie labiausiai stebina – tai namai, į kuriuos gera sugrįžti.")+f'''<section class="wrap" style="padding-bottom:5rem"><div class="split">{img(U("1600566752355",1000),"Studijos darbo aplinka su medžiagų pavyzdžiais",1000,800)}<div><p>Projektuojame ramias, funkcionalias ir jums artimas erdves – su natūraliomis medžiagomis, apgalvotomis detalėmis ir pagarba tam, kas jau yra.</p><div class="vals" style="margin-top:2rem"><div><h3>Tvarumas</h3><p class="mut">Pirmiausia saugome tai, kas kokybiška. Renkamės ilgaamžes, taisomas medžiagas ir vietos kūrėjus.</p></div><div><h3>Ergonomika</h3><p class="mut">Planuojame pagal kasdienius maršrutus, natūralią šviesą ir skirtingus gyvenimo etapus.</p></div></div></div></div></section>
<section class="sec alt"><div class="wrap"><p class="kick">Komanda</p><h2>Žmonės už <em>projektų.</em></h2><div class="team"><div>{img(U("1580489944761",500),"Rūta Jankauskaitė",500,625)}<h3>Rūta Jankauskaitė</h3><p class="mut">Interjero dizainerė · kūrybos vadovė</p></div><div>{img(U("1500648767791",500),"Mantas Petrauskas",500,625)}<h3>Mantas Petrauskas</h3><p class="mut">Architektas · techninių projektų vadovas</p></div></div></div></section>'''+cta())
# CONTACT
pages["kontaktai.html"]=page("kontaktai.html",f"Kontaktai — {BRAND}","Susisiekite su interjero dizaino studija Vilniuje: užklausos forma, el. paštas ir telefonas.",head("Kontaktai","Papasakokite apie <em>savo viziją.</em>","Atsakysime per dvi darbo dienas ir pakviesime pirmam pokalbiui.")+f'''<section class="wrap contact" style="padding-bottom:5rem" id="forma"><form id="cf" class="fg" novalidate><div><label for="vardas">Vardas</label><input id="vardas" name="vardas" required autocomplete="name"></div><div><label for="email">El. paštas</label><input id="email" name="email" type="email" required autocomplete="email"></div>
<div><label for="tipas">Projekto tipas</label><select id="tipas" name="tipas" required><option value="">Pasirinkite</option>{opt([(t,t) for t in ["Butas","Privatus namas","Komercinė erdvė","3D vizualizacijos","Konsultacija","Kita"]])}</select></div><div><label for="paslauga">Paslauga <span class="o">(nebūtina)</span></label><select id="paslauga" name="paslauga"><option value="">Dar nežinau</option>{opt([(t,t) for _,t,_ in PK])}</select></div>
<div><label for="plotas">Plotas, m² <span class="o">(nebūtina)</span></label><input id="plotas" name="plotas" type="number" min="1"></div><div><label for="miestas">Miestas <span class="o">(nebūtina)</span></label><input id="miestas" name="miestas"></div>
<div class="full"><label for="biudzetas">Biudžetas <span class="o">(nebūtina)</span></label><select id="biudzetas" name="biudzetas"><option value="">Dar nenusprendžiau</option>{opt([(t,t) for t in ["Iki 20 000 €","20 000–50 000 €","50 000–100 000 €","Daugiau nei 100 000 €"]])}</select></div>
<div class="full"><label for="ziniute">Žinutė</label><textarea id="ziniute" name="ziniute" required></textarea></div><input class="hp" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true">
<div class="full"><label class="chk"><input type="checkbox" name="consent" required><span>Sutinku, kad mano duomenys būtų naudojami atsakyti į užklausą. <a href="privacy.html">Privatumo politika</a></span></label></div><div class="full"><button class="btn" type="submit">Siųsti užklausą →</button><p class="st" id="st" role="status"></p></div></form>
<aside class="cinfo"><h3>El. paštas</h3><p><a href="mailto:{EMAIL}">{EMAIL}</a></p><h3>Telefonas</h3><p><a href="tel:{PHONE.replace(' ','')}">{PHONE}</a></p><h3>Studija</h3><p>{ADDR}<br>I–V 9.00–18.00</p><h3>Tiekėjams ir rangovams</h3><p><a href="mailto:partneriai@forma.lt">partneriai@forma.lt</a></p></aside></section>''')
# PRIVACY
pm=re.sub(r"<button.*?</button>","",open(SRC+"/privacy_main.html",encoding="utf-8").read(),flags=re.S).replace("index.html#kontaktai","kontaktai.html#forma")
pages["privacy.html"]=page("privacy.html",f"Privatumo politika — {BRAND}","Privatumo politika.",f'<div class="wrap sec"><div class="prose">{pm}</div></div>')
os.makedirs(OUT+"/assets",exist_ok=True)
for f,c in pages.items():open(f"{OUT}/{f}","w",encoding="utf-8").write(c)
open(OUT+"/robots.txt","w").write(f"User-agent: *\nAllow: /\n\nSitemap: {DOMAIN}/sitemap.xml\n")
open(OUT+"/sitemap.xml","w").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+"".join(f"<url><loc>{DOMAIN}/{'' if f=='index.html' else f}</loc></url>\n" for f in pages)+"</urlset>\n")
open(OUT+"/README.md","w",encoding="utf-8").write(f"""# {BRAND} svetainė (v2)
Statinė daugiapuslapė svetainė. Puslapiai generuojami: `python3 _src/build.py` (turinys ir šablonai – `build.py`, stilius – `style.css`, logika – `site.js`).

## Prieš publikavimą (TODO)
- Pakeisti pavyzdinius duomenis: studijos pavadinimas, kontaktai, adresas, komandos nariai ir nuotraukos, projektai ir nuotraukos (dabar Unsplash).
- Patvirtinti kainų tarifus (`rates` JSON `kainos.html` / `data.json`).
- Formos: `site.js` → `CFG.formEndpoint` (Formspree). Kol tuščia, forma atidaro el. pašto programą.
- Pritaikyti privatumo politiką tikram duomenų valdytojui. Jei pridėsite analitiką – pridėkite ir slapukų sutikimą.
- `DOMAIN` (`build.py`) – pakeisti į tikrą domeną.
- Neįtraukta: EN versija, blogas, parduotuvė, klientų portalas, stiliaus testas, pokalbių asistentas.
""")
print(list(pages))
