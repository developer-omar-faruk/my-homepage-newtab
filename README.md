# Daynest — New Tab (v0.2.44)

A glossy, customizable Chrome new-tab homepage. Local-first: optional Google sign-in for your name/photo, no ads, no tracking, no remote code in the extension. Everything is bundled in this folder and works offline (shortcut links themselves need internet, of course).

> নাম এখন **Daynest** (working name, Omar চাইলে পরে বদলানো যাবে) — sunrise + nest logo সহ। Chrome Web Store-এ publish-এর আগে নামটা আবার check করে নিতে হবে।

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
- **Google apps grid (9-dot) button** — full default Google app launcher set, 36 services (Account, Search, Maps, YouTube, Play, News, Gmail, Meet, Chat, Contacts, Drive, Calendar, Translate, Photos, Shopping, Finance, Docs, Sheets, Slides, Books, Blogger, Keep, Earth, Saved, Arts and Culture, Google Ads, Merchant Center, Travel, Forms, Store, Gemini, NotebookLM, Classroom, Tasks, Chrome, My Ad Center), scrollable panel
- Group অনুযায়ী shortcut card: Work / Chat / AI / Shopping (preset বদলালে group বদলায়)
- Shortcut add / edit / delete, group add / rename / delete
- **Drag-and-drop** দিয়ে shortcut ও group card সাজানো — সাজানো অবস্থা save থাকে
- **Customize button**: **Background & Themes** section — Light/Dark/Auto theme + thumbnail background grid (Aurora Light, Sky, Peach, Mint, Aurora Dark, Night, Minimal, Animal/Nature/Hills/Motivation photo, নিজের ছবি upload), glass blur, widget on/off, নাম/daily message, preset (Everyday, Normal, Student, Minimal), export/import settings, reset
- Today to-do list + progress bar
- Copy Templates — এক click-এ copy
- Focus timer 25:00 (refresh/new tab-এও save থাকে)
- **Bookmarks (Option A)** — top bar-এ Bookmarks button default-ভাবেই সবসময় থাকে (Settings-এ কোনো on/off toggle নেই); click করলে glass panel-এ এক flat list (কোনো category/folder নেই) + search। Extension-এ Chrome permission দিলে তোমার আসল Chrome bookmarks automatically আসে এবং Work / Chat / AI / Shopping card-এ one-click shortcut tile হয়ে import হয় (domain দেখে category, unknown গুলো Work-এ, Money skip; panel-এর **Import bookmarks into cards** button দিয়ে আবার import করা যায়); web demo-তে manually add করলেও একইভাবে card-এ যায়, delete-ও করা যায়
- Today task-এ tag + time chip (যেমন Messages 9:30 AM); নতুন task যোগ করার সময় tag/time দেওয়া যায়
- Add/Edit/Delete-এ browser-এর পুরনো popup-এর বদলে glossy in-UI modal
- Search-এর নিচে **Recent websites** chips — সম্প্রতি খোলা site গুলো (favicon + নাম), click করলেই আবার সেই site-এ যাওয়া যায়। একই site আবার খুললে duplicate হয় না, সামনে চলে আসে; সর্বোচ্চ ৭টা। Extension-এ "Show recent" click করে history permission দিলে browser-এর recent site auto আসে ও update হয়; web demo-তে এই page থেকে খোলা site গুলোই locally track হয়
- Bell button-এ আসল notification panel (বাকি Today task, focus, weather, sign-in অবস্থা — ভুয়া notification নেই, task বাকি থাকলেই orange dot); footer link প্রতিটা নিজের section-এ যায়
- সব লেখা normal user-এর জন্য ("Made for everyone"); profile-এর নিচে preset-এর নাম (Everyday/Normal/Student/Minimal) preset বদলালে বদলায়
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
- `bookmarks` (optional) — শুধু Bookmarks button/panel-এ click করলে (বা panel-এর Allow button-এ) Chrome permission চাইবে। দিলে তোমার Chrome bookmarks পড়ে flat list-এ দেখানো হয় এবং Work/Chat/AI/Shopping card-এ shortcut tile হিসেবে import হয়; কোথাও পাঠানো হয় না, Chrome-এর bookmark বদলানো/মোছা হয় না। না দিলে manually add করা bookmark দিয়েই চলবে।
- `topSites` (optional) — শুধু "Allow my shortcuts" / "Bring my Chrome shortcuts" / Import button-এ click করলে bookmarks-এর সাথে একসাথে permission চাইবে। Chrome-এর new-tab shortcut আসলে most-visited site, bookmark নয় — তাই এটা ছাড়া তোমার browser shortcut card-এ আসে না। দিলে সেই site গুলো Work/Chat/AI/Shopping card-এ import হয়; কোথাও পাঠানো হয় না।
- `history` (optional) — শুধু "Show recent" chip-এ click করলে Chrome permission চাইবে। দিলে recent website chips-এ তোমার সর্বশেষ খোলা site গুলো (domain অনুযায়ী dedupe, সর্বোচ্চ ৭টা) দেখানো হয় এবং browser-এর সাথে auto update হয়; history কোথাও পাঠানো বা save করা হয় না। না দিলে chips-এ "Show recent" button-ই থাকবে।
- `geolocation` (optional) — শুধু Customize-এ "Use my location for weather" button-এ click করলে Chrome permission চাইবে; না দিলে শহরের নাম দিয়েই weather চলবে। Location শুধু weather আনার জন্য Open-Meteo-তে পাঠানো হয়, save থাকে এই computer-এই (3 decimal পর্যন্ত round করে)।

Weather-এর জন্য কোনো host permission লাগে না — Open-Meteo CORS-open। শহরের নাম weather খোঁজার জন্য Open-Meteo-তে যায়, আর কিছু বাইরে পাঠানো হয় না।

## Google sign-in কীভাবে কাজ করে

Google Cloud project তৈরি হয়ে গেছে: **my-homepage-new-tab** (project number 259353465933)। OAuth consent screen External, এখন **Testing** mode-এ, scopes শুধু `openid`, `email`, `profile`, test user হিসেবে Omar-এর Google account যোগ করা। Testing mode-এ শুধু test user-রাই sign in করতে পারবে — সবার জন্য খুলতে হলে পরে consent screen **Publish** করতে হবে।

### Web demo (Vercel) — এখন আসল sign-in কাজ করে (v0.2.15)

1. Profile-এ click → **Continue with Google**।
2. Google Identity Services-এর window খোলে; Google নিজে sign-in/consent নেয়। Password শুধু Google-এর কাছেই যায় — page কখনো password দেখে না।
3. রাজি হলে Google-এর userinfo থেকে নাম, email, profile photo আসে; নাম/photo উপরে বামদিকে আর greeting-এ automatically বসে যায়। Sign out করলে profile মুছে যায় আর Google token revoke করা হয়।
4. Web OAuth client ID (public, secret নয়): `259353465933-4st7b7msvje3bsbho3v2qf8aghv7ai2r.apps.googleusercontent.com` — authorized origin `https://my-homepage-newtab.vercel.app` আর `http://localhost`। কোনো client secret কোথাও ব্যবহার হয় না।
5. Google-এর sign-in script শুধু web page-এ (http/https) load হয় — extension page-এ কখনো remote code load হয় না (MV3 নিয়ম)।

### Extension — আরেকটা client ID লাগবে (বাকি ধাপ)

Extension-এ standard `chrome.identity` OAuth ব্যবহার করা হয়েছে, কিন্তু সেটার জন্য **Chrome extension** type-এর আলাদা OAuth client লাগে — web client ID `manifest.json`-এর `oauth2.client_id`-তে বসালে কাজ করবে না, তাই এখনো placeholder আছে আর button-এ "setup pending" message দেখায়। চালু করতে:

1. Extension-টা Chrome-এ Load unpacked করে `chrome://extensions` থেকে তার **Extension ID**-টা copy করো। (পরে Chrome Web Store-এ publish হলে store-এর দেওয়া ID ব্যবহার করতে হবে — তখন client ID-ও সেই ID দিয়ে বানাতে হবে।)
2. [Google Cloud Console](https://console.cloud.google.com)-এর একই **my-homepage-new-tab** project-এ **APIs & Services → Credentials → Create credentials → OAuth client ID → Application type: Chrome extension**, Item ID-তে ওই Extension ID বসাও।
3. পাওয়া client ID-টা `manifest.json`-এর `oauth2.client_id`-তে placeholder-এর জায়গায় বসাও, extension reload করো — ব্যস, extension-এও Continue with Google আসলভাবে কাজ করবে।

Profile তথ্য শুধু এই computer-এ save হয় (extension-এ `chrome.storage.local`-এর আলাদা key-তে, web-এ localStorage-এ)। Settings **export/import-এ email/photo/token কখনো যায় না** (privacy-র জন্য বাদ রাখা হয়েছে)। কোনো token save করা হয় না। Apple / Microsoft / GitHub sign-in-এর জন্য নিজের backend OAuth server লাগে, তাই menu-তে ওগুলো এখন disabled "coming later" — ভুয়া sign-in বানানো হয়নি।

### Chrome sync নিয়ে note

Chrome-এ sign in করা থাকলে `chrome.storage.sync` দিয়ে settings sync করা যায়, কিন্তু sync-এর quota ছোট (মোট ~100KB, প্রতি item ~8KB) — shortcut/task/template সহ পুরো settings JSON সহজেই এর বেশি হয়ে যাবে, তাই জোর করে sync চালু করা হয়নি। পরে চাইলে শুধু ছোট settings (নাম, theme, background পছন্দ) sync করে বড় data local রাখা যেতে পারে — সেটা আলাদা সিদ্ধান্ত।

## Known limits (basic version)

- Weather আসতে internet লাগে; offline হলে শেষ দেখা temperature বা placeholder দেখায়।
- পরিচিত brand icon হাতে-আঁকা brand-style SVG — আসল logo file নয়। অজানা site-এর icon Chrome-এর favicon API থেকে আসে (শুধু extension-এর ভিতরে); web preview-তে সেখানে পরিষ্কার letter tile দেখায়। কোনো remote favicon service ব্যবহার হয় না।
- Sync নেই — data শুধু এই Chrome profile-এ (কারণ উপরে Chrome sync note-এ)। Export করে backup রাখা যায়; export-এ Google profile-এর email/photo থাকে না।
- Google sign-in web demo-তে চালু (Testing mode — শুধু test user); extension-এ Chrome-extension OAuth client ID বসানো বাকি (উপরে ধাপগুলো) — ততদিন extension-এর button-এ "setup pending" message দেখাবে।
- Popup থেকে preset বদলালে homepage-এর Customize থেকে preset apply করতে হয়।

## পরে update-এর idea

Bookmark import, workspace (এক click-এ পুরো tab set খোলা), sync/backup, keyboard shortcut আরো, নিজের নাম/logo ঠিক করা, privacy policy + website, তারপর Chrome Web Store publish (developer account + এককালীন fee লাগবে — publish-এর আগে Omar-এর সিদ্ধান্ত)।

## Icon license

- ছোট UI icon (notification bell, settings gear, Customize, search, weather, focus, edit/delete ইত্যাদি): **Lucide** icon set (v0.469.0), ISC License — build-এর সময় download করে `ui-icons.js`-এ bundled করা হয়েছে; runtime-এ কোনো remote request যায় না, offline-এও সব icon দেখা যায়। Lucide copyright: portions held by Cole Bemis 2013-2022 as part of Feather (MIT); all other copyright held by Lucide Contributors 2022. ISC license text: https://lucide.dev/license
- Brand shortcut icon (WhatsApp, Gmail ইত্যাদি) আগের মতোই bundled brand-style SVG, আসল logo file নয়।

## Default category (v0.2.14)

সাধারণ user-এর জন্য default ৪টা category card: **Chat** (WhatsApp, Messenger, Gmail, Telegram, Instagram, Facebook, Slack), **AI** (ChatGPT, Gemini, Claude, Copilot, Perplexity, DeepSeek, Midjourney), **Shopping** (Amazon, Daraz, Alibaba, AliExpress, eBay, Etsy), **Money** (Binance, PayPal, Wise, Stripe, Revolut, Coinbase)। পুরনো untouched default থাকলে একবার automatically নতুন default-এ বদলে যাবে; নিজে সাজানো shortcut থাকলে সেগুলো একদমই বদলানো হবে না।


## v0.2.19 final polish

- Dark mode softer glossy glass (search/cards/panels less heavy navy); disabled Apple/Microsoft/GitHub sign-in text readable.
- Weather failure state is graceful: "Weather unavailable" + city, no `--°`, no repeated date line under the clock; sunrise/sunset only when real weather data loaded.
- Favicon links (32/128 + apple-touch) so the web demo no longer 404s `favicon.ico`.
- Accessibility: visible focus rings (light + dark), aria labels, small-text contrast, Esc closes panels/modal, reduced-motion respected.
- Verified at 1920/1366/1280/1024: footer edges align with content, chips filter + All reset, card-to-card gap unchanged, Daynest name/logo everywhere, no placeholder/seller wording in the UI.
- Still external (not faked): extension Google sign-in needs a Chrome-extension OAuth client created with the extension Item ID; consent screen is in Testing mode (test users only); Chrome Web Store publish + final zip only on Omar's word.

## v0.2.20

- Settings/Customize panel: click outside to close, slide-in on open and slide-out (~230ms) on close (outside click, Esc, close button, gear/Customize toggle); reduced-motion safe. Apps/bell/profile panels share the slide-in and already close on outside click.

## v0.2.21

- Guest default name is **User** (greeting + profile). Google sign-in fills the animated greeting with your Google given name automatically. A name typed in Settings/Customize wins until the next sign-in. Existing saved custom names are preserved; only the old default placeholder becomes User. Sign-out returns to User.

## v0.2.25

- Today defaults are now just 2 common tasks (Reply to messages, Check today's calendar), starting at 0 of 2 done. Exact old 5-task defaults migrate automatically; customized tasks stay untouched.

## v0.2.22

- Settings/Customize-এ নতুন **Background & Themes** section: Light / Dark / Auto theme button, আর thumbnail grid থেকে background বাছাই — gradient/aurora/minimal-এর পাশাপাশি Animal, Nature, Hills, Motivation photo background (extension-এর ভিতরে bundled `backgrounds/*.webp`, offline কাজ করে) ও নিজের ছবি upload. Photo background-এ soft overlay থাকে যাতে লেখা/card পড়া যায়. পছন্দ save থাকে, export/import-এ background id যায় (upload করা ছবি আগের মতোই).

## v0.2.24

- Greeting name always matches the saved Google profile (reset/import included); manual Settings name still wins until next sign-in.
- Weather-unavailable state is now a small muted dash; Today defaults start at 0 done; top bar compacts cleanly at small widths; search shortcut label is platform-aware (Ctrl K / ⌘ K); clicking a template card copies it.

## v0.2.23

- Removed the leftover CSS bubble circle that reappeared in the top-left corner on photo backgrounds; all gradient/photo backgrounds are clean, no bubble/glow orbs anywhere.

## v0.2.26

- Right-side scrollbar hidden everywhere (page, panels, modal, popup); scrolling still works with wheel, touch and keyboard.

## v0.2.27

- Navbar search on scroll: when the main search bar scrolls under the sticky navbar, a compact glossy search appears on the right side of the navbar (same search/URL behaviour, Ctrl+K focuses the visible one); it hides again when the main search bar is back in view.

## v0.2.28

- Full UI audit fix: navbar search height now matches the other topbar items (44px), so the navbar does not grow when it appears.

## v0.2.29

- Audit improvements: chips + Focus stay on one row on laptop/small widths; Customize panel has a fixed head, scrolling body and a "Scroll for more" fade hint; Today card has a helpful hint line; bell panel text wraps instead of clipping; Daily message is a textarea so the full text is visible; shorter laptop screens bring templates nearer the fold; small-width footer stacks tidily.

## v0.2.30

- Background & Themes fixed: Light / Dark / Photos categories; picking a dark background switches to Dark theme (and a light background to Light) with a toast; Sky/Peach/Mint now have proper dark variants so gradients visibly change in Dark theme; every background × theme combination stays readable.
- Customize panel stays open after preset/reset modal confirm.
- Edit/delete buttons are larger, visible on keyboard focus and touch, and edit modals include Delete.
- Undo toast for deleting a shortcut, group, task or template (restores the exact item and position).
- Uploaded custom backgrounds are resized (max 1920px) and compressed (WebP/JPEG) before saving.

## v0.2.31

- Focus timer persists across refresh and new tabs: running sessions resume from their saved end time, paused sessions keep remaining time, finishing while away shows complete, and the bell shows running/paused/complete status.

## v0.2.36

- Recent websites chips replace the old filter chips under search: favicon + name, click to return, deduped by domain (max 7). Extension asks the optional `history` permission only on "Show recent" click; web demo tracks sites opened from the page locally.

## v0.2.37

- Bookmark-to-cards import: after bookmarks permission, saved Chrome bookmarks become one-click tiles in Work / Chat / AI / Shopping cards (known-domain classification first, then keyword rules in domain/title/url — shop/store/mart/market/ecommerce -> Shopping, ai/chatbot/gpt -> AI, chat/mail/messenger -> Chat — unknown -> Work, Money skipped, deduped, max 12 per card, toast with counts). Auto-import once on first grant; re-import anytime from the panel button. Manual web-demo bookmarks classify the same way. Default Everyday cards are now Work / Chat / AI / Shopping (untouched old defaults migrate; customized groups, including a custom Money group, are preserved).

## v0.2.38

- Search focus is now subtle like Chrome's default search: clicking the main search bar or the navbar search (on scroll) no longer shows a strong coloured border/outline — only a soft neutral shadow lift, in light and dark. Keyboard focus keeps a gentle soft ring. Navbar search now appears once the main search bar is about one-third scrolled away (its top third passes under the navbar), not only when fully gone.

## v0.2.39

- Recent row background removed: recent-site chips, the empty hint and the "Show recent" action are now fully transparent (no glass fill, border, shadow or blur) so they blend with the page background in light and dark, with only a soft hover tint. The dark "Recent" label pill stays.
- Google apps grid expanded from 12 to the full default Google app launcher set (36 services: Account, Search, Maps, YouTube, Play, News, Gmail, Meet, Chat, Contacts, Drive, Calendar, Translate, Photos, Shopping, Finance, Docs, Sheets, Slides, Books, Blogger, Keep, Earth, Saved, Arts and Culture, Google Ads, Merchant Center, Travel, Forms, Store, Gemini, NotebookLM, Classroom, Tasks, Chrome, My Ad Center) in a scrollable glossy panel with an icon and correct link for each. The exact launcher set varies by account/region; account-specific entries (e.g. Business Profile, Google One, Wallet, Password Manager, Analytics, YouTube Studio, Chrome Web Store) are not in the default grid for everyone and are omitted.
- Full visual UI audit fixes: dark-mode "Recent" label is readable again (light pill, navy text — it was navy on dark); Today progress-bar track is visible in light mode; at 800px the weather no longer overlaps the round Bookmarks button; the Daily message textarea no longer shows a stray resize handle.

## v0.2.40

- Recent correction: the Recent chips/buttons keep their light glass button design as before v0.2.39 (fill, border, shadow). Only the whole Recent section/box background strip behind them is removed — the section container is fully transparent in light and dark. Other v0.2.39 fixes (36 Google apps, dark Recent label, progress track, 800px weather, message resize handle) are kept.


## v0.2.41

- **Onboarding (first run only)** — Welcome → name (skip করা যায়) → background pick → bookmarks permission (allow করলে নিজের shortcut Work/Chat/AI/Shopping card-এ auto বসে, unknown গুলো Work-এ; skip করলে শুধু নামসহ খালি card, কোনো default shortcut জোর করে বসে না) → Recent/history permission (optional) → ছোট guide (Customize / drag / Recent) → Done। বড় button, progress dots, Back/Skip — বাচ্চারাও বুঝবে এমন সহজ ভাষা।
- **Theme Auto by PC** — নতুন user-এর theme তার computer-এর system অনুযায়ী auto select হয় (light PC = light, dark PC = dark)।
- **Rating popup** — ৩ দিন ব্যবহারের পর একবার আসে: Rate / Later / Never। Store publish-এর আগে Rate button toast দেখায় (store link placeholder)।
- পুরনো user-দের onboarding জোর করে দেখানো হয় না, তাদের data untouched। Customize-এ **Show guide again** button আছে।


## v0.2.42

- Search focus colour removed completely (Omar screenshot): main + navbar search, light + dark — no blue border/ring/glow on focus, border/background stay as at rest, only a very soft neutral shadow like Chrome. Inner input/placeholder area has no background pill of its own — fully transparent, only the outer search glass shows.

## v0.2.43
- Dark/light full visual audit fixes: light-theme form fields (Customize, Today, panels) no longer white-on-white; done-task strikethrough only on task text (not tag/time chips); light profile provider buttons visible.
- Every site/app icon is the site's own favicon/app icon (cards, Google apps, bookmarks, Recent): Chrome favicon API inside the extension (local), Google favicon service on the web demo, letter-tile fallback if an icon fails.
- Focus timer: click the Focus time for presets (5/10/15/25/45/60m) or own minutes (1–180), Start/Pause/Off; navbar gets a tiny top/bottom padding increase only.

## v0.2.45
- Scroll stacking fix: Recent chips + Focus pill now slide under the sticky navbar instead of painting over it (row z-index lowered below the navbar; Focus panel still opens above the cards, Customize/bookmarks/bell/Google apps/modals/onboarding/toast layers unchanged).

## v0.2.46
- Navbar elements top/bottom space equalised: padding 17px/17px desktop, 11px/11px on short screens (bar height unchanged), so profile, weather, bookmarks, bell, Google apps, Customize and navbar search sit exactly on the bar centre.

## v0.2.47
- Dark-mode full audit (1920/1366/800, all panels/onboarding/rating): filled buttons in dark (Today/template Add, modal submit, active focus preset) now strong blue #2f5cff instead of pale #7ea2ff (white-text contrast 2.47 -> 5.13); letter-fallback tile colours darkened (white letter >= 4.88). Everything else verified clean: no white-on-white, no overflow, navbar stays on top on scroll, no page errors.

## v0.2.48
- Omar's Chrome shortcuts were not appearing: Chrome's new-tab shortcuts are most-visited sites (`chrome.topSites`), not bookmarks, so bookmarks-only import left cards empty. Now optional `topSites` + `bookmarks` are requested together, only on an explicit click (onboarding "Allow my shortcuts", Bookmarks panel Import, or the new in-page "Bring my Chrome shortcuts" prompt shown above empty cards until imported/dismissed). Permission is requested first inside the click gesture (awaiting `contains()` first could lose transient activation and Chrome refused the prompt). Nothing is sent anywhere; Chrome bookmarks are never modified.
- Icons looked blurry: favicon source raised from size=64 to size=128 (Chrome local API) and sz=128 to sz=256 (web demo), so the ~50px tile icon downscales crisply on hidpi/display scaling. Note Chrome returns the largest icon the site provides (some sites only have 64px).
- Extension Google sign-in: profile menu now shows the setup box upfront while manifest `oauth2.client_id` is the placeholder — Extension ID + `https://<extension-id>.chromiumapp.org/` redirect URI with Copy buttons, and a clear toast/note on Continue with Google. `launchWebAuthFlow` with the existing web client cannot work until that redirect URI is added in Google Cloud, and the unpacked ID differs per computer so it is not hardcoded. Create the Chrome-extension OAuth client (project my-homepage-new-tab → Clients → Create client → Chrome extension → paste Extension ID), put its client ID in manifest.json, reload the extension — only then does extension sign-in work. Web demo sign-in unchanged.
