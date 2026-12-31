# My Homepage — New Tab (v0.2.0)

A glossy, customizable Chrome new-tab homepage. Local-first: no account, no ads, no tracking, no remote code. Everything is bundled in this folder and works offline (shortcut links themselves need internet, of course).

> নাম এখনো ঠিক হয়নি — "My Homepage" শুধু placeholder নাম। পরে Omar নাম ঠিক করলে manifest-এ বদলে দেওয়া হবে।

## কীভাবে Chrome-এ চালাবে (Load unpacked)

1. Chrome খুলে address bar-এ লেখো: `chrome://extensions`
2. উপরে ডানদিকে **Developer mode** ON করো।
3. **Load unpacked** button-এ click করো।
4. এই `extension` folder-টা select করো।
5. নতুন tab খুললেই homepage দেখা যাবে। Toolbar-এর icon click করলে ছোট popup আসবে।

English: open `chrome://extensions`, turn on Developer mode, click **Load unpacked**, select this `extension` folder, then open a new tab.

> Note: একসাথে শুধু একটা new-tab extension কাজ করে। অন্য new-tab extension থাকলে সেটা disable করে দাও।

## Basic version-এ যা আছে

- সময় অনুযায়ী greeting + নিজের নাম, date, live clock
- Search bar (Chrome-এর default search engine ব্যবহার করে) + **Ctrl+K** দিয়ে shortcut খোঁজা
- **Google apps grid (9-dot) button** — Gmail, Drive, Docs, Sheets, Calendar, YouTube, Maps, Photos, Translate, Meet, News, Gemini
- Group অনুযায়ী shortcut card: Chat / Sell / Money / Ship (preset বদলালে group বদলায়)
- Shortcut add / edit / delete, group add / rename / delete
- **Drag-and-drop** দিয়ে shortcut ও group card সাজানো — সাজানো অবস্থা save থাকে
- **Customize button**: dark/light, background (gradient, animated aurora, minimal, নিজের ছবি upload), glass blur, widget on/off, নাম/daily message, preset (Business/Seller, Normal, Student, Minimal), export/import settings, reset
- Today to-do list + progress bar
- Copy Templates — এক click-এ copy
- Focus timer 25:00
- আসল brand-style shortcut icon (WhatsApp, Gmail, eBay, PayPal, DHL ইত্যাদি) — সব icon code-এর ভিতরে bundled SVG, কোনো remote request যায় না, offline-এও দেখা যায়। নিজে যোগ করা অজানা site-এর জন্য letter tile
- আসল weather — Open-Meteo (free, API key লাগে না) থেকে temperature + condition + sunrise/sunset; Customize-এ শহর বদলানো যায়, চাইলে "Use my location" button-এ click করে নিজের location-এর weather (শুধু তখনই location চাওয়া হয়)
- সব data এই computer-এই save হয় (`chrome.storage.local`)

## Permissions (কেন লাগে)

- `storage` — তোমার shortcut, task, template আর settings save রাখার জন্য।
- `search` — search bar থেকে Chrome-এর নিজের default search engine দিয়ে search করার জন্য (default engine বদলানো হয় না)।
- `geolocation` (optional) — শুধু Customize-এ "Use my location for weather" button-এ click করলে Chrome permission চাইবে; না দিলে শহরের নাম দিয়েই weather চলবে। Location শুধু weather আনার জন্য Open-Meteo-তে পাঠানো হয়, save থাকে এই computer-এই (3 decimal পর্যন্ত round করে)।

Weather-এর জন্য কোনো host permission লাগে না — Open-Meteo CORS-open। শহরের নাম weather খোঁজার জন্য Open-Meteo-তে যায়, আর কিছু বাইরে পাঠানো হয় না।

## Known limits (basic version)

- Weather আসতে internet লাগে; offline হলে শেষ দেখা temperature বা placeholder দেখায়।
- Shortcut icon হাতে-আঁকা brand-style SVG — আসল logo file নয়, favicon-ও আনা হয় না, যাতে কোনো remote request না যায়।
- Sync নেই — data শুধু এই Chrome profile-এ। Export করে backup রাখা যায়।
- Popup থেকে preset বদলালে homepage-এর Customize থেকে preset apply করতে হয়।

## পরে update-এর idea

Bookmark import, workspace (এক click-এ পুরো tab set খোলা), sync/backup, keyboard shortcut আরো, নিজের নাম/logo ঠিক করা, privacy policy + website, তারপর Chrome Web Store publish (developer account + এককালীন fee লাগবে — publish-এর আগে Omar-এর সিদ্ধান্ত)।
