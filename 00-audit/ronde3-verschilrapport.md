# Ronde 3 — Verschilrapport (01-archive -> 02-site)

Werkmap: `zzd/` — geschreven: `02-site/` en `00-audit/ronde3-verschilrapport.md`. `01-archive/` ongemoeid.

## 1. Wat is gereinigd / herschreven

| Actie | Aantal | Details |
|---|---|---|
| Bestanden gekopieerd 01-archive -> 02-site | 46 -> 48 bestanden | +2 gerecupereerde assets (zie §3) |
| Wayback-prefix `https://web.archive.org/web/<ts>/` gestript | 27 refs | in HTML (incl. inline scripts, bv. recaptcha-URL) |
| URL's herschreven naar relatief/lokaal pad | 47 refs | href/src/action/srcset/style-url in 11 HTML + CSS url() |
| Bestanden hernoemd naar originele naam (`__hash`-suffix eraf) | 5 | files/main_style.css, files/theme/custom.js, files/theme/mobile.js, 2 published jpgs |
| Query-strings (`?1661671312` etc.) uit refs gehaald | alle | zodat paden naar lokale bestanden oplossen |
| Wayback-toolbar markup | 0 gevonden | wayback-archive had de toolbar al verwijderd |
| CSS url()-refs gecheckt | 3 CSS-bestanden | fonts.gstatic.com refs oplossen lokaal; theme/images refs broken (zie §2) |

## 2. Broken links na cleanup (verificatie: 318 refs OK, 31 broken refs = 25 unieke doelen)

Alle 25 resterende broken refs zijn assets die niet in het archief staan:

- `uploads/1/2/7/7/127778265/` — 18 afbeeldingen: img-0033_orig.jpg, zeist_orig.jfif, bijenhotel_orig.png, berm-bloem_orig.png, paardebloemhommel_orig.png, 2kleurkoeks_orig.png, nomada-rufipes399-ma-adw_orig.jpg, editor/bijennest-hoop.png, published/berm-1990-orig.jpg, published/50081810-....jpg, published/41659840-....jpg, background-images/633747167.jpg, 247291602.jpg, 2124054347.jpg, 2084077069.png, 683637117.jpg, 2100918910.jpg, 2005408903.jpg
- `files/theme/images/` — icons.woff, icons.ttf, yellow_icons.png, yellow_arrow.png (CSS url() refs)
- `bOfmCNvyz.js` (nieuws.html)
- `cdn-cgi/scripts/5c5dd728/cloudflare-static/email-decode.min.js`, `cdn-cgi/styles/cf.errors.css`

Externe refs (51) blijven absolue externe links: cdn2.editmysite.com, weebly.com, ajax.googleapis.com, google.com.

## 3. Assets gerecupereerd uit andere timestamps (CDX, jongste status-200, via `web/<TS>id_/`)

| URL | Timestamp | Lokaal pad |
|---|---|---|
| fonts.googleapis.com/css?family=Lora:400,700,400italic,700italic&subset=latin,latin-ext | 20261214233059 | `02-site/fonts.googleapis.com/css-021794e5.css` (gzip gedecomprimeerd; bevat Lora) |
| fonts.googleapis.com/css?family=Montserrat:400,700&subset=latin,latin-ext | 20261214204941 | `02-site/fonts.googleapis.com/css-30e8a7e6.css` (bevat Montserrat) |

## 4. Assets definitief onvindbaar in het archief (28 van 30 gefaalde URLs)

Geverifieerd via CDX prefix-queries: onder `www.zeistzoemtduurzaam.nl/uploads/*` staan slechts 9 upload-URL's in het archief (alle al gedownload); `files/theme/images/*`, `bOfmCNvyz.js` en `cdn-cgi/*` (m.u.v. email-protection) hebben géén captures. Deze 28 assets zijn definitief onvindbaar:
alle 18 missende uploads-afbeeldingen, icons.eot/woff/ttf/svg, yellow_icons.png, yellow_arrow.png, bOfmCNvyz.js, cdn-cgi email-decode.min.js, cdn-cgi cf.errors.css.

## 5. Resultaat

- Bestanden in `02-site/`: **48** (11 HTML, 3 CSS, 2 JS, 18 fonts, 4 afbeeldingen, 1 PDF, 9 host-mirrored/overig) — totaal **7,0 MB**
- Interne refs die oplossen: **318 OK**; broken: **25 unieke** (alle definitief onvindbaar, zie §4)
