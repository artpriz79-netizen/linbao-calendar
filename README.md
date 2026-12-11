# 靈寶畢法 — Linbao Bifa Calendar 2.0

Standalone multilingual static web application. No server, API key, account or external translation service is required. Russian, Ukrainian, English, German, Spanish and French interface and calendar commentary. Chinese terms and trigram symbols are retained.

## Publish on GitHub Pages

1. Create a separate public repository named `linbao-calendar` (do not mix with business repositories).
2. Upload `index.html`, `.nojekyll` and optionally this README at the root of the main branch.
3. Repository Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main → Folder: /(root) → Save.
4. Open the published site from Settings → Pages → Visit site. Confirm it works over HTTPS on a phone.
5. Generate a QR code from the actual verified public URL, then insert it in the printed book. Keep the same URL for later updates. A publisher-owned domain is preferable if long-term control is needed.

Expected project URL format: `https://<username>.github.io/linbao-calendar/` (not active until Pages has been enabled and publication verified).

## Usage

Select a city example or enter latitude, longitude and IANA time zone manually. The city automatically selected at startup is only an example from the device's time zone, not a determination of the user's location. The optional My location button requests browser permission for coordinates; check the time zone afterwards. Manual solar noon adjusts the selected day's symbolic trigram times only. The annual CSV uses computed values, not the manual override. Geolocation generally requires HTTPS; all other computations are offline-capable when the HTML file is saved locally and opened in a browser.

Select a language and date, a historical or geographically adapted seasonal model, and optionally a start date and chapter. The app preserves the original Chinese labels. Astronomy is approximate for 1900–2100. The local civil day is used for the sexagenary date; the Chinese lunar month is not computed. The four-season classification is based on the solar position at local noon; a seasonal term occurring during the day is displayed separately. Not a medical device or an automatic training prescription. Do not interrupt sleep or perform forceful or breath-holding exercises on the basis of the calendar.

Sources: Hong Kong Observatory, 24 Solar Terms; US Naval Observatory, Approximate Solar Coordinates; Linbao Bifa, chapters II–VIII. The southern seasonal adaptation and eighteen-day calendar convention are modern editorial reconstructions.
