#!/usr/bin/env python3
"""One-page site in English (/), Spanish (/es/) and Farsi (/fa/).
Usage: python3 build.py preview|live  ->  dist-preview/ or dist-live/   (standard library only)"""
import os, sys, json, shutil, html
import boteh
from content import T, REVIEWS, NAV
from reserve_content import RS, RPATH, SLOTS
from menu_data import SECTIONS, DAILY, DAILY_PRICE

MODE = sys.argv[1] if len(sys.argv) > 1 else "preview"
assert MODE in ("preview", "live")
ROOT = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(ROOT, "dist-" + MODE)
SITE = "https://bahbahrestaurant.com"; NAME = "Bah Bah Persian Garden"; NAME_FA = "به‌به پرشین گاردن"
PHONE, TEL = "+51 914 674 782", "+51914674782"; WA = "https://wa.me/51914674782"; MAIL = "info@bahbahrestaurant.com"
STREET = "Calle Carmen Alto 197, San Blas"; LAT, LNG = -13.5143539, -71.9756642
MAPS = "https://www.google.com/maps?cid=6934862752419307179"
DIR = f"https://www.google.com/maps/dir/?api=1&destination={LAT},{LNG}"
EMBED = "https://www.google.com/maps?q=Bah+Bah+Persian+Garden+Cusco&output=embed"
SOCIAL = {"Instagram": "https://www.instagram.com/bahbahrestaurant/", "Facebook": "https://www.facebook.com/profile.php?id=61586695991792"}
PATH = {"en": "/", "es": "/es/", "fa": "/fa/"}
PHOTOS = ["garden", "table", "counter", "stairs", "door"]
SIZE = {"door": (896, 1195), "garden": (896, 1195), "table": (896, 1195), "counter": (896, 1195), "stairs": (896, 1195)}
e = html.escape

def img(n, alt, sizes, lazy=True, cls=""):
    w, h = SIZE[n]
    if n == "door": h = 1195
    load = 'loading="lazy"' if lazy else 'fetchpriority="high"'
    return (f'<img class="{cls}" src="/assets/img/{n}-896.webp" srcset="/assets/img/{n}-480.webp 480w, /assets/img/{n}-896.webp 896w" '
            f'sizes="{sizes}" width="{w}" height="{h}" alt="{e(alt)}" {load}>')

def item(it, ml):
    price, en, den, es, des = it
    n, d = (es, des) if ml == "es" else (en, den)
    return f'<li><div class="row"><h4>{e(n)}</h4><span class="price">S/ {price}</span></div>' + (f"<p>{e(d)}</p>" if d else "") + "</li>"

def book(lang):
    t = T[lang]; ml = "es" if lang == "es" else "en"; mt = T[ml]
    pages = [("cover", f'<div class="cover"><img src="/assets/img/logo-white.webp" alt="{NAME}" width="600" height="540" loading="lazy"><p>{mt["menu_h"]}</p></div>')]
    daily = "".join(f"<li><h4>{e(a)}</h4><p>{e(b)}</p></li>" for a, b in DAILY[ml])
    pages.append(("daily", f'<h3>{mt["daily"]}</h3><p class="big">S/ {DAILY_PRICE}</p><ul class="daily">{daily}</ul>'))
    for key, en, es, items in SECTIONS:
        pages.append((key, f'<h3>{es if ml=="es" else en}</h3><ul>' + "".join(item(i, ml) for i in items) + "</ul>"))
    if len(pages) % 2: pages.append(("end", f'<div class="cover"><img src="/assets/img/mark-white.webp" alt="" width="600" height="430" loading="lazy"><p>Bah bah!</p></div>'))
    leaves = ""
    for i in range(0, len(pages), 2):
        faces = "".join(f'<article class="page {s}{" dark" if k in ("cover","end") else ""}" data-p="{i+j}" data-k="{k}">{h}</article>'
                        for j, (s, (k, h)) in enumerate(zip(("front", "back"), pages[i:i+2])))
        leaves += f'<div class="leaf">{faces}</div>'
    tabs = [("daily", mt["daily"])] + [(k, (es if ml == "es" else en).split(",")[0]) for k, en, es, _ in SECTIONS]
    nav = "".join(f'<button type="button" data-go="{k}">{e(n)}</button>' for k, n in tabs)
    pdf = f"/assets/menu/BahBah-Menu-{ml.upper()}.pdf"
    return f'''<div class="bookwrap" dir="ltr" lang="{ml}"><div class="tabs" role="group" aria-label="{e(mt["jump"])}">{nav}</div>
<div class="book" id="book" tabindex="0" aria-label="{e(mt["menu_h"])}">{leaves}</div>
<div class="turn"><button type="button" id="bprev" aria-label="{e(mt["back"])}">&#8249;</button><span id="bpos" aria-live="polite">{e(mt["cover"])}</span><button type="button" id="bnext" aria-label="{e(mt["fwd"])}">&#8250;</button></div></div>
<p class="center"><a class="btn line" href="{pdf}">{e(t["pdf"])}</a></p>'''

def schema(lang):
    ml = "es" if lang == "es" else "en"
    days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]
    secs = [{"@type": "MenuSection", "name": es if ml == "es" else en, "hasMenuItem": [
        {"@type": "MenuItem", "name": i[3] if ml == "es" else i[1], **({"description": i[4] if ml == "es" else i[2]} if i[2] else {}),
         "offers": {"@type": "Offer", "price": i[0], "priceCurrency": "PEN"}} for i in items]} for _, en, es, items in SECTIONS]
    biz = {"@context": "https://schema.org", "@type": "Restaurant", "@id": SITE + "/#restaurant", "name": NAME, "alternateName": ["Bah Bah", NAME_FA],
      "url": SITE + "/", "image": SITE + "/assets/img/og.jpg", "logo": SITE + "/assets/img/logo-green.webp", "telephone": TEL, "email": MAIL,
      "description": T[lang]["desc"], "servesCuisine": ["Persian", "Iranian", "Vegetarian"], "priceRange": "S/ 20-40", "currenciesAccepted": "PEN",
      "acceptsReservations": SITE + RPATH[lang],
      "potentialAction": {"@type": "ReserveAction", "target": {"@type": "EntryPoint", "urlTemplate": SITE + RPATH[lang], "inLanguage": lang, "actionPlatform": ["http://schema.org/DesktopWebPlatform", "http://schema.org/MobileWebPlatform"]}, "result": {"@type": "FoodEstablishmentReservation"}}, "founder": {"@type": "Person", "name": "Jahanshah Javid", "alternateName": "JJ"},
      "address": {"@type": "PostalAddress", "streetAddress": STREET, "addressLocality": "Cusco", "addressRegion": "Cusco", "postalCode": "08000", "addressCountry": "PE"},
      "geo": {"@type": "GeoCoordinates", "latitude": LAT, "longitude": LNG}, "hasMap": MAPS, "sameAs": list(SOCIAL.values()),
      "openingHoursSpecification": [{"@type": "OpeningHoursSpecification", "dayOfWeek": days, "opens": o, "closes": c} for o, c in (("08:00","15:00"),("17:00","22:00"))],
      "hasMenu": {"@type": "Menu", "inLanguage": ml, "url": SITE + PATH[lang] + "#menu", "hasMenuSection": secs}}
    faq = {"@context": "https://schema.org", "@type": "FAQPage", "inLanguage": lang, "mainEntity": [
        {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in T[lang]["faq"]]}
    web = {"@context": "https://schema.org", "@type": "WebSite", "name": NAME, "url": SITE + "/", "inLanguage": ["en", "es", "fa"]}
    return "".join(f'<script type="application/ld+json">{json.dumps(o, ensure_ascii=False)}</script>' for o in (biz, faq, web))

def page(lang, js):
    t = T[lang]; fa = lang == "fa"
    alts = "".join(f'<link rel="alternate" hreflang="{l}" href="{SITE}{p}">' for l, p in PATH.items()) + f'<link rel="alternate" hreflang="x-default" href="{SITE}/">'
    heropre = '<link rel="preload" href="/assets/img/garden-896.webp" as="image">'
    fonts = (["markazi-text-arabic-700", "vazirmatn-arabic-400"] if fa else ["alegreya-latin-700", "alegreya-sans-latin-400"])
    pre = "".join(f'<link rel="preload" href="/assets/fonts/{f}-normal.woff2" as="font" type="font/woff2" crossorigin>' for f in fonts)
    robots = "noindex,nofollow" if MODE == "preview" else "index,follow,max-image-preview:large"
    nav = "".join(f'<a href="#{i}">{e(n)}</a>' for i, n in zip(NAV, t["nav"]))
    langs = "".join(f'<a href="{PATH[l]}" hreflang="{l}" lang="{l}"' + (' aria-current="true"' if l == lang else "") + f'>{T[l]["label"]}</a>' for l in PATH)
    slides = "".join(f'<figure>{img(n, t["alts"][n], "(max-width:700px) 80vw, 360px")}</figure>' for n in PHOTOS)
    quotes = "".join(f'<blockquote dir="ltr" lang="en"><p>{e(q)}</p><footer><cite>{e(a)}</cite>, Google review</footer></blockquote>' for a, q in REVIEWS)
    faq = "".join(f"<details><summary>{e(q)}</summary><p>{e(a)}</p></details>" for q, a in t["faq"])
    social = " ".join(f'<a href="{u}" rel="noopener">{k}</a>' for k, u in SOCIAL.items())
    phone = f'<a href="tel:{TEL}"><bdi dir="ltr">{PHONE}</bdi></a>'
    brandname = NAME_FA if fa else NAME
    return f'''<!doctype html>
<html lang="{lang}" dir="{t["dir"]}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(t["title"])}</title><meta name="description" content="{e(t["desc"])}"><meta name="robots" content="{robots}">
<link rel="canonical" href="{SITE}{PATH[lang]}">{alts}
<meta property="og:type" content="website"><meta property="og:site_name" content="{NAME}"><meta property="og:title" content="{e(t["title"])}"><meta property="og:description" content="{e(t["desc"])}">
<meta property="og:url" content="{SITE}{PATH[lang]}"><meta property="og:locale" content="{t["locale"]}"><meta property="og:image" content="{SITE}/assets/img/og.jpg"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b383f"><link rel="icon" href="/assets/img/icon.png"><link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">{pre}
{heropre}<link rel="stylesheet" href="/style.css">{schema(lang)}</head><body>
<a class="skip" href="#main">{t["skip"]}</a>
<header class="top"><div class="bar"><a class="brand" href="{PATH[lang]}"><img src="/assets/img/mark-white.webp" alt="" width="52" height="36"><span>{brandname if fa else "Bah Bah"}</span></a>
<div class="langs">{langs}</div></div><nav aria-label="{e(t["nav"][0])}">{nav}</nav></header>
<main id="main">
<section id="intro" class="hero"><div class="wrap heroin"><div class="herotext"><img class="herologo" src="/assets/img/logo-white.webp" alt="{NAME}" width="600" height="540">
<h1>{e(t["h1"])}</h1><p class="lead">{e(t["lead"])}</p><p class="btns"><a class="btn pri" href="{RPATH[lang]}">{RS[lang]["book"]}</a><a class="btn" href="{WA}" rel="noopener">{t["reserve"]}</a><a class="btn" href="#menu">{t["seemenu"]}</a></p><p class="hrs">{t["hours_short"]}</p></div>
<div class="heroart">{boteh.frame("/assets/img/garden-896.webp", e(t["alts"]["garden"]), "heroclip")}<img class="mini" src="/assets/img/boteh-gold.svg" alt="" width="100" height="142"></div></div></section>
<div class="band" aria-hidden="true"></div>
<section class="story"><div class="wrap two"><div class="doorart">{img("door", t["alts"]["door"], "(max-width:800px) 70vw, 360px")}</div><div><h2>{t["intro_h"]}</h2>{"".join(f"<p>{e(p)}</p>" for p in t["intro"])}<h3>{t["sweets_h"]}</h3><p>{e(t["sweets"])}</p></div></div></section>
<section id="photos" class="photos"><div class="wrap"><h2>{t["photos_h"]}</h2></div><div class="track" id="track" tabindex="0">{slides}</div>
<p class="center ctrl" dir="ltr"><button type="button" data-s="-1" aria-label="{e(t["prev"])}">&#8249;</button><button type="button" data-s="1" aria-label="{e(t["next"])}">&#8250;</button></p></section>
<section id="menu" class="menu"><div class="wrap"><h2>{t["menu_h"]}</h2><p class="center">{t["menu_note"]}</p>{book(lang)}</div></section>
<div class="band" aria-hidden="true"></div>
<section id="reviews" class="reviews"><div class="wrap"><h2>{t["rev_h"]}</h2><p class="center note">{t["rev_note"]}</p><div class="quotes">{quotes}</div><p class="center"><a class="btn line" href="{MAPS}" rel="noopener">{t["rev_all"]}</a></p></div></section>
<section id="location" class="location"><div class="wrap two"><div><h2>{t["loc_h"]}</h2><p><bdi dir="ltr">{STREET}, Cusco</bdi></p><p>{e(t["loc"])}</p><p>{t["hours_short"]}</p><p class="btns"><a class="btn pri" href="{DIR}" rel="noopener">{t["directions"]}</a></p></div>
<div class="mapbox" id="mapbox"><img src="/assets/img/mark-green.webp" alt="" width="600" height="430" loading="lazy"><button type="button" class="btn line" id="mapbtn" data-src="{EMBED}" data-title="{e(t["maptitle"])}">{t["showmap"]}</button></div></div></section>
<section class="faq"><div class="wrap narrow"><h2>{t["faq_h"]}</h2>{faq}</div></section>
<section id="contact" class="contact"><div class="wrap narrow"><h2>{t["contact_h"]}</h2><dl><dt>{t["addr_l"]}</dt><dd><a href="{MAPS}" rel="noopener"><bdi dir="ltr">{STREET}, Cusco</bdi></a></dd><dt>{t["hours_l"]}</dt><dd>{t["hours_short"]}</dd><dt>{t["wa_l"]}</dt><dd>{phone}</dd><dt>{t["mail_l"]}</dt><dd><a href="mailto:{MAIL}"><bdi dir="ltr">{MAIL}</bdi></a></dd><dt>{t["social_l"]}</dt><dd class="social" dir="ltr">{social}</dd></dl>
<p class="btns"><a class="btn pri" href="{RPATH[lang]}">{RS[lang]["book"]}</a><a class="btn" href="{WA}" rel="noopener">{t["reserve"]}</a></p></div></section>
</main><div class="band" aria-hidden="true"></div><footer class="foot"><img src="/assets/img/mark-white.webp" alt="" width="90" height="64" loading="lazy"><p>&copy; 2026 {brandname}. {t["rights"]}.</p></footer>
<div class="dock"><a class="btn pri" href="{RPATH[lang]}">{RS[lang]["book"]}</a><a class="btn" href="{WA}" rel="noopener">WhatsApp</a><a class="btn" href="{DIR}" rel="noopener">{t["directions"]}</a></div>
<script>{js}</script></body></html>'''

def reserve_page(lang):
    t = T[lang]; r = RS[lang]; fa = lang == "fa"
    alts = "".join(f'<link rel="alternate" hreflang="{l}" href="{SITE}{p}">' for l, p in RPATH.items()) + f'<link rel="alternate" hreflang="x-default" href="{SITE}{RPATH["en"]}">'
    fonts = (["markazi-text-arabic-700", "vazirmatn-arabic-400"] if fa else ["alegreya-latin-700", "alegreya-sans-latin-400"])
    pre = "".join(f'<link rel="preload" href="/assets/fonts/{f}-normal.woff2" as="font" type="font/woff2" crossorigin>' for f in fonts)
    robots = "noindex,nofollow" if MODE == "preview" else "index,follow"
    langs = "".join(f'<a href="{RPATH[l]}" hreflang="{l}" lang="{l}"' + (' aria-current="true"' if l == lang else "") + f'>{T[l]["label"]}</a>' for l in RPATH)
    nav = "".join(f'<a href="{PATH[lang]}#{i}">{e(n)}</a>' for i, n in zip(NAV, t["nav"]))
    brandname = NAME_FA if fa else NAME
    times = "".join(f'<option value="{s}">{s}</option>' for s in SLOTS)
    parties = "".join(f'<option value="{n}"' + (' selected' if n == 2 else '') + f'>{n}</option>' for n in range(1, 13))
    langopts = "".join(f'<option value="{l}"' + (' selected' if l == lang else '') + f'>{T[l]["label"]}</option>' for l in ("en", "es", "fa"))
    rs = {k: r[k] for k in ("pick_date", "loading", "instant", "approval", "none", "fail", "sending", "send", "sent")}
    rs["lang"] = lang
    ld = {"@context": "https://schema.org", "@type": "WebPage", "name": r["title"], "url": SITE + RPATH[lang], "inLanguage": lang, "isPartOf": {"@type": "WebSite", "url": SITE + "/"}, "about": {"@id": SITE + "/#restaurant"}}
    return f'''<!doctype html>
<html lang="{lang}" dir="{t["dir"]}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(r["title"])}</title><meta name="description" content="{e(r["desc"])}"><meta name="robots" content="{robots}">
<link rel="canonical" href="{SITE}{RPATH[lang]}">{alts}
<meta property="og:type" content="website"><meta property="og:site_name" content="{NAME}"><meta property="og:title" content="{e(r["title"])}"><meta property="og:description" content="{e(r["desc"])}"><meta property="og:url" content="{SITE}{RPATH[lang]}"><meta property="og:image" content="{SITE}/assets/img/og.jpg">
<meta name="theme-color" content="#0b383f"><link rel="icon" href="/assets/img/icon.png">{pre}<link rel="stylesheet" href="/style.css"><script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script></head><body>
<header class="top"><div class="bar"><a class="brand" href="{PATH[lang]}"><img src="/assets/img/mark-white.webp" alt="" width="52" height="36"><span>{brandname if fa else "Bah Bah"}</span></a>
<div class="langs">{langs}</div></div><nav aria-label="{e(t["nav"][0])}">{nav}</nav></header>
<main id="main"><section class="rsv"><div class="wrap narrow"><h1>{e(r["h1"])}</h1><p class="lead">{e(r["lead"])}</p>
<form id="rform" class="rform" method="post" action="/api/reserve" novalidate>
<input type="hidden" name="lang" value="{lang}">
<div class="hp" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
<div class="f2"><label>{e(r["date"])}<input type="date" name="date" id="rdate" required></label>
<label>{e(r["party"])}<select name="party" id="rparty" required>{parties}</select></label></div>
<label>{e(r["time"])}<select name="time" id="rtime" required>{times}</select></label>
<p id="rhint" class="hint">{e(r["noscript"])}</p>
<label>{e(r["name"])}<input type="text" name="name" autocomplete="name" maxlength="80" required></label>
<label>{e(r["email"])}<input type="email" name="email" autocomplete="email" maxlength="120" required><small>{e(r["email_help"])}</small></label>
<label>{e(r["phone"])}<input type="tel" name="phone" autocomplete="tel" maxlength="30"></label>
<label>{e(r["lang_l"])}<select name="lang_mail" id="rlang">{langopts}</select></label>
<label>{e(r["notes"])}<textarea name="notes" rows="3" maxlength="500"></textarea></label>
<p class="btns"><button class="btn pri" type="submit" id="rsend">{e(r["send"])}</button><a class="btn line" href="{WA}" rel="noopener">{e(r["wa"])}</a></p>
<div id="rout" class="rout" role="status" aria-live="polite"></div></form>
<p class="hint">{e(r["hours"])}</p><p><a href="{PATH[lang]}">{e(r["back"])}</a></p></div></section></main>
<div class="band" aria-hidden="true"></div><footer class="foot"><img src="/assets/img/mark-white.webp" alt="" width="90" height="64" loading="lazy"><p>&copy; 2026 {brandname}. {t["rights"]}.</p></footer>
<script>window.RS={json.dumps(rs, ensure_ascii=False)};{RJS}</script></body></html>'''

def write(path, text):
    fp = os.path.join(OUT, path.lstrip("/"))
    if fp.endswith("/"): fp += "index.html"
    os.makedirs(os.path.dirname(fp), exist_ok=True); open(fp, "w", encoding="utf-8").write(text)

shutil.rmtree(OUT, ignore_errors=True); os.makedirs(OUT)
shutil.copytree(os.path.join(ROOT, "assets"), os.path.join(OUT, "assets")); shutil.copy(os.path.join(ROOT, "style.css"), OUT)
import glob
for _f in glob.glob(os.path.join(ROOT, "google*.html")): shutil.copy(_f, OUT)  # Google Search Console verification files go in the site root
for n, s in boteh.files().items(): write("assets/img/" + n, s)
JS = open(os.path.join(ROOT, "site.js"), encoding="utf-8").read()
RJS = open(os.path.join(ROOT, "reserve.js"), encoding="utf-8").read()
for lang, p in PATH.items(): write(p, page(lang, JS))
for lang, p in RPATH.items(): write(p, reserve_page(lang))
write("404.html", '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found | ' + NAME + '</title><link rel="stylesheet" href="/style.css"></head><body><main class="hero"><div class="wrap narrow"><h1>Page not found</h1><p class="btns"><a class="btn pri" href="/">Home</a><a class="btn" href="/es/">Inicio</a><a class="btn" href="/fa/">خانه</a></p></div></main></body></html>')
alts = "".join(f'<xhtml:link rel="alternate" hreflang="{l}" href="{SITE}{p}"/>' for l, p in PATH.items()) + f'<xhtml:link rel="alternate" hreflang="x-default" href="{SITE}/"/>'
ralts = "".join(f'<xhtml:link rel="alternate" hreflang="{l}" href="{SITE}{p}"/>' for l, p in RPATH.items()) + f'<xhtml:link rel="alternate" hreflang="x-default" href="{SITE}{RPATH["en"]}"/>'
write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' + "".join(f"<url><loc>{SITE}{p}</loc>{alts}</url>" for p in PATH.values()) + "".join(f"<url><loc>{SITE}{p}</loc>{ralts}</url>" for p in RPATH.values()) + "</urlset>")
write("llms.txt", f"""# Bah Bah Persian Garden
> Persian-inspired, mainly vegetarian restaurant at Calle Carmen Alto 197, San Blas, Cusco, Peru. Open daily 08:00-15:00 and 17:00-22:00 (America/Lima, UTC-5). Phone/WhatsApp {PHONE}.

## Book a table
Page for people: {SITE}/reserve/ (Spanish {SITE}/es/reservar/, Farsi {SITE}/fa/reserve/).
Parties of 1 to 4 are confirmed instantly by email when the slot has room. Parties of 5 to 12 need the owner's confirmation by email (usually within 2 hours). More than 12: use WhatsApp.
Booking times: every 30 minutes, 08:00-14:00 and 17:00-21:00, at least 2 hours ahead and up to 60 days ahead. 12 seats per slot.

API (no key needed):
- GET {SITE}/api/availability?date=YYYY-MM-DD&party=N  -> JSON with slots [{{time, mode: "instant" | "owner_confirms", seats_left}}]
- POST {SITE}/api/reserve  (JSON or form) fields: date (YYYY-MM-DD), time (HH:MM), party (1-12), name, email (required), phone, notes, lang (en|es|fa)
  -> JSON {{ok, status: "auto_confirmed" | "pending", id, message}}. The guest receives the confirmation by email. Ask the guest for their real email and name before booking.

## Menu and details
{SITE}/ , {SITE}/es/ , {SITE}/fa/
""")
if MODE == "preview":
    write("robots.txt", "User-agent: *\nDisallow: /\n"); write("_headers", "/*\n  X-Robots-Tag: noindex, nofollow\n  X-Content-Type-Options: nosniff\n")
else:
    write("robots.txt", f"User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n")
    write("_headers", "/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: SAMEORIGIN\n/style.css\n  Cache-Control: public, max-age=3600\n/assets/*\n  Cache-Control: public, max-age=604800\nhttps://:worker.:account.workers.dev/*\n  X-Robots-Tag: noindex\n")
print("built", MODE, "->", OUT)
