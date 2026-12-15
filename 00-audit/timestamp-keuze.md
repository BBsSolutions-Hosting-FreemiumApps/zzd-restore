# Timestamp-keuze — ZZD-restore (fix-ronde 2)

Bron: `00-audit/cdx-raw-nocollapse.json` (CDX API zónder `collapse`, 229 captures, alleen lezen).

## Gekozen restore-timestamp

**`20251006125703`** (2025-10-06 12:57:03 UTC)

## Onderbouwing

- De Wayback-replay op timestamp T serveert per URL de jongste capture ≤ T. Daarom is de juiste maatstaf: de jongste datum waarop de homepage (status 200) én álle asset-types (css, js, images, pdf) een capture ≤ T hebben.
- Homepage (status 200) is gecaptured op 16 timestamps; de jongste is `20251006125703`.
- Laatste asset-captures vóór die datum: css 2024-05-18, js 2024-06-02, images 2021-09-01, pdf 2025-06-20 — alle vier compleet beschikbaar.
- Latere homepage-captures zijn er niet; 2026-01-18 betreft alleen `nieuws.html`, geen homepage.

## Per-datum overzicht (status-200 captures)

| Datum | Homepage 200 | HTML | CSS | JS | Images | PDF | Totaal |
|---|---|---|---|---|---|---|---|
| 20200708 | nee | 3 | 3 | 9 | 11 | 0 | 27 |
| 20210901 | nee | 1 | 2 | 6 | 2 | 0 | 11 |
| 20211229 | nee | 0 | 0 | 0 | 0 | 0 | 1 |
| 20220409 | ja | 1 | 0 | 0 | 0 | 0 | 2 |
| 20220923 | nee | 0 | 0 | 0 | 0 | 0 | 0 |
| 20221006 | ja | 1 | 0 | 0 | 0 | 0 | 1 |
| 20221208 | ja | 14 | 0 | 0 | 0 | 0 | 14 |
| 20230326 | ja | 8 | 0 | 0 | 0 | 0 | 8 |
| 20230425 | nee | 0 | 0 | 0 | 0 | 0 | 0 |
| 20230604 | ja | 15 | 0 | 0 | 0 | 1 | 16 |
| 20231002 | ja | 9 | 0 | 0 | 0 | 0 | 9 |
| 20231130 | ja | 6 | 0 | 0 | 0 | 0 | 6 |
| 20240228 | nee | 10 | 0 | 0 | 0 | 0 | 10 |
| 20240419 | ja | 9 | 0 | 0 | 0 | 0 | 9 |
| 20240518 | ja | 2 | 2 | 3 | 0 | 0 | 7 |
| 20240524 | nee | 2 | 0 | 0 | 0 | 0 | 2 |
| 20240602 | nee | 0 | 0 | 1 | 0 | 0 | 1 |
| 20240612 | nee | 4 | 0 | 0 | 0 | 0 | 4 |
| 20240713 | nee | 0 | 0 | 0 | 0 | 1 | 1 |
| 20240724 | ja | 8 | 0 | 0 | 0 | 0 | 8 |
| 20240812 | nee | 4 | 0 | 0 | 0 | 0 | 4 |
| 20240916 | nee | 7 | 0 | 0 | 0 | 0 | 7 |
| 20241008 | ja | 5 | 0 | 0 | 0 | 0 | 5 |
| 20241109 | nee | 4 | 0 | 0 | 0 | 0 | 4 |
| 20241205 | nee | 3 | 0 | 0 | 0 | 0 | 3 |
| 20250115 | ja | 7 | 0 | 0 | 0 | 0 | 7 |
| 20250217 | nee | 3 | 0 | 0 | 0 | 0 | 3 |
| 20250327 | ja | 6 | 0 | 0 | 0 | 0 | 6 |
| 20250422 | nee | 5 | 0 | 0 | 0 | 0 | 5 |
| 20250523 | nee | 3 | 0 | 0 | 0 | 0 | 3 |
| 20250620 | ja | 11 | 0 | 0 | 0 | 1 | 12 |
| 20250719 | nee | 3 | 0 | 0 | 0 | 0 | 3 |
| 20250805 | nee | 2 | 0 | 0 | 0 | 0 | 2 |
| 20250906 | nee | 6 | 0 | 0 | 0 | 0 | 6 |
| 20251006 | ja | 6 | 0 | 0 | 0 | 0 | 6 |
| 20260118 | nee | 2 | 0 | 0 | 0 | 0 | 2 |

## Homepage-captures (status 200)

- `20220409011007` http://www.zeistzoemtduurzaam.nl/
- `20221006030201` http://www.zeistzoemtduurzaam.nl/
- `20221208032900` http://www.zeistzoemtduurzaam.nl/index.html
- `20230326190627` http://www.zeistzoemtduurzaam.nl/index.html
- `20230604025556` http://www.zeistzoemtduurzaam.nl/
- `20231002215345` http://www.zeistzoemtduurzaam.nl/index.html
- `20231130162333` http://www.zeistzoemtduurzaam.nl/
- `20240419044659` http://www.zeistzoemtduurzaam.nl/
- `20240419070531` http://www.zeistzoemtduurzaam.nl/index.html
- `20240518105540` http://www.zeistzoemtduurzaam.nl/
- `20240724171849` http://www.zeistzoemtduurzaam.nl/
- `20241008045622` http://www.zeistzoemtduurzaam.nl/
- `20250115175018` http://www.zeistzoemtduurzaam.nl/
- `20250327085931` http://www.zeistzoemtduurzaam.nl/
- `20250620092256` http://www.zeistzoemtduurzaam.nl/
- `20251006125703` http://www.zeistzoemtduurzaam.nl/  <-- gekozen

## Effectieve asset-captures bij gekozen timestamp (jongste ≤ 20251006125703)

- [css] `20200708071347` http://www.zeistzoemtduurzaam.nl/files/main_style.css?1592212031
- [css] `20200708073121` http://www.zeistzoemtduurzaam.nl/files/main_style.css?1592212031
- [css] `20200708073227` http://www.zeistzoemtduurzaam.nl/files/main_style.css?1592212031
- [css] `20210901004424` http://www.zeistzoemtduurzaam.nl/files/main_style.css?1627640735
- [css] `20210901004542` http://www.zeistzoemtduurzaam.nl/files/main_style.css
- [css] `20240518110211` http://www.zeistzoemtduurzaam.nl/files/main_style.css
- [css] `20240518110525` http://www.zeistzoemtduurzaam.nl/files/main_style.css?1661671312
- [js] `20200708071342` http://www.zeistzoemtduurzaam.nl/gdpr/gdprscript.js?buildTime=1594149302&hasRemindMe=true&stealth=false
- [js] `20200708071347` http://www.zeistzoemtduurzaam.nl/files/theme/custom.js?1535476320
- [js] `20200708073121` http://www.zeistzoemtduurzaam.nl/files/templateArtifacts.js?1592212031
- [js] `20200708073121` http://www.zeistzoemtduurzaam.nl/gdpr/gdprscript.js?buildTime=1594149302&hasRemindMe=true&stealth=false
- [js] `20200708073122` http://www.zeistzoemtduurzaam.nl/files/theme/custom.js?1535476320
- [js] `20200708073122` http://www.zeistzoemtduurzaam.nl/files/theme/mobile.js?1535476320
- [js] `20200708073227` http://www.zeistzoemtduurzaam.nl/files/templateArtifacts.js?1592212031
- [js] `20200708073227` http://www.zeistzoemtduurzaam.nl/files/theme/mobile.js?1535476320
- [js] `20200708073227` http://www.zeistzoemtduurzaam.nl/gdpr/gdprscript.js?buildTime=1594149302&hasRemindMe=true&stealth=false
- [js] `20210901004503` http://www.zeistzoemtduurzaam.nl/files/theme/mobile.js?1535476320
- [js] `20210901004632` http://www.zeistzoemtduurzaam.nl/files/templateArtifacts.js?1627640735
- [js] `20210901004636` http://www.zeistzoemtduurzaam.nl/files/theme/mobile.js
- [js] `20210901004718` http://www.zeistzoemtduurzaam.nl/files/templateArtifacts.js
- [js] `20210901053034` http://www.zeistzoemtduurzaam.nl/files/theme/custom.js?1535476320
- [js] `20210901053123` http://www.zeistzoemtduurzaam.nl/files/theme/custom.js
- [js] `20240518111132` http://www.zeistzoemtduurzaam.nl/files/theme/mobile.js
- [js] `20240518111600` http://www.zeistzoemtduurzaam.nl/files/theme/custom.js
- [js] `20240518115912` http://www.zeistzoemtduurzaam.nl/files/theme/custom.js?1535476320
- [js] `20240602170823` http://www.zeistzoemtduurzaam.nl/files/theme/mobile.js?1535476320
- [images] `20200708071342` http://www.zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/paardebloemhommel.png
- [images] `20200708071342` http://www.zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/published/img-0047_1.jpg?1570917889
- [images] `20200708071352` http://www.zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/background-images/1050993583.jpg
- [images] `20200708071404` http://www.zeistzoemtduurzaam.nl/favicon.ico
- [images] `20200708072107` http://www.zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/nomada-rufipes399-ma-adw.jpg
- [images] `20200708073122` http://www.zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/2kleurkoeks.png
- [images] `20200708073122` http://www.zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/nomada-rufipes399-ma-adw.jpg
- [images] `20200708073122` http://www.zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/paardebloemhommel.png
- [images] `20200708073122` http://www.zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/published/img-0047_1.jpg?1570917889
- [images] `20200708073122` http://www.zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/zzd-report_orig.png
- [images] `20200708073123` http://www.zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/background-images/1050993583.jpg
- [images] `20210901004435` http://www.zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/published/bijenwandelingbrinkparkzeist-screen-pagina-1.jpg?1627584470
- [images] `20210901004542` http://www.zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/published/bijenwandelingbrinkparkzeist-screen-pagina-1.jpg
- [pdf] `20230604033448` http://www.zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/bijenlint_kaart_zoomin_consultancy.pdf
- [pdf] `20240713173848` http://www.zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/bijenlint_kaart_zoomin_consultancy.pdf
- [pdf] `20250620095945` http://www.zeistzoemtduurzaam.nl/uploads/1/2/7/7/127778265/bijenlint_kaart_zoomin_consultancy.pdf
