# Download-log — ZZD-restore (fix-ronde 2)

Tool: `wayback-archive` 1.6.0 (pip), commando:

```
python -m wayback_archive "https://web.archive.org/web/20251006125703/http://www.zeistzoemtduurzaam.nl/" -o 01-archive/ --request-delay 2 --no-remove-trackers --no-remove-ads --no-remove-clickable-contacts
```

- Gekozen timestamp: **20251006125703** (onderbouwing in `timestamp-keuze.md`)
- Request-delay 2 s (max. 1 request per 2 s). Retry-lus: bij non-zero exit 10 s wachten + hertragen (max 5×); definitieve run slaagde (exit 0).
- Resultaat: **46 gelukt**, **30 gefaald**, 137 duplicaten overgeslagen, 76 totaal verwerkt
- Bestanden op schijf in `01-archive/`: **46**

## Gefaalde URL's (niet beschikbaar in de archive op dit timestamp)

| # | URL |
|---|---|
| 1 | http://www.zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/img-0033_orig.jpg |
| 2 | http://fonts.googleapis.com/css?family=Lora:400,700,400italic,700italic&subset=latin,latin-ext |
| 3 | http://fonts.googleapis.com/css?family=Montserrat:400,700&subset=latin,latin-ext |
| 4 | http://zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/background-images/633747167.jpg |
| 5 | http://zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/background-images/247291602.jpg |
| 6 | http://www.zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/published/50081810-high-rise-buildings-and-new-shoots.jpg?1570865652 |
| 7 | http://www.zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/published/41659840-diverse-people-collage-of-diverse-multi-ethnic-and-mixed-age-people-expressing-different-emotions.jpg?1584367703 |
| 8 | http://www.zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/zeist_orig.jfif |
| 9 | http://zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/background-images/2124054347.jpg |
| 10 | http://www.zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/bijenhotel_orig.png |
| 11 | http://www.zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/editor/bijennest-hoop.png?1570915786 |
| 12 | http://zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/background-images/2084077069.png |
| 13 | http://www.zeistzoemtduurzaam.nl/cdn-cgi/scripts/5c5dd728/cloudflare-static/email-decode.min.js |
| 14 | http://zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/background-images/683637117.jpg |
| 15 | http://www.zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/published/berm-1990-orig.jpg?1584368555 |
| 16 | http://www.zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/berm-bloem_orig.png |
| 17 | http://zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/background-images/2100918910.jpg |
| 18 | http://www.zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/paardebloemhommel_orig.png |
| 19 | http://www.zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/nomada-rufipes399-ma-adw_orig.jpg |
| 20 | http://www.zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/2kleurkoeks_orig.png |
| 21 | http://www.zeistzoemtduurzaam.nl/bOfmCNvyz.js |
| 22 | http://zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/background-images/2005408903.jpg |
| 23 | http://zeistzoemtduurzaam.nl/files/theme/images/icons.eot?-h6wei0?1661671312 |
| 24 | http://zeistzoemtduurzaam.nl/files/theme/images/icons.eot |
| 25 | http://zeistzoemtduurzaam.nl/files/theme/images/icons.woff?-h6wei0?1661671312 |
| 26 | http://zeistzoemtduurzaam.nl/files/theme/images/icons.ttf?-h6wei0?1661671312 |
| 27 | http://zeistzoemtduurzaam.nl/files/theme/images/icons.svg?-h6wei0 |
| 28 | http://zeistzoemtduurzaam.nl/files/theme/images/yellow_icons.png?1661671312 |
| 29 | http://zeistzoemtduurzaam.nl/files/theme/images/yellow_arrow.png?1661671312 |
| 30 | http://www.zeistzoemtduurzaam.nl/cdn-cgi/styles/cf.errors.css |

## Gedownloade bestanden (gelukt)

- `01-archive/bedrijven.html`
- `01-archive/bijenwandeling.html`
- `01-archive/cdn-cgi\l\email-protection.html`
- `01-archive/contact.html`
- `01-archive/files\main_style__qc4c82145a2.css`
- `01-archive/files\theme\custom__q7cfc473f0c.js`
- `01-archive/files\theme\mobile__q7cfc473f0c.js`
- `01-archive/fonts.googleapis.com\css-87e70e90.css`
- `01-archive/fonts.googleapis.com\css-fc6cf3d4.css`
- `01-archive/fonts.gstatic.com\s\mavenpro\v40\7Auup_AqnyWWAxW2Wk3swUz56MS91Eww8SX21nejpA.woff`
- `01-archive/fonts.gstatic.com\s\mavenpro\v40\7Auup_AqnyWWAxW2Wk3swUz56MS91Eww8SX21nijpAp5.woff`
- `01-archive/fonts.gstatic.com\s\mavenpro\v40\7Auup_AqnyWWAxW2Wk3swUz56MS91Eww8SX21nmjpAp5.woff`
- `01-archive/fonts.gstatic.com\s\mavenpro\v40\7Auup_AqnyWWAxW2Wk3swUz56MS91Eww8cLx1nejpA.woff`
- `01-archive/fonts.gstatic.com\s\mavenpro\v40\7Auup_AqnyWWAxW2Wk3swUz56MS91Eww8cLx1nijpAp5.woff`
- `01-archive/fonts.gstatic.com\s\mavenpro\v40\7Auup_AqnyWWAxW2Wk3swUz56MS91Eww8cLx1nmjpAp5.woff`
- `01-archive/fonts.gstatic.com\s\playfairdisplay\v40\nuFRD-vYSZviVYUb_rj3ij__anPXDTnCjmHKM4nYO7KN_k-UXt7A-W2r.woff2`
- `01-archive/fonts.gstatic.com\s\playfairdisplay\v40\nuFRD-vYSZviVYUb_rj3ij__anPXDTnCjmHKM4nYO7KN_k-UXtHA-Q.woff2`
- `01-archive/fonts.gstatic.com\s\playfairdisplay\v40\nuFRD-vYSZviVYUb_rj3ij__anPXDTnCjmHKM4nYO7KN_k-UXtXA-W2r.woff2`
- `01-archive/fonts.gstatic.com\s\playfairdisplay\v40\nuFRD-vYSZviVYUb_rj3ij__anPXDTnCjmHKM4nYO7KN_k-UXt_A-W2r.woff2`
- `01-archive/fonts.gstatic.com\s\playfairdisplay\v40\nuFRD-vYSZviVYUb_rj3ij__anPXDTnCjmHKM4nYO7KN_qiTXt7A-W2r.woff2`
- `01-archive/fonts.gstatic.com\s\playfairdisplay\v40\nuFRD-vYSZviVYUb_rj3ij__anPXDTnCjmHKM4nYO7KN_qiTXtHA-Q.woff2`
- `01-archive/fonts.gstatic.com\s\playfairdisplay\v40\nuFRD-vYSZviVYUb_rj3ij__anPXDTnCjmHKM4nYO7KN_qiTXtXA-W2r.woff2`
- `01-archive/fonts.gstatic.com\s\playfairdisplay\v40\nuFRD-vYSZviVYUb_rj3ij__anPXDTnCjmHKM4nYO7KN_qiTXt_A-W2r.woff2`
- `01-archive/fonts.gstatic.com\s\playfairdisplay\v40\nuFvD-vYSZviVYUb_rj3ij__anPXJzDwcbmjWBN2PKdFvXDTbtPY_Q.woff2`
- `01-archive/fonts.gstatic.com\s\playfairdisplay\v40\nuFvD-vYSZviVYUb_rj3ij__anPXJzDwcbmjWBN2PKdFvXDXbtM.woff2`
- `01-archive/fonts.gstatic.com\s\playfairdisplay\v40\nuFvD-vYSZviVYUb_rj3ij__anPXJzDwcbmjWBN2PKdFvXDYbtPY_Q.woff2`
- `01-archive/fonts.gstatic.com\s\playfairdisplay\v40\nuFvD-vYSZviVYUb_rj3ij__anPXJzDwcbmjWBN2PKdFvXDZbtPY_Q.woff2`
- `01-archive/fonts.gstatic.com\s\playfairdisplay\v40\nuFvD-vYSZviVYUb_rj3ij__anPXJzDwcbmjWBN2PKeiunDTbtPY_Q.woff2`
- `01-archive/fonts.gstatic.com\s\playfairdisplay\v40\nuFvD-vYSZviVYUb_rj3ij__anPXJzDwcbmjWBN2PKeiunDXbtM.woff2`
- `01-archive/fonts.gstatic.com\s\playfairdisplay\v40\nuFvD-vYSZviVYUb_rj3ij__anPXJzDwcbmjWBN2PKeiunDYbtPY_Q.woff2`
- `01-archive/fonts.gstatic.com\s\playfairdisplay\v40\nuFvD-vYSZviVYUb_rj3ij__anPXJzDwcbmjWBN2PKeiunDZbtPY_Q.woff2`
- `01-archive/gemeente.html`
- `01-archive/index.html`
- `01-archive/meer-over-wilde-bijen.html`
- `01-archive/nieuws.html`
- `01-archive/particulieren.html`
- `01-archive/uploads\1\2\7\7\127778265\2kleurkoeks.png`
- `01-archive/uploads\1\2\7\7\127778265\background-images\1050993583.jpg`
- `01-archive/uploads\1\2\7\7\127778265\bijenlint_kaart_zoomin_consultancy.pdf`
- `01-archive/uploads\1\2\7\7\127778265\nomada-rufipes399-ma-adw.jpg`
- `01-archive/uploads\1\2\7\7\127778265\paardebloemhommel.png`
- `01-archive/uploads\1\2\7\7\127778265\published\bijenwandelingbrinkparkzeist-screen-pagina-1__qcddd35287d.jpg`
- `01-archive/uploads\1\2\7\7\127778265\published\img-0047_1__qd703f9095b.jpg`
- `01-archive/uploads\1\2\7\7\127778265\zzd-report_orig.png`
- `01-archive/wat-kan-jij-doen.html`
- `01-archive/zeist-zoemt-duurzaam.html`
