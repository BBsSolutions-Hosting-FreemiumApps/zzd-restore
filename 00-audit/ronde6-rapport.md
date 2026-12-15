# Ronde 6 — Rapport (Weebly "Powered by" footer verwijderd)

Werkmap: `zzd/` — gewijzigd: 19 HTML-bestanden in `02-site/`; geschreven: `00-audit/ronde6-rapport.md`. `01-archive/` ongemoeid.

## 1. Gevonden footer-blok per bestand

In alle 19 HTML-bestanden (10 hoofdpagina's + 9 nieuws-subpagina's + nieuws.html) zat het blok:

`<div id="weebly-footer-signup-container-v3">` met daarin `<div class="powered-by">` + "Powered by" + weebly-icon + footer-toast-afbeelding (nieuws-pagina's bevatten additionally de signup-link naar weebly.com).

## 2. Verwijderd

- **19 blokken** (1 per bestand) + de lege regel erboven.
- Blok-grootte: 565 bytes (hoofdpagina's), 752–758 bytes (nieuws-pagina's).
- Niets anders aangepast: cdn2.editmysite.com-refs, content en scripts (incl. footerSignup.js en `Weebly.footer.setupContainer`) blijven staan.

## 3. Controle-uitslag

- `Powered by` in 02-site/: **0 hits**
- `weebly` resten: alleen inline config/scripts (`_W.configDomain = "www.weebly.com"`, `Weebly.footer.setupContainer(...)`) — géén footer-blokken meer (**0 footer-hits**)
- cdn2.editmysite.com refs: 19 bestanden (toegestaan, blijven)

## 4. Linkcheck na cleanup (cd 02-site; python ../00-audit/linkcheck.py)

```
HTML-bestanden: 20 | CSS-bestanden: 9
Refs OK: 790 | Broken refs: 308 (uniek: 161) | Externe absolute refs: 58

Broken links (bron -> ref):
  bedrijven.html -> cdn-cgi/scripts/5c5dd728/cloudflare-static/email-decode.min.js
  bedrijven.html -> uploads/1/2/7/7/127778265/background-images/683637117.jpg
  cdn-cgi\l\email-protection.html -> ../styles/cf.errors.css
  cdn2.editmysite.com\css\old\fancybox.css -> /images/old/fancybox/blank.gif
  cdn2.editmysite.com\css\old\fancybox.css -> /images/old/fancybox/fancybox_loading.gif
  cdn2.editmysite.com\css\old\fancybox.css -> /images/old/fancybox/fancybox_overlay.png
  cdn2.editmysite.com\css\old\fancybox.css -> /images/old/fancybox/fancybox_sprite.png
  cdn2.editmysite.com\css\sites.css -> ../../fonts/Proxima-Light/267447_4_0.eot?123597#iefix
  cdn2.editmysite.com\css\sites.css -> ../../fonts/Proxima-Light/267447_4_0.eot?321123597
  cdn2.editmysite.com\css\sites.css -> ../../fonts/Proxima-Light/267447_4_0.ttf?123597
  cdn2.editmysite.com\css\sites.css -> ../../fonts/Proxima-Light/267447_4_0.woff?123597
  cdn2.editmysite.com\css\sites.css -> ../../fonts/Proxima-Semibold/267447_5_0.eot?#iefix123597
  cdn2.editmysite.com\css\sites.css -> ../../fonts/Proxima-Semibold/267447_5_0.eot?123597
  cdn2.editmysite.com\css\sites.css -> ../../fonts/Proxima-Semibold/267447_5_0.ttf?123597
  cdn2.editmysite.com\css\sites.css -> ../../fonts/Proxima-Semibold/267447_5_0.woff?123597
  cdn2.editmysite.com\css\sites.css -> ../sprites/common/social-icons-s5ea5500bdb.png
  cdn2.editmysite.com\css\sites.css -> ../sprites/common/social-icons/@2x-s0ae7d70c70.png
  cdn2.editmysite.com\css\sites.css -> ../sprites/site/forms-s3786257308.png
  cdn2.editmysite.com\css\sites.css -> ../sprites/site/forms/@2x-s47607b315a.png
  cdn2.editmysite.com\css\sites.css -> ../sprites/site/mini-cart-s86c48effae.png
  cdn2.editmysite.com\css\sites.css -> ../sprites/site/mini-cart/@2x-s576cbc3f90.png
  cdn2.editmysite.com\css\sites.css -> ../sprites/site/mobile/commerce-sdf6d4e852c.png
  cdn2.editmysite.com\css\sites.css -> ../sprites/site/mobile/commerce/@2x-s82f968c453.png
  cdn2.editmysite.com\css\sites.css -> ../sprites/util/inputs/checkmarkBox-s7868418152.png
  cdn2.editmysite.com\css\sites.css -> ../sprites/util/inputs/checkmarkBox/@2x-s211a47d318.png
  cdn2.editmysite.com\css\sites.css -> /images/blank.gif
  cdn2.editmysite.com\css\sites.css -> /images/common/blog/blog-comment-button.png
  cdn2.editmysite.com\css\sites.css -> /images/common/blog/blog-comment-field-bg.png
  cdn2.editmysite.com\css\sites.css -> /images/common/blog/blog-comment-header-author.png
  cdn2.editmysite.com\css\sites.css -> /images/common/blog/blog-comment-header.png
  cdn2.editmysite.com\css\sites.css -> /images/common/blog/blog-comment-link.png
  cdn2.editmysite.com\css\sites.css -> /images/common/blog/blog-comment-pointer-author.png
  cdn2.editmysite.com\css\sites.css -> /images/common/blog/blog-comment-pointer.png
  cdn2.editmysite.com\css\sites.css -> /images/common/blog/dark-blog-comment-header-author.png
  cdn2.editmysite.com\css\sites.css -> /images/common/blog/dark-blog-comment-header.png
  cdn2.editmysite.com\css\sites.css -> /images/common/blog/dark-blog-comment-link.png
  cdn2.editmysite.com\css\sites.css -> /images/common/blog/dark-blog-comment-pointer-author.png
  cdn2.editmysite.com\css\sites.css -> /images/common/blog/dark-blog-comment-pointer.png
  cdn2.editmysite.com\css\sites.css -> /images/common/buttons/large_blue.png
  cdn2.editmysite.com\css\sites.css -> /images/common/buttons/small_blue.png
  cdn2.editmysite.com\css\sites.css -> /images/common/buttons/small_grey.png
  cdn2.editmysite.com\css\sites.css -> /images/common/checkmarks/@2x/checkmark-mini.png
  cdn2.editmysite.com\css\sites.css -> /images/common/checkmarks/checkmark-mini.png
  cdn2.editmysite.com\css\sites.css -> /images/common/form_input_bg.gif
  cdn2.editmysite.com\css\sites.css -> /images/common/lightbox/nextlabel.gif
  cdn2.editmysite.com\css\sites.css -> /images/common/lightbox/prevlabel.gif
  cdn2.editmysite.com\css\sites.css -> /images/common/magnifying-glass.png
  cdn2.editmysite.com\css\sites.css -> /images/common/search-light.png
  cdn2.editmysite.com\css\sites.css -> /images/common/search-pagination-bg.png
  cdn2.editmysite.com\css\sites.css -> /images/common/social_icons.png
  cdn2.editmysite.com\css\sites.css -> /images/loading.gif
  cdn2.editmysite.com\css\sites.css -> /images/old/button/large_grey.png
  cdn2.editmysite.com\css\sites.css -> /images/old/photoswipe/error.gif
  cdn2.editmysite.com\css\sites.css -> /images/old/photoswipe/icons.png
  cdn2.editmysite.com\css\sites.css -> /images/old/photoswipe/icons@2x.png
  cdn2.editmysite.com\css\sites.css -> /images/old/photoswipe/loader.gif
  cdn2.editmysite.com\css\sites.css -> /images/site/checkout/@2x/credit-cards.png
  cdn2.editmysite.com\css\sites.css -> /images/site/checkout/@2x/paypal.png
  cdn2.editmysite.com\css\sites.css -> /images/site/checkout/credit-cards.png
  cdn2.editmysite.com\css\sites.css -> /images/site/checkout/paypal.png
  cdn2.editmysite.com\css\sites.css -> /images/site/checkout/print.png
  cdn2.editmysite.com\css\sites.css -> /images/site/checkout/print@2x.png
  cdn2.editmysite.com\css\sites.css -> /images/util/general/blank.gif
  cdn2.editmysite.com\css\sites.css -> /images/util/general/bottom-triangle-000.png
  cdn2.editmysite.com\css\sites.css -> /images/util/general/bottom-triangle-000@2x.png
  cdn2.editmysite.com\css\sites.css -> /images/util/general/top-triangle-000.png
  cdn2.editmysite.com\css\sites.css -> /images/util/general/top-triangle-000@2x.png
  cdn2.editmysite.com\css\sites.css -> /images/util/inputs/search-input-bg.jpg
  cdn2.editmysite.com\css\sites.css -> /images/util/loading-white-w24.gif
  cdn2.editmysite.com\css\sites.css -> /images/util/spinner/spinner-dark.png
  cdn2.editmysite.com\css\sites.css -> /images/util/spinner/spinner-light.png
  cdn2.editmysite.com\css\sites.css -> /images/util/videojs/@2x/blue-bar.png
  cdn2.editmysite.com\css\sites.css -> /images/util/videojs/@2x/gradient.png
  cdn2.editmysite.com\css\sites.css -> /images/util/videojs/@2x/loading-icon.png
  cdn2.editmysite.com\css\sites.css -> /images/util/videojs/@2x/maximize-icon.png
  cdn2.editmysite.com\css\sites.css -> /images/util/videojs/@2x/minimize-icon.png
  cdn2.editmysite.com\css\sites.css -> /images/util/videojs/@2x/play-icon.png
  cdn2.editmysite.com\css\sites.css -> /images/util/videojs/@2x/sad-face.png
  cdn2.editmysite.com\css\sites.css -> /images/util/videojs/@2x/volume-filled.png
  cdn2.editmysite.com\css\sites.css -> /images/util/videojs/@2x/volume-mute.png
  cdn2.editmysite.com\css\sites.css -> /images/util/videojs/@2x/white-bar.png
  cdn2.editmysite.com\css\sites.css -> /images/util/videojs/blue-bar.png
  cdn2.editmysite.com\css\sites.css -> /images/util/videojs/gradient.png
  cdn2.editmysite.com\css\sites.css -> /images/util/videojs/loading-icon.png
  cdn2.editmysite.com\css\sites.css -> /images/util/videojs/maximize-icon.png
  cdn2.editmysite.com\css\sites.css -> /images/util/videojs/minimize-icon.png
  cdn2.editmysite.com\css\sites.css -> /images/util/videojs/play-icon.png
  cdn2.editmysite.com\css\sites.css -> /images/util/videojs/sad-face.png
  cdn2.editmysite.com\css\sites.css -> /images/util/videojs/volume-filled.png
  cdn2.editmysite.com\css\sites.css -> /images/util/videojs/volume-mute.png
  cdn2.editmysite.com\css\sites.css -> /images/util/videojs/white-bar.png
  cdn2.editmysite.com\css\sites.css -> /images/vendor/select2/select2-spinner.gif
  cdn2.editmysite.com\css\sites.css -> /images/vendor/select2/select2.png
  cdn2.editmysite.com\css\sites.css -> /images/vendor/select2/select2x2.png
  cdn2.editmysite.com\css\sites.css -> /sprites/util/videojs-sacae758aa2.png
  cdn2.editmysite.com\css\sites.css -> /sprites/util/videojs/@2x-s2aff7e7d9a.png
  cdn2.editmysite.com\css\social-icons.css -> //cdn2.editmysite.com/fonts/wSocial/wsocial.eot?cachebust=true
  cdn2.editmysite.com\css\social-icons.css -> //cdn2.editmysite.com/fonts/wSocial/wsocial.eot?cachebust=true#iefix
  cdn2.editmysite.com\css\social-icons.css -> //cdn2.editmysite.com/fonts/wSocial/wsocial.svg?cachebust=true#wsocial
  cdn2.editmysite.com\css\social-icons.css -> //cdn2.editmysite.com/fonts/wSocial/wsocial.ttf?cachebust=true
  cdn2.editmysite.com\css\social-icons.css -> //cdn2.editmysite.com/fonts/wSocial/wsocial.woff?cachebust=true
  cdn2.editmysite.com\fonts\Komika_Axis\font.css -> regular.eot
  cdn2.editmysite.com\fonts\Komika_Axis\font.css -> regular.eot?
  cdn2.editmysite.com\fonts\Komika_Axis\font.css -> regular.ttf
  contact.html -> uploads/1/2/7/7/127778265/background-images/2005408903.jpg
  files\main_style.css -> theme/images/icons.ttf
  files\main_style.css -> theme/images/icons.woff
  files\main_style.css -> theme/images/yellow_arrow.png
  files\main_style.css -> theme/images/yellow_icons.png
  gemeente.html -> uploads/1/2/7/7/127778265/background-images/2100918910.jpg
  gemeente.html -> uploads/1/2/7/7/127778265/berm-bloem_orig.png
  gemeente.html -> uploads/1/2/7/7/127778265/published/berm-1990-orig.jpg
  index.html -> uploads/1/2/7/7/127778265/background-images/633747167.jpg
  index.html -> uploads/1/2/7/7/127778265/img-0033_orig.jpg
  meer-over-wilde-bijen.html -> uploads/1/2/7/7/127778265/2kleurkoeks_orig.png
  meer-over-wilde-bijen.html -> uploads/1/2/7/7/127778265/nomada-rufipes399-ma-adw_orig.jpg
  meer-over-wilde-bijen.html -> uploads/1/2/7/7/127778265/paardebloemhommel_orig.png
  nieuws.html -> cdn-cgi/scripts/5c5dd728/cloudflare-static/email-decode.min.js
  nieuws.html -> fonts.googleapis.com/css
  nieuws.html -> like
  nieuws.html -> uploads/1/2/7/7/127778265/mbberg-2020-05-18-8471_orig.jpg
  nieuws.html -> uploads/1/2/7/7/127778265/published/274325.png
  nieuws.html -> uploads/1/2/7/7/127778265/zzd-boswerf_orig.jpeg
  nieuws\archives\06-2020.html -> ../../fonts.googleapis.com/css
  nieuws\archives\06-2020.html -> like
  nieuws\archives\08-2022.html -> ../../cdn-cgi/scripts/5c5dd728/cloudflare-static/email-decode.min.js
  nieuws\archives\08-2022.html -> ../../fonts.googleapis.com/css
  nieuws\archives\08-2022.html -> ../../uploads/1/2/7/7/127778265/mbberg-2020-05-18-8471_orig.jpg
  nieuws\archives\08-2022.html -> like
  nieuws\archives\10-2019.html -> ../../fonts.googleapis.com/css
  nieuws\archives\10-2019.html -> ../../uploads/1/2/7/7/127778265/zzd-boswerf_orig.jpeg
  nieuws\archives\10-2019.html -> like
  nieuws\archives\10-2020.html -> ../../fonts.googleapis.com/css
  nieuws\archives\10-2020.html -> ../../uploads/1/2/7/7/127778265/published/274325.png
  nieuws\archives\10-2020.html -> like
  nieuws\category\all.html -> ../../cdn-cgi/scripts/5c5dd728/cloudflare-static/email-decode.min.js
  nieuws\category\all.html -> ../../fonts.googleapis.com/css
  nieuws\category\all.html -> ../../uploads/1/2/7/7/127778265/mbberg-2020-05-18-8471_orig.jpg
  nieuws\category\all.html -> ../../uploads/1/2/7/7/127778265/published/274325.png
  nieuws\category\all.html -> ../../uploads/1/2/7/7/127778265/zzd-boswerf_orig.jpeg
  nieuws\category\all.html -> like
  nieuws\july-31st-2021.html -> ../cdn-cgi/scripts/5c5dd728/cloudflare-static/email-decode.min.js
  nieuws\july-31st-2021.html -> ../fonts.googleapis.com/css
  nieuws\july-31st-2021.html -> ../uploads/1/2/7/7/127778265/mbberg-2020-05-18-8471_orig.jpg
  nieuws\july-31st-2021.html -> like
  nieuws\kom-langs-10-en-14-oktober.html -> ../fonts.googleapis.com/css
  nieuws\kom-langs-10-en-14-oktober.html -> ../uploads/1/2/7/7/127778265/published/274325.png
  nieuws\kom-langs-10-en-14-oktober.html -> like
  nieuws\wereldbijendag-2021.html -> ../fonts.googleapis.com/css
  nieuws\wereldbijendag-2021.html -> like
  nieuws\zeist-zoemt-op-de-boswerf.html -> ../fonts.googleapis.com/css
  nieuws\zeist-zoemt-op-de-boswerf.html -> ../uploads/1/2/7/7/127778265/zzd-boswerf_orig.jpeg
  nieuws\zeist-zoemt-op-de-boswerf.html -> like
  particulieren.html -> uploads/1/2/7/7/127778265/background-images/2084077069.png
  particulieren.html -> uploads/1/2/7/7/127778265/bijenhotel_orig.png
  particulieren.html -> uploads/1/2/7/7/127778265/editor/bijennest-hoop.png
  wat-kan-jij-doen.html -> uploads/1/2/7/7/127778265/background-images/2124054347.jpg
  wat-kan-jij-doen.html -> uploads/1/2/7/7/127778265/published/41659840-diverse-people-collage-of-diverse-multi-ethnic-and-mixed-age-people-expressing-different-emotions.jpg
  wat-kan-jij-doen.html -> uploads/1/2/7/7/127778265/published/50081810-high-rise-buildings-and-new-shoots.jpg
  wat-kan-jij-doen.html -> uploads/1/2/7/7/127778265/zeist_orig.jfif
  zeist-zoemt-duurzaam.html -> uploads/1/2/7/7/127778265/background-images/247291602.jpg
```
