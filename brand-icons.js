"use strict";
/* Bundled brand-style shortcut icons: hand-drawn SVG glyphs + brand colors.
   No remote requests, works offline. Unknown sites fall back to a letter tile. */
const _svg=(inner,vb="0 0 24 24")=>`<svg viewBox="${vb}" aria-hidden="true" focusable="false">${inner}</svg>`;
const _t=(txt,fill,size=13,weight=800,style="")=>`<text x="12" y="${12+size*0.36}" text-anchor="middle" font-family="system-ui,Arial,sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}" style="${style}">${txt}</text>`;
const PHONE="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z";
const BRAND_ICONS={
 whatsapp:{bg:"linear-gradient(145deg,#2be07a,#12b76a)",svg:_svg(`<path fill="#fff" d="M12 2.6a9.4 9.4 0 0 0-8 14.2L2.6 21.4l4.7-1.3A9.4 9.4 0 1 0 12 2.6z"/><g transform="translate(5.4 5.4) scale(.55)"><path fill="#12b76a" d="${PHONE}"/></g>`)},
 messenger:{bg:"linear-gradient(145deg,#00c6ff,#7b2ff7 55%,#ff5280)",svg:_svg(`<path fill="#fff" d="M12 2.8C6.6 2.8 2.4 6.7 2.4 11.7c0 2.8 1.4 5.3 3.6 6.9V22l3.3-1.8c.9.3 1.8.4 2.7.4 5.4 0 9.6-3.9 9.6-8.9S17.4 2.8 12 2.8z"/><path fill="#7b2ff7" d="m6.2 14.9 3.4-5.4 2.7 2.7 3.5-3.7-3.3 5.3-2.8-2.7z"/>`)},
 gmail:{bg:"#fff",svg:_svg(`<path fill="#4285f4" d="M3 5.5v13h3.4V10z"/><path fill="#34a853" d="M21 5.5v13h-3.4V10z"/><path fill="#fbbc04" d="M17.6 10v8.5H21V5.5l-3.4 2.6z" opacity=".0"/><path fill="#ea4335" d="M6.4 8.1 12 12.4l5.6-4.3V5.6L12 9.9 6.4 5.6z"/><path fill="#fbbc04" d="M3 18.5h3.4V10L3 7.4z" opacity=".0"/><path fill="#c5221f" d="M3 5.6v1.8L6.4 10V8.1z"/><path fill="#f9ab00" d="M21 5.6v1.8L17.6 10V8.1z"/>`)},
 telegram:{bg:"#fff",svg:_svg(`<circle cx="12" cy="12" r="9.6" fill="#2aabee"/><path fill="#fff" d="M17.9 6.7 5.6 11.4c-.8.3-.8 1.2.1 1.5l3.1 1 1.2 3.7c.2.6 1 .8 1.5.3l1.7-1.6 3.2 2.3c.6.4 1.4.1 1.6-.6l1.9-10.2c.2-.8-.7-1.4-1.5-1.1zM9.7 13.5l7-5.5-5.4 6-.2 2.4z"/>`)},
 instagram:{bg:"linear-gradient(45deg,#feda75,#fa7e1e 35%,#d62976 65%,#962fbf 90%)",svg:_svg(`<rect x="4" y="4" width="16" height="16" rx="4.6" fill="none" stroke="#fff" stroke-width="1.9"/><circle cx="12" cy="12" r="3.7" fill="none" stroke="#fff" stroke-width="1.9"/><circle cx="16.9" cy="7.1" r="1.25" fill="#fff"/>`)},
 facebook:{bg:"linear-gradient(180deg,#1a8cff,#0064e0)",svg:_svg(_t("f","#fff",19,800))},
 "facebook page":{bg:"linear-gradient(180deg,#1a8cff,#0064e0)",svg:_svg(_t("f","#fff",19,800))},
 slack:{bg:"#fff",svg:_svg(`<rect x="8.6" y="3" width="3.4" height="9" rx="1.7" fill="#36c5f0"/><rect x="12" y="8.6" width="9" height="3.4" rx="1.7" fill="#2eb67d"/><rect x="12" y="12" width="3.4" height="9" rx="1.7" fill="#ecb22e"/><rect x="3" y="12" width="9" height="3.4" rx="1.7" fill="#e01e5a"/>`)},
 ebay:{bg:"#fff",svg:_svg(`<text x="12" y="15.4" text-anchor="middle" font-family="system-ui,Arial" font-size="9.5" font-weight="800" letter-spacing="-.5"><tspan fill="#e53238">e</tspan><tspan fill="#0064d2">b</tspan><tspan fill="#f5af02">a</tspan><tspan fill="#86b817">y</tspan></text>`)},
 etsy:{bg:"#fff",svg:_svg(`<circle cx="12" cy="12" r="9" fill="#f1641e"/>`+_t("E","#fff",13,700,"font-family:Georgia,serif"))},
 amazon:{bg:"#fff",svg:_svg(_t("a","#131921",16,800)+`<path d="M5.5 16.6c4 2.6 9 2.6 13 0" fill="none" stroke="#ff9900" stroke-width="1.8" stroke-linecap="round"/><path d="m17.2 15.2 1.6 1.2-2 .7z" fill="#ff9900"/>`)},
 "amazon seller":{bg:"#fff",svg:_svg(_t("a","#131921",16,800)+`<path d="M5.5 16.6c4 2.6 9 2.6 13 0" fill="none" stroke="#ff9900" stroke-width="1.8" stroke-linecap="round"/><path d="m17.2 15.2 1.6 1.2-2 .7z" fill="#ff9900"/>`)},
 shopify:{bg:"#95bf47",svg:_svg(`<path fill="#fff" d="M15.4 5.2 13 3.6c-.3-.2-.8-.1-1 .2l-.5 1c-.7-.3-1.5-.4-2.2-.2L7.4 4.3c-.5.1-.8.5-.9 1L5.2 20c0 .6.4 1 1 1h11.6c.6 0 1-.4 1-1L17.5 6c-.1-.4-.4-.7-.8-.8zM12 8.2c1.7 0 3 1.4 3 3.1h-6c0-1.7 1.3-3.1 3-3.1z"/>`+_t("S","#5e8e3e",9,800))},
 paypal:{bg:"#fff",svg:_svg(`<path fill="#003087" d="M8.2 20.5 9.7 4.8c.1-.7.7-1.2 1.4-1.2h4.2c3.1 0 5 1.9 4.6 4.7-.4 3-2.6 4.6-5.7 4.6H11.7l-.7 7.6z"/><path fill="#0079c1" opacity=".85" d="M11 20.5l1.4-14c.1-.7.7-1.2 1.4-1.2h3.4c2.7 0 4.4 1.7 4 4.1-.3 2.6-2.3 4-5 4h-2.2l-.6 7.1z"/>`)},
 wise:{bg:"#9fe870",svg:_svg(_t("W","#163300",15,900))},
 stripe:{bg:"#635bff",svg:_svg(_t("S","#fff",16,800))},
 sheets:{bg:"#fff",svg:_svg(`<path fill="#34a853" d="M6 2.8h8l4 4v14.4H6z"/><path fill="#b7e1c5" d="M14 2.8v4h4z"/><rect x="8.4" y="10" width="7.2" height="8" fill="none" stroke="#fff" stroke-width="1.3"/><path stroke="#fff" stroke-width="1.1" d="M8.4 12.7h7.2M8.4 15.3h7.2M12 10v8"/>`)},
 dhl:{bg:"#ffcc00",svg:_svg(`<text x="12" y="15" text-anchor="middle" font-family="system-ui,Arial" font-size="8.6" font-weight="900" font-style="italic" fill="#d40511" letter-spacing="-.4">DHL</text><path stroke="#d40511" stroke-width="1.4" d="M3 8.4h5M3 17.2h5M16 8.4h5M16 17.2h5"/>`)},
 ups:{bg:"#fff",svg:_svg(`<path fill="#5a3a1a" d="M12 2.8 19 5v7c0 4.6-3 7.6-7 9.2C8 19.6 5 16.6 5 12V5z"/><path fill="#ffb500" d="M12 4.6 17.2 6.3V12c0 3.6-2.2 6-5.2 7.3C9 18 6.8 15.6 6.8 12V6.3z"/>`+_t("ups","#5a3a1a",7.5,800))},
 fedex:{bg:"#fff",svg:_svg(`<text x="12" y="15.2" text-anchor="middle" font-family="system-ui,Arial" font-size="8.4" font-weight="900" letter-spacing="-.5"><tspan fill="#4d148c">Fed</tspan><tspan fill="#ff6200">Ex</tspan></text>`)},
 usps:{bg:"#fff",svg:_svg(`<path fill="#004b87" d="M3 8.5 15 4l-3.4 4.6H21l-2.4 3H9.8L6 16.5l3.6-5H3z"/><path fill="#e71921" d="M3 18.6h18v1.8H3z"/>`)},
 shipstation:{bg:"#fff",svg:_svg(`<circle cx="12" cy="12" r="8.4" fill="none" stroke="#1d4e89" stroke-width="1.8"/><circle cx="12" cy="12" r="2.2" fill="#1d4e89"/><path stroke="#1d4e89" stroke-width="1.7" d="M12 3.6v6M12 14.4v6M3.6 12h6M14.4 12h6M6 6l4.2 4.2M13.8 13.8 18 18M18 6l-4.2 4.2M10.2 13.8 6 18"/>`)},
 youtube:{bg:"#fff",svg:_svg(`<rect x="2.6" y="5.6" width="18.8" height="12.8" rx="3.4" fill="#ff0000"/><path fill="#fff" d="m10.2 9.2 5.2 2.8-5.2 2.8z"/>`)},
 drive:{bg:"#fff",svg:_svg(`<path fill="#f9ab00" d="M8.6 4h6.8l5.6 9.8h-6.8z"/><path fill="#188038" d="M8.6 4 3 13.8l3.4 6L12 10z"/><path fill="#1967d2" d="M6.4 19.8h11.2l3.4-6H9.8z"/>`)},
 docs:{bg:"#fff",svg:_svg(`<path fill="#4285f4" d="M6 2.8h8l4 4v14.4H6z"/><path fill="#a8c7fa" d="M14 2.8v4h4z"/><path stroke="#fff" stroke-width="1.5" stroke-linecap="round" d="M8.8 11h6.4M8.8 14h6.4M8.8 17h4.4"/>`)},
 calendar:{bg:"#fff",svg:_svg(`<rect x="3.6" y="5" width="16.8" height="15.4" rx="2.4" fill="#fff" stroke="#dadce0"/><path fill="#4285f4" d="M3.6 7.4A2.4 2.4 0 0 1 6 5h12a2.4 2.4 0 0 1 2.4 2.4V10H3.6z"/>`+_t("31","#4285f4",9,800))},
 github:{bg:"#24292f",svg:_svg(`<circle cx="12" cy="13" r="7.4" fill="#fff"/><path fill="#fff" d="M5.6 8.2 4.8 3.8l4.4 2.2zM18.4 8.2l.8-4.4-4.4 2.2z"/><circle cx="9.4" cy="12.6" r="1.1" fill="#24292f"/><circle cx="14.6" cy="12.6" r="1.1" fill="#24292f"/><path d="M9.6 16.2c1.5 1 3.3 1 4.8 0" stroke="#24292f" stroke-width="1.2" fill="none" stroke-linecap="round"/>`)},
 netflix:{bg:"#141414",svg:_svg(_t("N","#e50914",17,900))},
 spotify:{bg:"#1db954",svg:_svg(`<circle cx="12" cy="12" r="9.4" fill="#1db954"/><path stroke="#fff" stroke-width="1.7" fill="none" stroke-linecap="round" d="M6.8 9.6c3.6-1.1 7.4-.9 10.6.8M7.4 12.6c3-.9 6.1-.7 8.8.7M8 15.4c2.4-.7 4.9-.6 7.1.5"/>`)},
 reddit:{bg:"#ff4500",svg:_svg(`<circle cx="12" cy="13.4" r="6.6" fill="#fff"/><circle cx="9.6" cy="12.8" r="1.05" fill="#ff4500"/><circle cx="14.4" cy="12.8" r="1.05" fill="#ff4500"/><path d="M9.3 15.8c1.7 1.1 3.7 1.1 5.4 0" stroke="#ff4500" stroke-width="1.2" fill="none" stroke-linecap="round"/><path stroke="#fff" stroke-width="1.4" d="m13 7.4 1-3 3.4.8"/><circle cx="18" cy="5.2" r="1.5" fill="#fff"/>`)},
 chatgpt:{bg:"#10a37f",svg:_svg(`<g fill="none" stroke="#fff" stroke-width="1.7"><circle cx="12" cy="12" r="3.4"/><path d="M12 3.8v4.8M19.1 7.9l-4.2 2.4M19.1 16.1l-4.2-2.4M12 20.2v-4.8M4.9 16.1l4.2-2.4M4.9 7.9l4.2 2.4"/></g>`)},
 wikipedia:{bg:"#fff",svg:_svg(_t("W","#222",15,500,"font-family:Georgia,serif"))},
 classroom:{bg:"#0f9d58",svg:_svg(`<path fill="#f9ab00" d="M12 4 2.8 8.4 12 12.8l7.4-3.5V15h2V8.4z"/><path fill="#fff" d="M6.6 11.2v4.3c0 1.7 2.4 3 5.4 3s5.4-1.3 5.4-3v-4.3L12 13.8z"/>`)},
 translate:{bg:"#fff",svg:_svg(`<path fill="#4285f4" d="M4 4h9v9H4z"/><path fill="#fff" d="M6 6.2h5v1.5H9.6v1c0 1.7-.9 3-2.2 3.8l-.9-1.2c.8-.6 1.3-1.4 1.5-2.4H6z"/><rect x="11" y="11" width="9" height="9" fill="#f9ab00"/>`+`<text x="15.5" y="17.6" text-anchor="middle" font-size="7" font-weight="800" fill="#fff" font-family="system-ui">A</text>`)},
 maps:{bg:"#fff",svg:_svg(`<path fill="#ea4335" d="M12 21.6S5.4 15.4 5.4 9.8A6.6 6.6 0 0 1 12 3.2a6.6 6.6 0 0 1 6.6 6.6c0 5.6-6.6 11.8-6.6 11.8z"/><circle cx="12" cy="9.8" r="2.5" fill="#fff"/>`)},
 photos:{bg:"#fff",svg:_svg(`<g><path fill="#ea4335" d="M12 12V3.4a4.3 4.3 0 0 1 4.3 4.3z"/><path fill="#f9ab00" d="M12 12h8.6a4.3 4.3 0 0 1-4.3 4.3z"/><path fill="#34a853" d="M12 12v8.6a4.3 4.3 0 0 1-4.3-4.3z"/><path fill="#4285f4" d="M12 12H3.4a4.3 4.3 0 0 1 4.3-4.3z"/></g>`)},
 meet:{bg:"#fff",svg:_svg(`<path fill="#00832d" d="M4 7.5A1.5 1.5 0 0 1 5.5 6h8A1.5 1.5 0 0 1 15 7.5v9A1.5 1.5 0 0 1 13.5 18h-8A1.5 1.5 0 0 1 4 16.5z"/><path fill="#00ac47" d="m15 10.4 5-3v9.2l-5-3z"/><path fill="#ffba00" d="M4 9.5h6V6H5.5A1.5 1.5 0 0 0 4 7.5z"/>`)},
 news:{bg:"#fff",svg:_svg(`<rect x="3.4" y="5" width="14" height="14" rx="2" fill="#4285f4"/><path fill="#fff" d="M6 8.4h8.6v2H6zM6 11.6h8.6v1.7H6zM6 14.5h5.6v1.7H6z"/><path fill="#a8c7fa" d="M17.4 8.8h2.2a1 1 0 0 1 1 1v8.4a1.8 1.8 0 0 1-1.8 1.8h-1.4z"/>`)},
 gemini:{bg:"#fff",svg:_svg(`<path fill="#7b6cf0" d="M12 2.8c.7 5 4.2 8.5 9.2 9.2-5 .7-8.5 4.2-9.2 9.2-.7-5-4.2-8.5-9.2-9.2 5-.7 8.5-4.2 9.2-9.2z"/>`)},
 printify:{bg:"#00c853",svg:_svg(_t("P","#fff",15,900))},
 revolut:{bg:"#191c1f",svg:_svg(_t("R","#fff",15,800))},
 notion:{bg:"#fff",svg:_svg(_t("N","#111",15,800,"font-family:Georgia,serif"))},
};
const DOMAIN_ICONS={"web.whatsapp.com":"whatsapp","whatsapp.com":"whatsapp","messenger.com":"messenger","mail.google.com":"gmail","web.telegram.org":"telegram","telegram.org":"telegram","instagram.com":"instagram","facebook.com":"facebook","slack.com":"slack","ebay.com":"ebay","etsy.com":"etsy","amazon.com":"amazon","sellercentral.amazon.com":"amazon seller","shopify.com":"shopify","paypal.com":"paypal","wise.com":"wise","stripe.com":"stripe","dashboard.stripe.com":"stripe","sheets.google.com":"sheets","dhl.com":"dhl","ups.com":"ups","fedex.com":"fedex","usps.com":"usps","shipstation.com":"shipstation","youtube.com":"youtube","drive.google.com":"drive","docs.google.com":"docs","calendar.google.com":"calendar","github.com":"github","netflix.com":"netflix","spotify.com":"spotify","open.spotify.com":"spotify","reddit.com":"reddit","chatgpt.com":"chatgpt","wikipedia.org":"wikipedia","classroom.google.com":"classroom","translate.google.com":"translate","maps.google.com":"maps","photos.google.com":"photos","meet.google.com":"meet","news.google.com":"news","gemini.google.com":"gemini","printify.com":"printify","revolut.com":"revolut","notion.so":"notion"};
function brandKey(name,url){
 const n=String(name||"").trim().toLowerCase();
 if(BRAND_ICONS[n])return n;
 try{const h=new URL(url).hostname.replace(/^www\./,"");
  if(DOMAIN_ICONS[h])return DOMAIN_ICONS[h];
  for(const d in DOMAIN_ICONS)if(h.endsWith("."+d)||h===d)return DOMAIN_ICONS[d];
 }catch(e){}
 for(const k in BRAND_ICONS)if(n.includes(k))return k;
 return null;
}
function tileIconHTML(name,url){
 const key=brandKey(name,url);
 if(key){const b=BRAND_ICONS[key];
  return `<span class="letter brand-tile" style="background:${b.bg}">${b.svg}</span>`;}
 const letter=String(name||"?").trim()[0]||"?";
 return `<span class="letter" style="background:${colorFor(name||"?")}">${esc(letter).toUpperCase()}</span>`;
}
