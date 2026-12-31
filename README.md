# My Homepage — New Tab (v0.2.12)

A glossy, customizable Chrome new-tab homepage. Local-first: optional Google sign-in for your name/photo, no ads, no tracking, no remote code. Everything is bundled in this folder and works offline (shortcut links themselves need internet, of course).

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

- User-এর নাম ও profile উপরে বামদিকে (transparent, কোনো background/border নেই); profile-এ click করলে glass profile menu খোলে — **Continue with Google** দিয়ে sign in করলে নাম আর profile photo automatically বসে যায়, greeting-এও প্রথম নাম typing animation-এ আসে; weather, notification, settings, Google apps ও Customize উপরে ডানদিকে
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
- `identity` — **Continue with Google** sign-in-এর জন্য। Chrome নিজে Google-এর sign-in/consent window খোলে (`chrome.identity` OAuth); extension কখনো password দেখে না, চায়ও না। Sign in হলে Google থেকে শুধু নাম, email আর profile photo আসে, সেগুলো এই computer-এই save হয়। কোনো token save করা হয় না।
- `identity.email` — sign in করা Chrome profile-এর email জানার জন্য (profile menu-তে দেখানোর জন্য, আর OAuth setup-এর আগে fallback হিসেবে)।
- Host permission `https://www.googleapis.com/*` — শুধু Google-এর userinfo endpoint (`/oauth2/v3/userinfo`) থেকে নাম/email/photo আনার জন্য। অন্য কোনো host-এ এই permission দিয়ে request যায় না।
- `geolocation` (optional) — শুধু Customize-এ "Use my location for weather" button-এ click করলে Chrome permission চাইবে; না দিলে শহরের নাম দিয়েই weather চলবে। Location শুধু weather আনার জন্য Open-Meteo-তে পাঠানো হয়, save থাকে এই computer-এই (3 decimal পর্যন্ত round করে)।

Weather-এর জন্য কোনো host permission লাগে না — Open-Meteo CORS-open। শহরের নাম weather খোঁজার জন্য Open-Meteo-তে যায়, আর কিছু বাইরে পাঠানো হয় না।

## Google sign-in কীভাবে কাজ করে (আর চালু করতে যা লাগবে)

Extension-এ sign-in-এর standard নিয়মই ব্যবহার করা হয়েছে: `chrome.identity` OAuth।

1. Profile-এ click → **Continue with Google**।
2. Chrome নিজে Google-এর sign-in/consent window খোলে। Password শুধু Google-এর কাছেই যায় — extension কখনো password দেখে না।
3. রাজি হলে extension Google-এর userinfo থেকে নাম, email, profile photo পায়; নাম/photo উপরে বামদিকে আর greeting-এ automatically বসে যায়। Sign out করলে cached token মুছে যায় আর profile আগের অবস্থায় ফিরে যায়।
4. Profile তথ্য শুধু এই computer-এ save হয় (`chrome.storage.local`-এর আলাদা key-তে)। Settings **export/import-এ email/photo/token কখনো যায় না** (privacy-র জন্য বাদ রাখা হয়েছে)।
5. Apple / Microsoft / GitHub sign-in-এর জন্য নিজের backend OAuth server লাগে, তাই menu-তে ওগুলো এখন disabled "coming later" — ভুয়া sign-in বানানো হয়নি।
6. Web preview (Vercel)-এ sign-in হয় না — সেখানে button click করলে বলা হয় sign-in installed extension-এ কাজ করে।

### চালু করার ধাপ (একবার, free)

এখন `manifest.json`-এ `oauth2.client_id` placeholder আছে (`YOUR_GOOGLE_OAUTH_CLIENT_ID...`), তাই button click করলে "setup pending" message দেখায় — ভাঙা error নয়। আসল sign-in চালু করতে:

1. [Google Cloud Console](https://console.cloud.google.com)-এ free একটা project বানাও (billing লাগবে না)।
2. **APIs & Services → OAuth consent screen**: External, app-এর নাম আর তোমার email দাও, scopes-এ `openid`, `email`, `profile` রাখো। Test mode-এ থাকলে নিজের Google account-টা test user হিসেবে যোগ করো।
3. Extension-টা Chrome-এ Load unpacked করে `chrome://extensions` থেকে তার **Extension ID**-টা copy করো। (পরে Chrome Web Store-এ publish হলে store-এর দেওয়া ID ব্যবহার করতে হবে — তখন client ID-ও সেই ID দিয়ে বানাতে হবে।)
4. **APIs & Services → Credentials → Create credentials → OAuth client ID → Application type: Chrome extension**, Item ID-তে ওই Extension ID বসাও।
5. পাওয়া client ID-টা `manifest.json`-এর `oauth2.client_id`-তে placeholder-এর জায়গায় বসাও, extension reload করো — ব্যস, Continue with Google আসলভাবে কাজ করবে।

### Chrome sync নিয়ে note

Chrome-এ sign in করা থাকলে `chrome.storage.sync` দিয়ে settings sync করা যায়, কিন্তু sync-এর quota ছোট (মোট ~100KB, প্রতি item ~8KB) — shortcut/task/template সহ পুরো settings JSON সহজেই এর বেশি হয়ে যাবে, তাই জোর করে sync চালু করা হয়নি। পরে চাইলে শুধু ছোট settings (নাম, theme, background পছন্দ) sync করে বড় data local রাখা যেতে পারে — সেটা আলাদা সিদ্ধান্ত।

## Known limits (basic version)

- Weather আসতে internet লাগে; offline হলে শেষ দেখা temperature বা placeholder দেখায়।
- পরিচিত brand icon হাতে-আঁকা brand-style SVG — আসল logo file নয়। অজানা site-এর icon Chrome-এর favicon API থেকে আসে (শুধু extension-এর ভিতরে); web preview-তে সেখানে পরিষ্কার letter tile দেখায়। কোনো remote favicon service ব্যবহার হয় না।
- Sync নেই — data শুধু এই Chrome profile-এ (কারণ উপরে Chrome sync note-এ)। Export করে backup রাখা যায়; export-এ Google profile-এর email/photo থাকে না।
- Google sign-in-এর code তৈরি, কিন্তু Google Cloud OAuth client ID বসানো বাকি (উপরে ধাপগুলো) — ততদিন button-এ "setup pending" message দেখাবে।
- Popup থেকে preset বদলালে homepage-এর Customize থেকে preset apply করতে হয়।

## পরে update-এর idea

Bookmark import, workspace (এক click-এ পুরো tab set খোলা), sync/backup, keyboard shortcut আরো, নিজের নাম/logo ঠিক করা, privacy policy + website, তারপর Chrome Web Store publish (developer account + এককালীন fee লাগবে — publish-এর আগে Omar-এর সিদ্ধান্ত)।

## Icon license

- ছোট UI icon (notification bell, settings gear, Customize, search, weather, focus, edit/delete ইত্যাদি): **Lucide** icon set (v0.469.0), ISC License — build-এর সময় download করে `ui-icons.js`-এ bundled করা হয়েছে; runtime-এ কোনো remote request যায় না, offline-এও সব icon দেখা যায়। Lucide copyright: portions held by Cole Bemis 2013-2022 as part of Feather (MIT); all other copyright held by Lucide Contributors 2022. ISC license text: https://lucide.dev/license
- Brand shortcut icon (WhatsApp, Gmail ইত্যাদি) আগের মতোই bundled brand-style SVG, আসল logo file নয়।

## Default category (v0.2.14)

সাধারণ user-এর জন্য default ৪টা category card: **Chat** (WhatsApp, Messenger, Gmail, Telegram, Instagram, Facebook, Slack), **AI** (ChatGPT, Gemini, Claude, Copilot, Perplexity, DeepSeek, Midjourney), **Shopping** (Amazon, Daraz, Alibaba, AliExpress, eBay, Etsy), **Money** (Binance, PayPal, Wise, Stripe, Revolut, Coinbase)। পুরনো untouched default (Chat/Sell/Money/Ship) থাকলে একবার automatically নতুন default-এ বদলে যাবে; নিজে সাজানো shortcut থাকলে সেগুলো একদমই বদলানো হবে না।
