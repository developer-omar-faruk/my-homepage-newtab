# My Homepage — New Tab (v0.2.10)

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

- User-এর নাম ও profile উপরে বামদিকে glass pill-এ; weather, notification, settings, Google apps ও Customize উপরে ডানদিকে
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
- আসল brand-style shortcut icon (WhatsApp, Gmail, eBay, PayPal, DHL ইত্যাদি) — সব icon code-এর ভিতরে bundled SVG, কোনো remote request যায় না, offline-এও দেখা যায়। নিজে shortcut যোগ করলেই icon automatically আসে — পরিচিত site-এ bundled brand icon, অন্য site-এ Chrome-এর নিজের favicon (site-এর আসল ছোট icon); নাম খালি রাখলে website-এর নাম থেকে automatically নাম বসে। সব icon-এর height/size এক সমান, সারি ধরে সাজানো
- আসল weather — Open-Meteo (free, API key লাগে না) থেকে temperature + condition + sunrise/sunset; Customize-এ শহর বদলানো যায়, চাইলে "Use my location" button-এ click করে নিজের location-এর weather (শুধু তখনই location চাওয়া হয়)
- সব data এই computer-এই save হয় (`chrome.storage.local`)

## Permissions (কেন লাগে)

- `storage` — তোমার shortcut, task, template আর settings save রাখার জন্য।
- `search` — search bar থেকে Chrome-এর নিজের default search engine দিয়ে search করার জন্য (default engine বদলানো হয় না)।
- `favicon` — তুমি নিজে যে site shortcut হিসেবে যোগ করো, তার আসল icon (favicon) automatically দেখানোর জন্য। Chrome নিজে এই icon দেয় (`/_favicon/` API) — কোনো বাইরের favicon service-এ request যায় না, তোমার shortcut list কারো কাছে পাঠানো হয় না।
- `geolocation` (optional) — শুধু Customize-এ "Use my location for weather" button-এ click করলে Chrome permission চাইবে; না দিলে শহরের নাম দিয়েই weather চলবে। Location শুধু weather আনার জন্য Open-Meteo-তে পাঠানো হয়, save থাকে এই computer-এই (3 decimal পর্যন্ত round করে)।

Weather-এর জন্য কোনো host permission লাগে না — Open-Meteo CORS-open। শহরের নাম weather খোঁজার জন্য Open-Meteo-তে যায়, আর কিছু বাইরে পাঠানো হয় না।

## Known limits (basic version)

- Weather আসতে internet লাগে; offline হলে শেষ দেখা temperature বা placeholder দেখায়।
- পরিচিত brand icon হাতে-আঁকা brand-style SVG — আসল logo file নয়। অজানা site-এর icon Chrome-এর favicon API থেকে আসে (শুধু extension-এর ভিতরে); web preview-তে সেখানে পরিষ্কার letter tile দেখায়। কোনো remote favicon service ব্যবহার হয় না।
- Sync নেই — data শুধু এই Chrome profile-এ। Export করে backup রাখা যায়।
- Popup থেকে preset বদলালে homepage-এর Customize থেকে preset apply করতে হয়।

## পরে update-এর idea

Bookmark import, workspace (এক click-এ পুরো tab set খোলা), sync/backup, keyboard shortcut আরো, নিজের নাম/logo ঠিক করা, privacy policy + website, তারপর Chrome Web Store publish (developer account + এককালীন fee লাগবে — publish-এর আগে Omar-এর সিদ্ধান্ত)।

## Icon license

- ছোট UI icon (notification bell, settings gear, Customize, search, weather, focus, edit/delete ইত্যাদি): **Lucide** icon set (v0.469.0), ISC License — build-এর সময় download করে `ui-icons.js`-এ bundled করা হয়েছে; runtime-এ কোনো remote request যায় না, offline-এও সব icon দেখা যায়। Lucide copyright: portions held by Cole Bemis 2013-2022 as part of Feather (MIT); all other copyright held by Lucide Contributors 2022. ISC license text: https://lucide.dev/license
- Brand shortcut icon (WhatsApp, Gmail ইত্যাদি) আগের মতোই bundled brand-style SVG, আসল logo file নয়।
