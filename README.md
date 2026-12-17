# معلم — Maalem

منصة للعمال اليدويين في المغرب: العميل كيقلّب على سباك، كهربائي، صباغ، معلم بناء، نجار، مبلط، حداد ولا جباص حسب المدينة، وكيعيّط ليه ولا كيكتب ليه فواتساب مباشرة.

**نسخة أولى للعرض (v1).** كل البيانات تجريبية، وأرقام الهاتف غير حقيقية.

A first version of a marketplace for manual workers in Morocco. Clients filter by trade, town and emergency service, then call or message a worker on WhatsApp. Arabic (RTL) is the primary language, French is a tap away.

## What v1 does

- **Client view** — filter by trade (8 trades), town (8 towns) and "emergency service only"; each card shows the trade, years of experience, the area covered, the phone number and a short note; tap a card for the full details.
- **Worker view** — a worker fills a short form (name, phone, trade, town, area, years, note, emergency) and his card is saved on his own device; he can edit or delete it.
- **Contact** — a `tel:` link and a `wa.me` link. Nothing else.
- **Bilingual** — Arabic (right-to-left, default) and French, remembered between visits.
- **Installable PWA** — web app manifest plus a service worker, so the app opens offline once visited.

## What v1 does not do

- No backend, no accounts, no login, no payments, no messaging inside the app.
- No server-side search, ratings, reviews, photos or verification of workers.
- A card added by a worker lives only in that browser on that device (localStorage). Clearing site data erases it.

## Demo data

`data.js` holds 14 demonstration cards with fictitious names and phone numbers in the `06 00 00 00 0X` range. The app labels them as demo in the header banner, on every card and inside the detail sheet.

## Files

```
index.html            markup and static text
styles.css            plain surfaces, one ink tone, no imagery of people
data.js               trades, towns, seeded demo cards
app.js                rendering, filters, worker form, language switch
sw.js                 offline cache (app shell)
manifest.webmanifest  install metadata
icon-192.png
icon-512.png
icon-maskable-512.png  app icons
```

## Run locally

```bash
python3 -m http.server 8123
# open http://localhost:8123/
```

## Next step

A small shared backend (Supabase free tier is enough) so a card a worker adds is visible to every client, with a phone verification step before a card goes live.
