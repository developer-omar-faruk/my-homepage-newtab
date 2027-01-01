"use strict";
const $=s=>document.querySelector(s);
const uid=()=>Math.random().toString(36).slice(2,9);
const COLORS=["#1b7340","#6538d6","#c93a3a","#1f63b8","#9c5609","#077a7a","#b83a82","#48576f","#6f4a20","#2b7a55"]; /* v0.2.47 darkened: white letter contrast >=4.88 */
const colorFor=name=>COLORS[[...name].reduce((a,c)=>a+c.charCodeAt(0),0)%COLORS.length];
const S=(name,url)=>({id:uid(),name,url});
const PRESETS={
 everyday:{message:"Here's your day, everything in one place. Let's make it count.",groups:[
  {id:uid(),name:"Work",icon:"briefcase",items:[S("Drive","https://drive.google.com"),S("Docs","https://docs.google.com"),S("Sheets","https://sheets.google.com"),S("Calendar","https://calendar.google.com"),S("GitHub","https://github.com"),S("Notion","https://www.notion.so")]},
  {id:uid(),name:"Chat",icon:"message-circle",items:[S("WhatsApp","https://web.whatsapp.com"),S("Messenger","https://www.messenger.com"),S("Gmail","https://mail.google.com"),S("Telegram","https://web.telegram.org"),S("Instagram","https://www.instagram.com"),S("Facebook","https://www.facebook.com"),S("Slack","https://slack.com")]},
  {id:uid(),name:"AI",icon:"sparkles",items:[S("ChatGPT","https://chatgpt.com"),S("Gemini","https://gemini.google.com"),S("Claude","https://claude.ai"),S("Copilot","https://copilot.microsoft.com"),S("Perplexity","https://www.perplexity.ai"),S("DeepSeek","https://chat.deepseek.com"),S("Midjourney","https://www.midjourney.com")]},
  {id:uid(),name:"Shopping",icon:"shopping-bag",items:[S("Amazon","https://www.amazon.com"),S("Daraz","https://www.daraz.com.bd"),S("Alibaba","https://www.alibaba.com"),S("AliExpress","https://www.aliexpress.com"),S("eBay","https://www.ebay.com"),S("Etsy","https://www.etsy.com")]}]},
 normal:{message:"Everything you need, in one calm place.",groups:[
  {id:uid(),name:"Favorites",icon:"star",items:[S("YouTube","https://www.youtube.com"),S("Gmail","https://mail.google.com"),S("Facebook","https://www.facebook.com"),S("WhatsApp","https://web.whatsapp.com")]},
  {id:uid(),name:"Work",icon:"briefcase",items:[S("Drive","https://drive.google.com"),S("Docs","https://docs.google.com"),S("Calendar","https://calendar.google.com"),S("GitHub","https://github.com")]},
  {id:uid(),name:"Fun",icon:"clapperboard",items:[S("Netflix","https://www.netflix.com"),S("Spotify","https://open.spotify.com"),S("Reddit","https://www.reddit.com")]}]},
 student:{message:"Small steps every day. You've got this.",groups:[
  {id:uid(),name:"Class",icon:"graduation-cap",items:[S("Classroom","https://classroom.google.com"),S("Drive","https://drive.google.com"),S("Docs","https://docs.google.com"),S("Calendar","https://calendar.google.com")]},
  {id:uid(),name:"Study",icon:"book-open",items:[S("YouTube","https://www.youtube.com"),S("ChatGPT","https://chatgpt.com"),S("Wikipedia","https://www.wikipedia.org"),S("Translate","https://translate.google.com")]},
  {id:uid(),name:"Life",icon:"leaf",items:[S("Gmail","https://mail.google.com"),S("WhatsApp","https://web.whatsapp.com"),S("Maps","https://maps.google.com")]}]},
 minimal:{message:"Breathe in. One thing at a time.",groups:[
  {id:uid(),name:"Essentials",icon:"sparkles",items:[S("Gmail","https://mail.google.com"),S("YouTube","https://www.youtube.com"),S("Drive","https://drive.google.com"),S("Calendar","https://calendar.google.com")]}]}
};
const GOOGLE_APPS=[["Account","https://myaccount.google.com"],["Search","https://www.google.com"],["Maps","https://maps.google.com"],["YouTube","https://www.youtube.com"],["Play","https://play.google.com"],["News","https://news.google.com"],["Gmail","https://mail.google.com"],["Meet","https://meet.google.com"],["Chat","https://chat.google.com"],["Contacts","https://contacts.google.com"],["Drive","https://drive.google.com"],["Calendar","https://calendar.google.com"],["Translate","https://translate.google.com"],["Photos","https://photos.google.com"],["Shopping","https://shopping.google.com"],["Finance","https://www.google.com/finance"],["Docs","https://docs.google.com"],["Sheets","https://sheets.google.com"],["Slides","https://slides.google.com"],["Books","https://books.google.com"],["Blogger","https://www.blogger.com"],["Keep","https://keep.google.com"],["Earth","https://earth.google.com"],["Saved","https://www.google.com/saved"],["Arts and Culture","https://artsandculture.google.com"],["Google Ads","https://ads.google.com"],["Merchant Center","https://merchants.google.com"],["Travel","https://travel.google.com"],["Forms","https://forms.google.com"],["Store","https://store.google.com"],["Gemini","https://gemini.google.com"],["NotebookLM","https://notebooklm.google.com"],["Classroom","https://classroom.google.com"],["Tasks","https://tasks.google.com"],["Chrome","https://www.google.com/chrome"],["My Ad Center","https://myadcenter.google.com"]];
function BM_EMPTY_CARDS(){return[["Work","briefcase"],["Chat","message-circle"],["AI","sparkles"],["Shopping","shopping-bag"]].map(([name,icon])=>({id:uid(),name,icon,items:[]}))}
function defaults(){return{name:"User",customName:false,message:PRESETS.everyday.message,city:"Dhaka",coords:null,weather:null,preset:"everyday",theme:"auto",bg:(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches)?"aurora-dark":"aurora-light",customBg:"",blur:14,focus:{duration:1500,remaining:1500,endsAt:null,running:false,finished:false},show:{today:true,templates:true,weather:true,focus:true,groups:true},bookmarks:[],recents:[],groups:BM_EMPTY_CARDS(),onboardingDone:false,firstUsedAt:null,rating:{status:"pending",lastPromptAt:null},today:[{id:uid(),text:"Reply to messages",done:false,tag:"Messages",time:"9:30 AM"},{id:uid(),text:"Check today's calendar",done:false,tag:"Calendar",time:"11:00 AM"}],templates:[{id:uid(),title:"Thank you",body:"Thank you so much! I really appreciate it."},{id:uid(),title:"Meeting follow-up",body:"Hi! Thanks for the meeting. Sharing the summary here."},{id:uid(),title:"Busy right now",body:"Sorry, I'm busy right now. I'll reply soon."}]}}
let state=defaults();
const hasChromeStorage=typeof chrome!=="undefined"&&chrome.storage&&chrome.storage.local;
function save(){if(hasChromeStorage)chrome.storage.local.set({state});else try{localStorage.setItem("my-homepage-state",JSON.stringify(state))}catch(e){}}
function load(){return new Promise(res=>{const finish=(hadSaved,raw)=>{delete state.onboarded;
 /* v0.2.41: users who already had saved data before onboarding
    existed are never forced through it. */
 if(hadSaved&&!(raw&&"onboardingDone" in raw))state.onboardingDone=true;
 if(!state.firstUsedAt)state.firstUsedAt=Date.now();
 if(!state.rating||typeof state.rating!=="object")state.rating={status:"pending",lastPromptAt:null};
 migratePresetAndDefaults();migrateDefaultGroups();save();res()};
 if(hasChromeStorage)chrome.storage.local.get("state",r=>{const had=!!(r&&r.state);if(had)state=Object.assign(defaults(),r.state);finish(had,r&&r.state)});
 else{let had=false,raw=null;try{const s=localStorage.getItem("my-homepage-state");if(s){raw=JSON.parse(s);state=Object.assign(defaults(),raw);had=true}}catch(e){}finish(had,raw)}})}

/* v0.2.14: default categories are now Chat / AI / Shopping / Money for a
   normal user. Saved groups that exactly match the old untouched
   Chat/Sell/Money/Ship defaults are replaced once; any customized
   groups are left exactly as the user arranged them. */
const OLD_DEFAULT_GROUPS=[["Chat",["WhatsApp","Messenger","Gmail","Telegram","Instagram","Facebook","Slack"]],["Sell",["eBay","Etsy","Amazon Seller","Shopify","Printify","Facebook Page"]],["Money",["PayPal","Wise","Stripe","Revolut","Notion","Sheets"]],["Ship",["DHL","UPS","FedEx","USPS","ShipStation"]]];

const PREV_EVERYDAY_GROUPS=[["Chat",["WhatsApp","Messenger","Gmail","Telegram","Instagram","Facebook","Slack"]],["AI",["ChatGPT","Gemini","Claude","Copilot","Perplexity","DeepSeek","Midjourney"]],["Shopping",["Amazon","Daraz","Alibaba","AliExpress","eBay","Etsy"]],["Money",["Binance","PayPal","Wise","Stripe","Revolut","Coinbase"]]];
const PRESET_LABELS={everyday:"Everyday",normal:"Normal",student:"Student",minimal:"Minimal"};
const OLD_DEFAULT_TODAY=[["Reply to WhatsApp buyers",true],["Update listing photos",true],["Print shipping labels (3)",false],["Check payout",false],["Follow up on tracking",false]];
const PREV_DEFAULT_TODAY=[["Reply to messages",true],["Check today's calendar",true],["Finish one important task",false],["Take a short walk",false],["Plan tomorrow",false]];
const OLD_DEFAULT_TEMPLATES=[["Shipping update","Your order is on its way. Thank you for shopping with us!"],["New buyer message","Hi! Thanks for your order. How can I help you?"],["Return / Refund reply","We can help with that. Please share your order number."]];
function migratePresetAndDefaults(){let _mig=false;
 /* v0.2.33: Bookmarks button is always in the top bar (Omar) — drop the old Show Bookmarks flag so a saved hidden state becomes visible. */
 state.show=Object.assign(defaults().show,(state.show&&typeof state.show==="object")?state.show:{});if("bookmarks" in state.show){delete state.show.bookmarks;_mig=true}
 if(!Array.isArray(state.recents))state.recents=[];
 state.recents=state.recents.filter(r=>r&&r.url&&/^https?:\/\//i.test(r.url)).slice(0,7);
 if(state.name==="Omar"&&!state.customName)state.name="User";
 if(!state.name)state.name="User";
 if(state.preset==="seller")state.preset="everyday";
 if(!PRESETS[state.preset])state.preset="everyday";
 try{
  if(Array.isArray(state.today)&&state.today.length===OLD_DEFAULT_TODAY.length&&
     state.today.every((t,i)=>t&&t.text===OLD_DEFAULT_TODAY[i][0]&&!!t.done===OLD_DEFAULT_TODAY[i][1]))
    state.today=defaults().today;_mig=true;
  const PREV_TAGGED_TODAY=[["Messages","9:30 AM"],["Calendar","11:00 AM"],["Work","2:00 PM"],["Health","5:30 PM"],["Plan","8:00 PM"]];
  const PREV_TEXTS=PREV_DEFAULT_TODAY.map(t=>t[0]);
  const prevDonePatterns=[[true,true,false,false,false],[false,false,false,false,false]];
  if(Array.isArray(state.today)&&state.today.length===PREV_TEXTS.length&&
     state.today.every((t,i)=>t&&t.text===PREV_TEXTS[i])&&
     prevDonePatterns.some(pat=>state.today.every((t,i)=>!!t.done===pat[i]))&&
     (state.today.every(t=>!t.tag&&!t.time)||
      state.today.every((t,i)=>t.tag===PREV_TAGGED_TODAY[i][0]&&t.time===PREV_TAGGED_TODAY[i][1])))
    state.today=defaults().today;_mig=true;
  if(Array.isArray(state.templates)&&state.templates.length===OLD_DEFAULT_TEMPLATES.length&&
     state.templates.every((t,i)=>t&&t.title===OLD_DEFAULT_TEMPLATES[i][0]&&t.body===OLD_DEFAULT_TEMPLATES[i][1]))
    state.templates=defaults().templates;_mig=true;
 }catch(e){} if(_mig)save()}
function migrateDefaultGroups(){
 try{
  const g=state.groups;
  const untouched=Array.isArray(g)&&g.length===OLD_DEFAULT_GROUPS.length&&g.every((grp,i)=>
    grp&&grp.name===OLD_DEFAULT_GROUPS[i][0]&&Array.isArray(grp.items)&&
    grp.items.length===OLD_DEFAULT_GROUPS[i][1].length&&
    grp.items.every((it,j)=>it&&it.name===OLD_DEFAULT_GROUPS[i][1][j]));
  const untouchedPrev=Array.isArray(g)&&g.length===PREV_EVERYDAY_GROUPS.length&&g.every((grp,i)=>
    grp&&grp.name===PREV_EVERYDAY_GROUPS[i][0]&&Array.isArray(grp.items)&&
    grp.items.length===PREV_EVERYDAY_GROUPS[i][1].length&&
    grp.items.every((it,j)=>it&&it.name===PREV_EVERYDAY_GROUPS[i][1][j]));
  if(untouched||untouchedPrev){state.groups=JSON.parse(JSON.stringify(PRESETS.everyday.groups));
   if(state.message==="Here's your day, ready to sell. Let's make it count.")state.message=PRESETS.everyday.message;
   save();}
 }catch(e){}
}
let toastTimer;function toast(msg,actionLabel,actionFn){const t=$("#toast");t.innerHTML=uiIcon("circle-check",16)+"<span>"+esc(msg)+"</span>"+(actionLabel?'<button type="button" class="toast-action">'+esc(actionLabel)+"</button>":"");t.classList.add("show");clearTimeout(toastTimer);const btn=t.querySelector(".toast-action");if(btn)btn.onclick=()=>{clearTimeout(toastTimer);t.classList.remove("show");if(actionFn)actionFn()};toastTimer=setTimeout(()=>t.classList.remove("show"),actionLabel?6000:2200)}
function undoToast(label,restore){toast(label+" deleted","Undo",()=>{restore();save();renderAll();toast(label+" restored")})}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function normUrl(u){u=u.trim();if(!u)return"";if(!/^https?:\/\//i.test(u))u="https://"+u;return u}
/* Auto name from domain when user leaves the name empty: youtube.com -> Youtube */
function nameFromUrl(u){try{const h=new URL(normUrl(u)).hostname.replace(/^www\./,"");
 const parts=h.split(".").filter(Boolean);
 const core=parts.length>=2?parts[parts.length-2]:parts[0]||"Site";
 return core.charAt(0).toUpperCase()+core.slice(1)}catch(e){return"Site"}}
/* If a site favicon fails to load, swap back to a clean letter tile */
document.addEventListener("error",e=>{const img=e.target;
 if(img&&img.classList&&img.classList.contains("favicon-img")){
  const tile=img.parentElement;if(!tile)return;
  tile.classList.remove("favicon-tile");
  tile.style.background=img.dataset.color||"#5a6b8c";
  tile.textContent=img.dataset.letter||"?";
 }},true);

/* v0.2.11: greeting name typing loop at a relaxed, medium website
   pace — types letter by letter, holds the full name with its
   underline, deletes a little faster, pauses, and retypes. The loop
   pauses while the tab is hidden. Width is reserved by a hidden copy
   so nothing shifts; the full name stays in the heading aria-label
   for screen readers, and reduced-motion users get a static name. */
const TYPE_MS=165,DELETE_MS=80,HOLD_MS=4000,EMPTY_PAUSE_MS=650,START_DELAY_MS=500;
let greetKey=null,typeTimer=null,typeGen=0;
function greetingName(){
 if(state.customName&&(state.name||"").trim())return state.name.trim();
 const gp=(typeof googleProfile!=="undefined"&&googleProfile)||null;
 if(gp){const g=(gp.givenName||(gp.name||"").trim().split(/\s+/)[0]||"").trim();if(g)return g}
 return (state.name||"").trim()||"User"}
function renderGreeting(greet){
 const el=$("#greeting"),name=greetingName(),key=greet+"|"+name;
 el.setAttribute("aria-label",name?greet+", "+name:greet);
 if(key===greetKey&&el.querySelector(".name-accent"))return;
 greetKey=key;
 const gen=++typeGen;clearTimeout(typeTimer);
 if(!name){el.innerHTML='<span aria-hidden="true">'+esc(greet)+"</span>";return}
 el.innerHTML='<span aria-hidden="true">'+esc(greet)+', <span class="name-accent"><span class="name-ghost">'+esc(name)+'</span><span class="name-typed"></span></span></span>';
 const accent=el.querySelector(".name-accent"),typed=el.querySelector(".name-typed");
 const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const editing=document.activeElement&&document.activeElement.id==="setName";
 if(reduced||editing){typed.textContent=name;accent.classList.add("done");return}
 const letters=[...name];let i=0,phase="typing";
 /* One scheduler for the whole loop. While the tab is hidden it
    re-checks without advancing, so the animation pauses cleanly and
    resumes where it left off. */
 const step=()=>{
  if(gen!==typeGen)return;
  if(document.hidden){typeTimer=setTimeout(step,400);return}
  if(phase==="typing"){
   accent.classList.add("typing");accent.classList.remove("hold","done");
   i++;typed.textContent=letters.slice(0,i).join("");
   if(i>=letters.length){phase="hold";accent.classList.remove("typing");accent.classList.add("hold","done");
    typeTimer=setTimeout(step,HOLD_MS)}
   else typeTimer=setTimeout(step,TYPE_MS);
  }else if(phase==="hold"){
   phase="deleting";accent.classList.remove("hold","done");accent.classList.add("typing");
   typeTimer=setTimeout(step,DELETE_MS);
  }else if(phase==="deleting"){
   i--;typed.textContent=letters.slice(0,Math.max(i,0)).join("");
   if(i<=0){phase="pause";typeTimer=setTimeout(step,EMPTY_PAUSE_MS)}
   else typeTimer=setTimeout(step,DELETE_MS);
  }else{phase="typing";i=0;typeTimer=setTimeout(step,TYPE_MS)}
 };
 accent.classList.add("typing");
 typeTimer=setTimeout(step,START_DELAY_MS);
}
function renderShortcutLabel(){const k=$("#searchKbd");if(!k||k.dataset.done)return;k.dataset.done="1";
 const mac=/Mac|iPhone|iPad/i.test((navigator.userAgentData&&navigator.userAgentData.platform)||navigator.platform||navigator.userAgent||"");
 k.textContent=mac?"\u2318 K":"Ctrl K";k.title=mac?"\u2318K":"Ctrl+K"}
function renderClock(){renderShortcutLabel();const now=new Date(),h=now.getHours();const greet=h<12?"Good morning":h<17?"Good afternoon":h<21?"Good evening":"Good night";
 renderGreeting(greet); renderProfileHead();
 $("#dailyMessage").textContent=state.message||"";
 $("#dateLine").textContent=now.toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"});
 $("#todayDate").textContent=now.toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric"});
 let hh=h%12||12;$("#clockTime").textContent=String(hh).padStart(2,"0")+":"+String(now.getMinutes()).padStart(2,"0");
 $("#clockAmpm").textContent=h<12?"AM":"PM";
 renderWeather();
 const pp=$("#profilePreset");if(pp)pp.textContent=PRESET_LABELS[state.preset]||"Everyday";
 $("#footerMode").textContent=(state.theme==="auto"?"Auto":state.theme==="dark"?"Dark":"Light")+" mode";const fti=$("#footerThemeIcon");if(fti)fti.innerHTML=uiIcon(effectiveDark()?"moon":"sun",14);
}
const PHOTO_BGS={"photo-animal":"backgrounds/animal.webp","photo-nature":"backgrounds/nature.webp","photo-hills":"backgrounds/hills.webp","photo-motivation":"backgrounds/motivation.webp"};
const LIGHT_BGS=["aurora-light","sky","peach","mint"];const DARK_BGS=["aurora-dark","night"];
const KNOWN_BGS=["aurora-light","sky","peach","mint","aurora-dark","night","minimal","custom",...Object.keys(PHOTO_BGS)];
function effectiveDark(){return state.theme==="dark"||(state.theme==="auto"&&window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches)}
function syncBgThemes(){
 document.querySelectorAll("[data-theme-option]").forEach(b=>{const on=b.dataset.themeOption===state.theme;b.classList.toggle("active",on);b.setAttribute("aria-pressed",String(on))});
 document.querySelectorAll("[data-bg-option]").forEach(b=>{const on=b.dataset.bgOption===state.bg;b.classList.toggle("active",on);b.setAttribute("aria-pressed",String(on))});
 const sw=$("#customBgSwatch");if(sw){sw.style.backgroundImage=state.customBg?`url(${state.customBg})`:"";sw.textContent=state.customBg?"":"+"}}
function applyLook(){document.body.classList.toggle("dark",effectiveDark()||DARK_BGS.includes(state.bg));document.body.dataset.bg=state.bg;
 document.documentElement.style.setProperty("--blur",state.blur+"px");
 const photo=PHOTO_BGS[state.bg];
 $("#bg").style.backgroundImage=photo?`url(${photo})`:state.bg==="custom"&&state.customBg?`url(${state.customBg})`:"";
 syncBgThemes();
 $("#weather").hidden=!state.show.weather;$("#todayCard").hidden=!state.show.today;$("#templatesCard").hidden=!state.show.templates;
 $("#focusPill").hidden=!state.show.focus;$("#groups").hidden=!state.show.groups;$("#addGroupBtn").hidden=!state.show.groups;
 const bmBtn=$("#bookmarksBtn");if(bmBtn)bmBtn.hidden=false; /* v0.2.33: always visible */
 renderClock()}

/* v0.2.17: glossy in-UI modal replacing browser prompt/confirm/alert.
   openModal({title,message,fields,submitLabel,danger}) -> Promise of
   {fieldName:value} or null when cancelled (Esc / backdrop / Cancel). */
let modalResolve=null,modalLastFocus=null;
function closeModal(result){const root=$("#modalRoot");if(root)root.innerHTML="";
 document.body.classList.remove("modal-open");
 if(modalLastFocus&&modalLastFocus.focus)try{modalLastFocus.focus()}catch(e){}
 const r=modalResolve;modalResolve=null;if(r)r(result)}
function openModal(opts){
 return new Promise(resolve=>{
  if(modalResolve)closeModal(null);
  modalResolve=resolve;modalLastFocus=document.activeElement;
  const fields=opts.fields||[];
  const root=$("#modalRoot");
  root.innerHTML=`<div class="modal-backdrop"><div class="modal glass" role="dialog" aria-modal="true" aria-label="${esc(opts.title)}">
   <div class="modal-head"><h2>${esc(opts.title)}</h2><button type="button" class="mini-btn" data-modal-cancel aria-label="Close">${uiIcon("x",17)}</button></div>
   ${opts.message?`<p class="modal-message">${esc(opts.message)}</p>`:""}
   <form class="modal-form">${fields.map(f=>`<label>${esc(f.label)}<input name="${esc(f.name)}" type="${esc(f.type||"text")}" value="${esc(f.value||"")}" placeholder="${esc(f.placeholder||"")}" ${f.readonly?"readonly":""} autocomplete="off"></label>`).join("")}
   <div class="modal-actions">${opts.extraLabel?`<button type="button" class="modal-extra" data-modal-extra>${esc(opts.extraLabel)}</button>`:""}<button type="button" class="modal-cancel" data-modal-cancel>Cancel</button>
   <button type="submit" class="modal-submit${opts.danger?" danger-solid":""}">${esc(opts.submitLabel||"Save")}</button></div></form></div></div>`;
  document.body.classList.add("modal-open");
  const backdrop=root.querySelector(".modal-backdrop"),form=root.querySelector("form");
  backdrop.addEventListener("mousedown",e=>{if(e.target===backdrop)closeModal(null)});
  root.querySelectorAll("[data-modal-cancel]").forEach(b=>b.onclick=()=>closeModal(null));
  const extraBtn=root.querySelector("[data-modal-extra]");if(extraBtn)extraBtn.onclick=()=>closeModal({__extra:true});
  form.onsubmit=e=>{e.preventDefault();const out={};
   fields.forEach(f=>{out[f.name]=form.elements[f.name].value});closeModal(out)};
  form.addEventListener("keydown",e=>{
   if(e.key==="Escape"){e.preventDefault();closeModal(null)}
   if(e.key==="Tab"){const els=[...root.querySelectorAll("input,button")].filter(el=>!el.disabled);
    if(!els.length)return;const first=els[0],last=els[els.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
  const firstInput=form.querySelector("input:not([readonly])")||form.querySelector(".modal-submit");
  setTimeout(()=>{if(firstInput){firstInput.focus();if(firstInput.select)firstInput.select()}},30);
 })}
async function confirmModal(title,message,submitLabel){
 const r=await openModal({title,message,submitLabel:submitLabel||"Delete",danger:true});return r!==null}

/* v0.2.36 Recent websites chips (Omar): replaces the old All /
   WhatsApp / Messenger filter chips under the search bar.
   Extension: optional "history" permission, requested ONLY when the
   user clicks "Show recent" (never granted by default). Once given,
   chrome.history gives the latest visits, deduped by domain (a site
   visited again moves to the front, never duplicates), and
   onVisited keeps the chips updated with the browser.
   Web demo: no browser history is readable, so sites opened from
   this page (shortcuts, bookmarks, Google apps, search URL) are
   tracked locally with the same domain dedupe, max 7. */
let historyPermission="unknown"; /* unknown|granted|denied|web */
let historyRecents=[];
function recentDomain(u){try{return new URL(u).hostname.replace(/^www\./,"").toLowerCase()}catch(e){return""}}
function recentName(url,title){
 const d=recentDomain(url);
 const known=state.groups.flatMap(g=>g.items).find(i=>recentDomain(i.url)===d);
 if(known)return known.name;
 const t=String(title||"").split(/\s+[|\-–—:]\s+/)[0].trim();
 if(t&&t.length<=24&&!/^https?:/i.test(t))return t;
 return nameFromUrl(url)}
function dedupeRecents(list){
 const seen=new Set(),out=[];
 for(const r of list||[]){
  if(!r||!r.url||!/^https?:\/\//i.test(r.url))continue;
  const d=recentDomain(r.url);if(!d||seen.has(d))continue;
  seen.add(d);out.push({name:r.name||recentName(r.url,r.title),url:r.url,title:r.title||""});
  if(out.length>=7)break}
 return out}
function recordRecent(url,name){
 if(!url||!/^https?:\/\//i.test(url))return;
 if(bmIsExtension()&&historyPermission==="granted")return; /* history is the source */
 const d=recentDomain(url);if(!d)return;
 if(!Array.isArray(state.recents))state.recents=[];
 state.recents=dedupeRecents([{name:name||recentName(url),url},...state.recents]);
 save();renderChips()}
function recentIconHTML(r){
 const html=tileIconHTML(r.name,r.url);
 if(html.includes("brand-tile")||html.includes("favicon-tile"))return html;
 /* web demo: the site's own favicon, letter tile if it fails */
 try{const origin=new URL(r.url).origin;
  const letter=(String(r.name||"?").trim()[0]||"?").toUpperCase();
  return `<span class="letter favicon-tile"><img class="favicon-img" src="${esc(origin)}/favicon.ico" alt="" data-letter="${esc(letter)}" data-color="${colorFor(r.name||"?")}"></span>`}catch(e){return html}}
function renderChips(){
 const wrap=$("#quickChips");if(!wrap)return;
 const label='<span class="chip chip-all chip-recent-label" aria-hidden="true">'+uiIcon("history",15)+"Recent</span>";
 if(bmIsExtension()&&historyPermission!=="granted"){
  wrap.innerHTML=label+(historyPermission==="denied"
   ?'<button type="button" class="chip chip-recent-action" id="showRecentBtn" title="Allow history access to show your recent websites">Recent is off — tap to allow</button>'
   :'<button type="button" class="chip chip-recent-action" id="showRecentBtn" title="Show your recent websites">Show recent</button>');
  const b=$("#showRecentBtn");if(b)b.onclick=()=>loadHistoryRecents(true);
  return}
 const list=bmIsExtension()?historyRecents:dedupeRecents(state.recents);
 if(!list.length){
  wrap.innerHTML=label+'<span class="chip chip-recent-hint">Sites you open will appear here</span>';
  return}
 wrap.innerHTML=label+list.map(r=>`<a class="chip chip-recent" href="${esc(r.url)}" title="${esc(r.title||r.url)}"><span class="chip-icon">${recentIconHTML(r)}</span><span class="chip-recent-name">${esc(r.name)}</span></a>`).join("");
 wrap.querySelectorAll(".chip-recent").forEach((a,i)=>{
  a.addEventListener("click",()=>recordRecent(list[i].url,list[i].name))})}
let historyListenerOn=false;
async function loadHistoryRecents(request){
 if(!bmIsExtension()){historyPermission="web";renderChips();return}
 try{
  if(typeof chrome==="undefined"||!chrome.permissions){historyPermission="denied";renderChips();return}
  let granted=false;
  /* v0.2.48: request FIRST, inside the click gesture. Awaiting
     contains() before request() can lose transient activation and
     Chrome then refuses the prompt silently. */
  if(request)granted=await chrome.permissions.request({permissions:["history"]});
  else if(chrome.permissions.contains)granted=await chrome.permissions.contains({permissions:["history"]});
  if(!granted){historyPermission=request?"denied":"unknown";renderChips();return}
  historyPermission="granted";
  if(chrome.history&&chrome.history.search){
   const items=await chrome.history.search({text:"",startTime:0,maxResults:200});
   historyRecents=dedupeRecents((items||[])
    .filter(i=>i&&i.url&&/^https?:\/\//i.test(i.url))
    .sort((a,b)=>(b.lastVisitTime||0)-(a.lastVisitTime||0))
    .map(i=>({name:recentName(i.url,i.title),url:i.url,title:i.title||""})));
   if(!historyListenerOn&&chrome.history.onVisited){
    historyListenerOn=true;
    chrome.history.onVisited.addListener(()=>loadHistoryRecents(false))}}
 }catch(e){historyPermission="denied"}
 renderChips()}


const GROUP_ICONS={chat:["#12b76a","message-circle"],shopping:["#8b5cf6","shopping-bag"],money:["#0aa36c","circle-dollar-sign"],ship:["#2f7de1","truck"],favorites:["#f08c1e","star"],work:["#2f7de1","briefcase"],fun:["#d94f9e","clapperboard"],class:["#7b4dff","graduation-cap"],study:["#0aa3a3","book-open"],life:["#25a35a","leaf"],essentials:["#5a6b8c","sparkles"]};
/* old saved groups may still carry emoji icons; map them to the professional set */
const EMOJI_ICON={"💬":"message-circle","🛍️":"shopping-bag","🛍":"shopping-bag","💲":"circle-dollar-sign","🚚":"truck","⭐":"star","💼":"briefcase","🎬":"clapperboard","🎓":"graduation-cap","📚":"book-open","🌿":"leaf","✦":"sparkles","▦":"layout-grid"};
function groupIconHTML(g){const k=String(g.name||"").trim().toLowerCase();const gi=GROUP_ICONS[k];
 const icon=(gi&&gi[1])||(UI_ICONS[g.icon]?g.icon:EMOJI_ICON[g.icon])||"layout-grid";
 const bg=gi?gi[0]:colorFor(g.name||"Group");
 return `<span class="group-icon" style="background:${bg}">${uiIcon(icon,19)}</span>`}
let dragData=null;
function renderGroups(){const wrap=$("#groups");wrap.innerHTML="";
 state.groups.forEach((g,gi)=>{
  const card=document.createElement("section");card.className="group glass";card.dataset.gid=g.id;
  card.innerHTML=`<div class="group-head" draggable="true" title="Drag to move group">${groupIconHTML(g)}<h3>${esc(g.name)}</h3><span class="count">${g.items.length}</span><span class="group-grip" aria-hidden="true">${uiIcon("grip-vertical",15)}</span><button class="mini-btn" data-act="edit-group" aria-label="Rename group">${uiIcon("pencil",14)}</button><button class="mini-btn" data-act="del-group" aria-label="Delete group">${uiIcon("trash-2",14)}</button></div><div class="tiles"></div>`;
  const tiles=card.querySelector(".tiles");
  g.items.forEach(item=>{
   const a=document.createElement("a");a.className="tile";a.href=item.url;a.draggable=true;a.dataset.id=item.id;a.dataset.name=item.name;
   a.innerHTML=`${tileIconHTML(item.name,item.url)}<span class="tile-label">${esc(item.name)}</span><span class="tile-actions"><button data-act="edit" aria-label="Edit shortcut">${uiIcon("pencil",14)}</button><button data-act="del" aria-label="Delete shortcut">${uiIcon("x",14)}</button></span>`;
   a.addEventListener("click",e=>{if(e.target.closest("button")){e.preventDefault();return}recordRecent(item.url,item.name)});
   const deleteItem=()=>{const idx=g.items.findIndex(x=>x.id===item.id);if(idx<0)return;g.items.splice(idx,1);save();renderAll();undoToast(item.name,()=>g.items.splice(Math.min(idx,g.items.length),0,item))};
   a.querySelector('[data-act="edit"]').onclick=async()=>{const r=await openModal({title:"Edit shortcut",submitLabel:"Save",extraLabel:"Delete",fields:[{name:"url",label:"Website URL",value:item.url,placeholder:"youtube.com"},{name:"name",label:"Name (empty = auto from website)",value:item.name}]});if(!r)return;if(r.__extra){deleteItem();return}item.url=normUrl(r.url)||item.url;item.name=r.name.trim()||nameFromUrl(item.url);save();renderAll()};
   a.querySelector('[data-act="del"]').onclick=async()=>{if(await confirmModal("Delete shortcut","Delete "+item.name+" from "+g.name+"?"))deleteItem()};
   a.addEventListener("dragstart",e=>{dragData={type:"item",gid:g.id,id:item.id};e.dataTransfer.effectAllowed="move"});
   a.addEventListener("dragover",e=>{if(dragData&&dragData.type==="item"){e.preventDefault();card.classList.add("drag-over")}});
   a.addEventListener("dragleave",()=>card.classList.remove("drag-over"));
   a.addEventListener("drop",e=>{e.preventDefault();card.classList.remove("drag-over");dropItem(g,item.id)});
   tiles.appendChild(a)});
  if(!g.items.length){const hint=document.createElement("p");hint.className="group-empty-hint";hint.textContent="No shortcuts yet — tap Add to put your first site here.";tiles.appendChild(hint)}
  const add=document.createElement("button");add.className="tile add-tile";add.innerHTML=`<span class="letter add-letter">${uiIcon("plus",20)}</span><span class="tile-label">Add</span>`;
  add.onclick=async()=>{const r=await openModal({title:"Add shortcut to "+g.name,submitLabel:"Add",message:"Its icon will be added automatically.",fields:[{name:"url",label:"Website URL",placeholder:"youtube.com"},{name:"name",label:"Name (empty = auto from website)",placeholder:"Auto"}]});
   if(!r||!r.url.trim())return;const finalUrl=normUrl(r.url);
   const finalName=r.name.trim()||nameFromUrl(finalUrl);
   g.items.push(S(finalName,finalUrl));save();renderAll();toast("Added "+finalName+" with its icon")};
  tiles.appendChild(add);
  tiles.addEventListener("dragover",e=>{if(dragData&&dragData.type==="item")e.preventDefault()});
  tiles.addEventListener("drop",e=>{if(e.target===tiles){e.preventDefault();dropItem(g,null)}});
  const head=card.querySelector(".group-head");
  head.addEventListener("dragstart",e=>{dragData={type:"group",gid:g.id};e.dataTransfer.effectAllowed="move"});
  card.addEventListener("dragover",e=>{if(dragData&&((dragData.type==="group"&&dragData.gid!==g.id)||dragData.type==="item")){e.preventDefault();card.classList.add("drag-over")}});
  card.addEventListener("dragleave",()=>card.classList.remove("drag-over"));
  card.addEventListener("drop",e=>{if(dragData&&dragData.type==="item"&&!e.target.closest(".tile")){e.preventDefault();card.classList.remove("drag-over");dropItem(g,null);return}
   if(dragData&&dragData.type==="group"){e.preventDefault();card.classList.remove("drag-over");
    const from=state.groups.findIndex(x=>x.id===dragData.gid),to=gi;const[moved]=state.groups.splice(from,1);state.groups.splice(to,0,moved);dragData=null;save();renderAll()}});
  const deleteGroup=()=>{const idx=state.groups.findIndex(x=>x.id===g.id);if(idx<0)return;state.groups.splice(idx,1);save();renderAll();undoToast(g.name+" group",()=>state.groups.splice(Math.min(idx,state.groups.length),0,g))};
  card.querySelector('[data-act="edit-group"]').onclick=async()=>{const r=await openModal({title:"Rename group",submitLabel:"Save",extraLabel:"Delete group",fields:[{name:"name",label:"Group name",value:g.name}]});if(!r)return;if(r.__extra){deleteGroup();return}if(r.name.trim()){g.name=r.name.trim();save();renderAll()}};
  card.querySelector('[data-act="del-group"]').onclick=async()=>{if(await confirmModal("Delete group","Delete "+g.name+" and its "+g.items.length+" shortcuts?"))deleteGroup()};
  wrap.appendChild(card)});
 renderChips()}
function dropItem(targetGroup,beforeId){if(!dragData||dragData.type!=="item")return;
 const from=state.groups.find(g=>g.id===dragData.gid);if(!from)return;
 const idx=from.items.findIndex(x=>x.id===dragData.id);if(idx<0)return;
 const[item]=from.items.splice(idx,1);
 const at=beforeId?targetGroup.items.findIndex(x=>x.id===beforeId):-1;
 if(at>=0)targetGroup.items.splice(at,0,item);else targetGroup.items.push(item);
 dragData=null;save();renderAll()}

function renderToday(){const list=$("#todayList");list.innerHTML="";
 state.today.forEach((t,ti)=>{const li=document.createElement("li");if(t.done)li.className="done";
  li.innerHTML=`<input type="checkbox" ${t.done?"checked":""} aria-label="Mark done"><span class="today-text">${esc(t.text)}</span>${t.tag?`<span class="today-chip today-tag">${esc(t.tag)}</span>`:""}${t.time?`<span class="today-chip today-time">${esc(t.time)}</span>`:""}<button class="mini-btn" aria-label="Delete task">${uiIcon("x",14)}</button>`;
  li.querySelector("input").onchange=e=>{t.done=e.target.checked;save();renderToday()};
  li.querySelector("button").onclick=()=>{state.today.splice(ti,1);save();renderToday();undoToast("Task",()=>state.today.splice(Math.min(ti,state.today.length),0,t))};
  list.appendChild(li)});
 const done=state.today.filter(t=>t.done).length,total=state.today.length,pct=total?Math.round(done/total*100):0;
 $("#todayBar").style.width=pct+"%";$("#todayCount").textContent=done+" of "+total+" done";$("#todayPct").textContent=pct+"%";
 if(typeof renderBell==="function")renderBell()}
function renderTemplates(){const list=$("#templateList");list.innerHTML="";
 state.templates.forEach((t,ti)=>{const li=document.createElement("li");
  li.innerHTML=`<span class="t-icon t-icon-${ti%3}">${uiIcon(["message-circle","shopping-bag","undo-2"][ti%3],16)}</span><div class="t-text"><strong>${esc(t.title)}</strong><small>${esc(t.body)}</small></div><button class="copy-btn">${uiIcon("copy",13)}Copy</button><button class="mini-btn" aria-label="Edit template">${uiIcon("pencil",14)}</button><button class="mini-btn" aria-label="Delete template">${uiIcon("x",14)}</button>`;
  const[copy,edit,del]=li.querySelectorAll("button");
  const doCopy=async()=>{try{await navigator.clipboard.writeText(t.body);toast("Copied: "+t.title)}catch(e){await openModal({title:"Copy this text",submitLabel:"Done",fields:[{name:"body",label:t.title,value:t.body,readonly:true}]})}};
  copy.onclick=doCopy;
  li.classList.add("template-copyable");li.title="Click to copy";
  li.onclick=e=>{if(e.target.closest("button"))return;doCopy()};
  const deleteTemplate=()=>{const idx=state.templates.findIndex(x=>x.id===t.id);if(idx<0)return;state.templates.splice(idx,1);save();renderTemplates();undoToast(t.title+" template",()=>state.templates.splice(Math.min(idx,state.templates.length),0,t))};
  edit.onclick=async()=>{const r=await openModal({title:"Edit template",submitLabel:"Save",extraLabel:"Delete",fields:[{name:"title",label:"Title",value:t.title},{name:"body",label:"Text to copy",value:t.body}]});if(!r)return;if(r.__extra){deleteTemplate();return}t.title=r.title.trim()||t.title;t.body=r.body;save();renderTemplates()};
  del.onclick=async()=>{if(await confirmModal("Delete template","Delete \u201c"+t.title+"\u201d?"))deleteTemplate()};
  list.appendChild(li)})}
function renderApps(){$("#googleApps").innerHTML=GOOGLE_APPS.map(([n,u,c])=>`<a href="${u}" role="menuitem" data-app-name="${esc(n)}">${tileIconHTML(n,u).replace('class="letter','class="letter app-letter')}${n}</a>`).join("");document.querySelectorAll("#googleApps a").forEach(a=>a.addEventListener("click",()=>recordRecent(a.href,a.dataset.appName)))}
function syncPanel(){$("#setName").value=greetingName();$("#setMessage").value=state.message;$("#setCity").value=state.city;
 $("#setPreset").value=state.preset;$("#setBlur").value=state.blur;syncBgThemes();
 $("#showToday").checked=state.show.today;$("#showTemplates").checked=state.show.templates;$("#showWeather").checked=state.show.weather;
 $("#showFocus").checked=state.show.focus;$("#showGroups").checked=state.show.groups}
function renderAll(){applyLook();renderGroups();renderToday();renderTemplates();syncPanel();if(typeof renderBookmarks==="function")renderBookmarks();if(typeof renderShortcutPrompt==="function")renderShortcutPrompt()}

/* Search + launcher */
const searchInput=$("#searchInput"),launcher=$("#launcherResults");
function doSearch(q){q=q.trim();if(!q)return;
 if(/^[^\s]+\.[^\s]{2,}(\/\S*)?$/.test(q)&&!q.includes(" ")){const u=normUrl(q);recordRecent(u);location.href=u;return}
 if(typeof chrome!=="undefined"&&chrome.search&&chrome.search.query){chrome.search.query({text:q,disposition:"CURRENT_TAB"});return}
 location.href="https://www.google.com/search?q="+encodeURIComponent(q)}
$("#searchForm").addEventListener("submit",e=>{e.preventDefault();
 const active=launcher.querySelector("a.active");if(active&&!launcher.hidden){recordRecent(active.href,active.dataset.name);location.href=active.href;return}
 doSearch(searchInput.value)});
searchInput.addEventListener("input",()=>{const q=searchInput.value.trim().toLowerCase();
 if(!q){launcher.hidden=true;return}
 const hits=state.groups.flatMap(g=>g.items.map(i=>({...i,group:g.name}))).filter(i=>i.name.toLowerCase().includes(q)).slice(0,8);
 if(!hits.length){launcher.hidden=true;return}
 launcher.innerHTML=hits.map((i,idx)=>`<a href="${esc(i.url)}" data-name="${esc(i.name)}" class="${idx===0?"active":""}"><span>${esc(i.name)}</span><small>${esc(i.group)}</small></a>`).join("");
 launcher.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>recordRecent(a.href,a.dataset.name)));
 launcher.hidden=false});
document.addEventListener("keydown",e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();const t=document.querySelector(".topbar.nav-search-visible")?navSearchInput:searchInput;t.focus();t.select()}
 if(e.key==="Escape"){if(modalResolve){closeModal(null);return}launcher.hidden=true;$("#googleApps").hidden=true;togglePanel(true);closeProfileMenu();if(typeof closeBell==="function")closeBell();if(typeof closeBookmarks==="function")closeBookmarks()}});
searchInput.addEventListener("blur",()=>setTimeout(()=>launcher.hidden=true,180));

/* v0.2.27 navbar search: same search behaviour as the main bar. */
const navSearchInput=$("#navSearchInput");
$("#navSearchForm").addEventListener("submit",e=>{e.preventDefault();doSearch(navSearchInput.value)});
navSearchInput.addEventListener("input",()=>{searchInput.value=navSearchInput.value});
searchInput.addEventListener("input",()=>{navSearchInput.value=searchInput.value});


/* Voice + lens search buttons */
const micBtn=$("#micBtn"),lensBtn=$("#lensBtn");
if(micBtn)micBtn.onclick=()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){toast("Voice search is not available in this browser");searchInput.focus();return}
 const r=new SR();r.lang=navigator.language||"en-US";
 r.onresult=e=>{searchInput.value=e.results[0][0].transcript;doSearch(searchInput.value)};
 r.onerror=()=>toast("Could not hear that — please type instead");
 toast("Listening…");try{r.start()}catch(e){}};
if(lensBtn)lensBtn.onclick=()=>{window.open("https://lens.google.com/upload","_blank")};

/* Panels */
const appsBtn=$("#googleAppsBtn"),appsPanel=$("#googleApps");
appsBtn.onclick=()=>{appsPanel.hidden=!appsPanel.hidden;appsBtn.setAttribute("aria-expanded",String(!appsPanel.hidden))};
document.addEventListener("click",e=>{if(!appsPanel.hidden&&!e.target.closest("#googleApps,#googleAppsBtn"))appsPanel.hidden=true});
const panel=$("#customizePanel");
let panelCloseTimer=null;
function togglePanel(force){
 const shouldHide=force!==undefined?force:!panel.hidden;
 const btn=$("#customizeBtn");
 if(shouldHide){
  if(panel.hidden)return;
  btn.setAttribute("aria-expanded","false");
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){panel.hidden=true;return}
  panel.classList.add("closing");
  clearTimeout(panelCloseTimer);
  panelCloseTimer=setTimeout(()=>{panel.hidden=true;panel.classList.remove("closing")},230);
 }else{
  clearTimeout(panelCloseTimer);
  panel.classList.remove("closing");
  panel.hidden=false;
  btn.setAttribute("aria-expanded","true");
 }}
$("#customizeBtn").onclick=()=>togglePanel();
$("#customizeClose").onclick=()=>togglePanel(true);
document.addEventListener("click",e=>{
 if(panel.hidden||panel.classList.contains("closing"))return;
 if(!document.contains(e.target))return; /* modal buttons detach on close */
 if(!e.target.closest("#customizePanel,#customizeBtn,#gearBtn,#bellPanel,#bookmarksPanel,#bookmarksBtn,#modalRoot,[data-nav='settings']"))togglePanel(true)});
$("#footerTheme").onclick=()=>{state.theme=effectiveDark()?"light":"dark";if(state.theme==="light"&&DARK_BGS.includes(state.bg)){state.bg="aurora-light";toast("Background switched to Aurora Light to match Light theme")}save();renderAll()};
async function resetAll(){if(await confirmModal("Reset everything","Reset to defaults? Your shortcuts, tasks and templates will be replaced.","Reset")){const keepRating=state.rating,keepFirst=state.firstUsedAt;state=defaults();state.onboardingDone=true;state.rating=keepRating;state.firstUsedAt=keepFirst;historyRecents=bmIsExtension()?historyRecents:[];greetKey=null;save();renderAll();restoreFocus();toast("Reset done")}}
$("#resetBtn").onclick=resetAll;const fr=$("#footerReset"); if(fr) fr.onclick=resetAll;
$("#addGroupBtn").onclick=async()=>{const r=await openModal({title:"New group",submitLabel:"Add group",fields:[{name:"name",label:"Group name",placeholder:"e.g. Study"}]});if(!r||!r.name.trim())return;state.groups.push({id:uid(),name:r.name.trim(),icon:"layout-grid",items:[]});save();renderAll()};


/* Customize bindings */
$("#setName").oninput=e=>{state.name=e.target.value;state.customName=true;save();renderClock();renderProfileHead()};
$("#setMessage").oninput=e=>{state.message=e.target.value;save();renderClock()};
let cityTimer;$("#setCity").oninput=e=>{state.city=e.target.value;state.coords=null;save();renderWeather();clearTimeout(cityTimer);cityTimer=setTimeout(()=>fetchWeather(true),900)};
document.querySelectorAll("[data-theme-option]").forEach(b=>b.onclick=()=>{state.theme=b.dataset.themeOption;if(state.theme==="light"&&DARK_BGS.includes(state.bg)){state.bg="aurora-light";toast("Background switched to Aurora Light to match Light theme")}save();applyLook()});
document.querySelectorAll("[data-bg-option]").forEach(b=>b.onclick=()=>{const bg=b.dataset.bgOption;if(bg==="custom"&&!state.customBg){$("#setBgFile").click();return}state.bg=bg;let note="";if(DARK_BGS.includes(bg)&&state.theme!=="dark"){state.theme="dark";note="Theme switched to Dark to match background"}else if(LIGHT_BGS.includes(bg)&&state.theme!=="light"){state.theme="light";note="Theme switched to Light to match background"}save();applyLook();if(note)toast(note)});
if(window.matchMedia)window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change",()=>{if(state.theme==="auto")applyLook()});
$("#setBlur").oninput=e=>{state.blur=+e.target.value;save();applyLook()};
$("#setBgFile").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;
 const readAsDataURL=file=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(file)});
 try{
  const url=URL.createObjectURL(f);const img=new Image();
  await new Promise((res,rej)=>{img.onload=res;img.onerror=rej;img.src=url});
  const maxDim=1920,scale=Math.min(1,maxDim/Math.max(img.naturalWidth,img.naturalHeight));
  let dataUrl;
  if(scale===1&&f.size<=350*1024){dataUrl=await readAsDataURL(f)}
  else{const c=document.createElement("canvas");c.width=Math.round(img.naturalWidth*scale);c.height=Math.round(img.naturalHeight*scale);
   c.getContext("2d").drawImage(img,0,0,c.width,c.height);
   dataUrl=c.toDataURL("image/webp",0.82);if(!dataUrl.startsWith("data:image/webp"))dataUrl=c.toDataURL("image/jpeg",0.82)}
  URL.revokeObjectURL(url);
  state.customBg=dataUrl;state.bg="custom";save();renderAll();
  toast("Background saved on this computer ("+Math.max(1,Math.round(dataUrl.length*3/4096))+" KB)");
 }catch(err){try{state.customBg=await readAsDataURL(f);state.bg="custom";save();renderAll();toast("Background saved on this computer")}catch(e2){toast("That image could not be loaded")}}};
[["showToday","today"],["showTemplates","templates"],["showWeather","weather"],["showFocus","focus"],["showGroups","groups"]]
 .forEach(([id,key])=>{$("#"+id).onchange=e=>{state.show[key]=e.target.checked;save();applyLook()}});
$("#setPreset").onchange=async e=>{const p=e.target.value;if(!(await confirmModal("Switch preset","Shortcut groups will be replaced. Tasks and templates stay.","Switch"))){e.target.value=state.preset;return}
 state.preset=p;state.groups=JSON.parse(JSON.stringify(PRESETS[p].groups));state.message=PRESETS[p].message;
 if(p==="minimal"){state.show.today=false;state.show.templates=false}else{state.show.today=true;state.show.templates=true}
 save();renderAll();toast("Preset applied")};
$("#exportBtn").onclick=()=>{const clean={...state};delete clean.googleProfile;delete clean.authToken;delete clean.token;const blob=new Blob([JSON.stringify(clean,null,2)],{type:"application/json"});
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="daynest-settings.json";a.click();URL.revokeObjectURL(a.href)};
$("#importFile").onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();
 r.onload=()=>{try{const parsed=JSON.parse(r.result);delete parsed.googleProfile;delete parsed.authToken;delete parsed.token;state=Object.assign(defaults(),parsed);delete state.onboarded;if(!("onboardingDone" in parsed))state.onboardingDone=true;if(!KNOWN_BGS.includes(state.bg))state.bg="aurora-light";if(!["light","dark","auto"].includes(state.theme))state.theme="light";migratePresetAndDefaults();greetKey=null;save();renderAll();restoreFocus();toast("Settings imported")}catch(err){openModal({title:"Import failed",message:"This file is not a valid settings file.",submitLabel:"OK"})}};r.readAsText(f)};

/* Today + templates forms */
function fmtTime(v){if(!v)return"";const[h,m]=v.split(":").map(Number);if(isNaN(h))return v;
 const ap=h<12?"AM":"PM";return ((h%12)||12)+":"+String(m||0).padStart(2,"0")+" "+ap}
$("#todayForm").onsubmit=e=>{e.preventDefault();const v=$("#todayInput").value.trim();if(!v)return;
 const tag=$("#todayTag").value.trim(),time=fmtTime($("#todayTime").value);
 state.today.push({id:uid(),text:v,done:false,...(tag?{tag}:{}),...(time?{time}:{})});
 $("#todayInput").value="";$("#todayTag").value="";$("#todayTime").value="";save();renderToday()};
$("#templateForm").onsubmit=e=>{e.preventDefault();const title=$("#templateTitle").value.trim(),body=$("#templateBody").value.trim();
 if(!title||!body)return;state.templates.push({id:uid(),title,body});$("#templateTitle").value="";$("#templateBody").value="";save();renderTemplates()};

/* Focus timer — state persists in saved settings (v0.2.31):
   running sessions store an end timestamp so refresh/new tab
   resumes with the true remaining time; paused sessions store
   remaining seconds. Finishing while away shows complete. */
let focusLeft=25*60,focusTimer=null;
function focusState(){const d=defaults().focus;let f=state.focus;
 if(!f||typeof f!=="object")f=state.focus=d;
 f.duration=Math.max(60,Math.min(86400,Math.round(+f.duration)||d.duration));
 f.remaining=Math.max(0,Math.min(f.duration,Math.round(+f.remaining)));
 if(isNaN(f.remaining))f.remaining=f.duration;
 f.endsAt=(+f.endsAt>0)?+f.endsAt:null;f.running=!!f.running&&!!f.endsAt;f.finished=!!f.finished;
 return f}
function fmtFocus(sec){sec=Math.max(0,Math.round(sec));return String(Math.floor(sec/60)).padStart(2,"0")+":"+String(sec%60).padStart(2,"0")}
function drawFocus(){$("#focusTime").textContent=fmtFocus(focusLeft);
 $("#focusToggle").innerHTML=uiIcon(focusTimer?"pause":"play",15);
 $("#focusToggle").setAttribute("aria-label",focusTimer?"Pause focus timer":"Start focus timer");
 const bp=$("#bellPanel");if(bp&&!bp.hidden&&typeof renderBell==="function")renderBell()}
function stopFocusInterval(){if(focusTimer){clearInterval(focusTimer);focusTimer=null}}
function finishFocus(announce){const f=focusState();stopFocusInterval();
 f.running=false;f.endsAt=null;f.remaining=0;f.finished=true;focusLeft=0;save();drawFocus();
 if(announce)toast("Focus session complete")}
function tickFocus(){const f=focusState();if(!f.running||!f.endsAt)return;
 focusLeft=Math.ceil((f.endsAt-Date.now())/1000);
 if(focusLeft<=0){finishFocus(true);return}drawFocus()}
function startFocusInterval(){stopFocusInterval();focusTimer=setInterval(tickFocus,250);tickFocus()}
function restoreFocus(){const f=focusState();stopFocusInterval();
 if(f.running&&f.endsAt){
  focusLeft=Math.ceil((f.endsAt-Date.now())/1000);
  if(focusLeft<=0){finishFocus(true);return}
  f.remaining=focusLeft;startFocusInterval();return}
 focusLeft=f.finished?0:f.remaining;drawFocus()}
$("#focusToggle").onclick=()=>{const f=focusState();
 if(focusTimer){focusLeft=Math.max(0,Math.ceil((f.endsAt-Date.now())/1000));
  stopFocusInterval();f.running=false;f.endsAt=null;f.remaining=focusLeft;f.finished=false;save();drawFocus();return}
 if(f.finished||focusLeft<=0)focusLeft=f.duration;
 f.finished=false;f.remaining=focusLeft;f.endsAt=Date.now()+focusLeft*1000;f.running=true;save();startFocusInterval()};
$("#focusReset").onclick=()=>{const f=focusState();stopFocusInterval();
 f.running=false;f.endsAt=null;f.finished=false;f.remaining=f.duration;focusLeft=f.duration;save();drawFocus()};
/* v0.2.43 focus custom time (Omar): presets + own minutes, click the
   Focus time to open; Start/Pause/Off in panel; duration persists. */
function setFocusMinutes(min,start){
 min=Math.max(1,Math.min(180,Math.round(+min)||0));if(!min)return false;
 const f=focusState();stopFocusInterval();
 f.duration=min*60;f.remaining=f.duration;f.running=false;f.endsAt=null;f.finished=false;
 focusLeft=f.duration;save();drawFocus();syncFocusPanel();
 if(start)$("#focusToggle").click();
 return true}
function syncFocusPanel(){
 const f=focusState(),mins=Math.round(f.duration/60);
 document.querySelectorAll("[data-focus-min]").forEach(b=>b.classList.toggle("active",+b.dataset.focusMin===mins));
 const inp=$("#focusCustomMin");if(inp&&document.activeElement!==inp)inp.value=mins;
 const sp=$("#focusStartPause");if(sp)sp.textContent=focusTimer?"Pause":(f.finished?"Start again":"Start")}
function closeFocusPanel(){const fp=$("#focusPanel");if(fp&&!fp.hidden){fp.hidden=true;
 const b=$("#focusTimeBtn");if(b)b.setAttribute("aria-expanded","false")}}
$("#focusTimeBtn").onclick=e=>{e.stopPropagation();const fp=$("#focusPanel");
 const open=fp.hidden;fp.hidden=!open;$("#focusTimeBtn").setAttribute("aria-expanded",String(open));
 if(open)syncFocusPanel()};
$("#focusPanel").addEventListener("click",e=>e.stopPropagation());
document.addEventListener("click",()=>closeFocusPanel());
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeFocusPanel()});
document.querySelectorAll("[data-focus-min]").forEach(b=>b.onclick=()=>{
 if(setFocusMinutes(+b.dataset.focusMin,false))toast("Focus set to "+b.dataset.focusMin+" minutes")});
$("#focusCustomForm").onsubmit=e=>{e.preventDefault();
 const v=+$("#focusCustomMin").value;
 if(!v||v<1||v>180){toast("Enter 1 to 180 minutes");return}
 if(setFocusMinutes(v,false))toast("Focus set to "+Math.round(v)+" minutes")};
$("#focusStartPause").onclick=()=>{$("#focusToggle").click();syncFocusPanel()};
$("#focusOff").onclick=()=>{$("#focusReset").click();syncFocusPanel();toast("Focus timer off")};
const _drawFocus=drawFocus;drawFocus=function(){_drawFocus();syncFocusPanel()};

/* v0.2.16: bell and footer links are real (Omar audit fix).
   Bell shows only genuine state from this page — remaining Today
   tasks, focus timer, loaded weather, sign-in — never fake
   notifications; the orange dot appears only when tasks remain.
   Footer links each go to their own section. */
function goToSection(sel,showKey){
 if(showKey&&state.show&&state.show[showKey]===false){state.show[showKey]=true;save();applyLook();syncPanel()}
 const el=$(sel);if(!el)return;
 el.scrollIntoView({behavior:"smooth",block:"start"});
 el.classList.remove("flash-highlight");void el.offsetWidth;el.classList.add("flash-highlight");
 setTimeout(()=>el.classList.remove("flash-highlight"),1700)}
function startFocus(){if(!focusTimer)$("#focusToggle").click()}
document.querySelectorAll("[data-nav]").forEach(b=>{b.onclick=()=>{
 const k=b.dataset.nav;
 if(k==="shortcuts")goToSection("#groups","groups");
 else if(k==="templates")goToSection("#templatesCard","templates");
 else if(k==="focus"){goToSection("#focusPill","focus");startFocus()}
 else if(k==="settings")togglePanel(false)}});
const bellBtn=$("#bellBtn"),bellPanel=$("#bellPanel");
function closeBell(){if(bellPanel&&!bellPanel.hidden){bellPanel.hidden=true;
 if(bellBtn)bellBtn.setAttribute("aria-expanded","false")}}
function renderBell(){
 const remaining=state.today.filter(t=>!t.done).length,total=state.today.length,done=total-remaining;
 const dot=$("#bellDot");if(dot)dot.hidden=remaining===0;
 if(bellBtn)bellBtn.setAttribute("aria-label",remaining?("Notifications, "+remaining+" task"+(remaining===1?"":"s")+" remaining today"):"Notifications");
 if(!bellPanel)return;
 const ft=fmtFocus(focusLeft);const fs=focusState();
 const focusText=focusTimer?("Running — "+ft+" left"):(fs.finished?"Complete — nice work":(focusLeft<fs.duration?("Paused — "+ft+" left"):("Ready — "+fmtFocus(fs.duration)+" session")));
 const w=state.weather;
 const weatherText=(w&&typeof w.temp==="number"&&w.city===(state.city||"Your city"))
   ?(Math.round(w.temp)+"° in "+(state.city||w.city)+", "+((WMO[w.code]||[""])[0]||""))
   :("Weather for "+(state.city||"your city")+" not loaded yet");
 const signed=(typeof googleProfile!=="undefined"&&googleProfile);
 const items=[
  ["list-checks",remaining?(remaining+" task"+(remaining===1?"":"s")+" left today"):("All "+total+" tasks done"),done+" of "+total+" done","today"],
  ["timer","Focus timer",focusText,"focus"],
  ["cloud-sun","Weather",weatherText,"weather"],
  ["circle-user",signed?("Signed in as "+(googleProfile.name||googleProfile.email)):"Not signed in",signed?(googleProfile.email||"Google account"):"Continue with Google to fill name and photo","profile"]];
 bellPanel.innerHTML='<div class="bell-head"><strong>Notifications</strong><small>'+(remaining?remaining+" to do today":"All caught up")+'</small></div>'+
  items.map(([icon,title,sub,act])=>'<button type="button" class="bell-item" role="menuitem" data-bell="'+act+'"><span class="bell-ic">'+uiIcon(icon,17)+'</span><span class="bell-text"><strong>'+esc(title)+'</strong><small>'+esc(sub)+'</small></span></button>').join("");
 bellPanel.querySelectorAll("[data-bell]").forEach(b=>{b.onclick=()=>{
  const act=b.dataset.bell;closeBell();
  if(act==="today")goToSection("#todayCard","today");
  else if(act==="focus"){goToSection("#focusPill","focus");startFocus()}
  else if(act==="weather")togglePanel(false);
  else if(act==="profile"){const pb=$("#profileBtn");if(pb)pb.click()}}})}
if(bellBtn&&bellPanel){
 bellBtn.onclick=()=>{const open=bellPanel.hidden;
  if(open){renderBell();$("#googleApps").hidden=true;if(typeof closeProfileMenu==="function")closeProfileMenu()}
  bellPanel.hidden=!open;bellBtn.setAttribute("aria-expanded",String(open))};
 document.addEventListener("click",e=>{
  if(!e.target.isConnected)return;
  if(!bellPanel.hidden&&!e.target.closest("#bellPanel,#bellBtn"))closeBell()})}


/* v0.2.32 Bookmarks (Option A, Omar): topbar button + glass panel,
   ONE flat list — no categories/folders. v0.2.33: the button is
   always visible in the top bar; the Settings toggle was removed.
   In the extension the optional "bookmarks" permission is requested
   only on the panel click / Allow button, then chrome.bookmarks is
   read flat (title/url/favicon
   via the existing tile icon). On the web demo there is no
   chrome.bookmarks, so bookmarks are added manually and saved
   locally; installing the extension imports Chrome bookmarks
   automatically. Manual bookmarks can be deleted (with undo);
   Chrome bookmarks are never modified. */
let chromeBookmarks=[],chromeTopSites=[],bmPermission="unknown"; /* unknown|granted|denied|web */
const bmBtnEl=$("#bookmarksBtn"),bmPanelEl=$("#bookmarksPanel");
function bmIsExtension(){return location.protocol==="chrome-extension:"||location.protocol==="moz-extension:"}
function closeBookmarks(){if(bmPanelEl&&!bmPanelEl.hidden){bmPanelEl.hidden=true;
 if(bmBtnEl)bmBtnEl.setAttribute("aria-expanded","false")}}
function bmHost(u){try{return new URL(u).hostname.replace(/^www\./,"")}catch(e){return u}}
function bmManual(){if(!Array.isArray(state.bookmarks))state.bookmarks=[];
 return state.bookmarks.filter(b=>b&&b.url).map(b=>({id:b.id,title:b.title||nameFromUrl(b.url),url:b.url,manual:true}))}
function bmAll(){const seen=new Set(),out=[];
 [...chromeBookmarks,...bmManual()].forEach(b=>{const k=b.url;if(seen.has(k)&&!b.manual)return;seen.add(k);out.push(b)});
 return out}
function renderBookmarks(){const list=$("#bmList");if(!list)return;
 const q=($("#bmSearch").value||"").trim().toLowerCase();
 const all=bmAll();
 const hits=q?all.filter(b=>(b.title+" "+b.url).toLowerCase().includes(q)):all;
 $("#bmCount").textContent=all.length?all.length+" saved":"";
 const note=$("#bmNote");
 if(!bmIsExtension())note.innerHTML="Web demo can't read your Chrome bookmarks. Add them manually below — each one also lands in its Work / Chat / AI / Shopping card. In the extension, Chrome bookmarks import into cards automatically after permission.";
 else if(bmPermission==="denied")note.innerHTML='Chrome permission was not given, so your shortcuts/bookmarks cannot be read. <button type="button" id="bmAllow" class="bm-allow">Allow shortcuts + bookmarks</button> Manual bookmarks below still work.';
 else if(bmPermission==="granted")note.textContent=(chromeBookmarks.length||chromeTopSites.length)?"Your Chrome bookmarks, one flat list. Your most-visited Chrome shortcuts and bookmarks also import into Work / Chat / AI / Shopping cards.":"No Chrome bookmarks or shortcuts found yet. Add one manually below.";
 else note.textContent="Loading your bookmarks…";
 const allow=$("#bmAllow");if(allow)allow.onclick=()=>loadChromeBookmarks(true);
 list.innerHTML="";
 if(!hits.length){list.innerHTML='<li class="bm-empty">'+(q?"No bookmarks match your search.":"No bookmarks yet — add your first one below.")+"</li>";return}
 hits.slice(0,300).forEach(b=>{
  const li=document.createElement("li");li.className="bm-item";
  li.innerHTML=`<a class="bm-link" href="${esc(b.url)}"><span class="bm-icon">${tileIconHTML(b.title,b.url)}</span><span class="bm-text"><strong>${esc(b.title)}</strong><small>${esc(bmHost(b.url))}</small></span></a>${b.manual?`<button type="button" class="mini-btn bm-del" aria-label="Delete bookmark">${uiIcon("x",14)}</button>`:""}`;
  const bmLink=li.querySelector(".bm-link");
  if(bmLink)bmLink.addEventListener("click",()=>recordRecent(b.url,b.title));
  const del=li.querySelector(".bm-del");
  if(del)del.onclick=()=>{const idx=state.bookmarks.findIndex(x=>x.id===b.id);if(idx<0)return;
   const[removed]=state.bookmarks.splice(idx,1);save();renderBookmarks();
   undoToast(b.title+" bookmark",()=>state.bookmarks.splice(Math.min(idx,state.bookmarks.length),0,removed))};
  list.appendChild(li)});
 if(hits.length>300){const li=document.createElement("li");li.className="bm-empty";
  li.textContent="Showing first 300 — search to find the rest.";list.appendChild(li)}}

/* v0.2.37 Bookmark-to-cards import (Omar): saved Chrome bookmarks
   become one-click shortcut tiles in Work / Chat / AI / Shopping
   cards (Money skipped). Domain decides the card; unknown -> Work.
   Auto-import runs once when permission is first granted; the
   "Import bookmarks into cards" button re-imports on demand.
   Deleted tiles stay deleted until the user imports again. */
const BM_CARD_ORDER=[["Work","briefcase"],["Chat","message-circle"],["AI","sparkles"],["Shopping","shopping-bag"]];
const BM_DOMAIN_CARDS={
 Chat:["whatsapp.com","messenger.com","mail.google.com","gmail.com","telegram.org","instagram.com","facebook.com","slack.com","discord.com"],
 AI:["chatgpt.com","openai.com","gemini.google.com","claude.ai","copilot.microsoft.com","perplexity.ai","deepseek.com","midjourney.com"],
 Shopping:["amazon.","daraz.","alibaba.com","aliexpress.","ebay.","etsy.com"]};
function bmClassify(url,title){let host="";try{host=new URL(normUrl(url)).hostname.toLowerCase()}catch(e){}
 for(const card of["Chat","AI","Shopping"])for(const d of BM_DOMAIN_CARDS[card])
  if(host===d||host.endsWith("."+d)||(d.endsWith(".")&&(host.startsWith(d)||host.includes("."+d))))return card;
 /* keyword rules second: domain + title + url text */
 const text=(host+" "+(title||"")+" "+String(url||"")).toLowerCase();
 if(/shop|store|market|e-?commerce/.test(text)||/(^|[^a-z])mart([^a-z]|$)/.test(text))return"Shopping";
 if(/chatbot|gpt/.test(text)||/(^|[^a-z])ai([^a-z]|$)/.test(text))return"AI";
 if(/chat|mail|messenger/.test(text))return"Chat";
 return"Work"}
function bmUrlKey(url){try{const h=new URL(normUrl(url)).hostname.replace(/^www\./,"").toLowerCase();
 if(h.endsWith(".google.com")||h==="google.com")return h;
 const parts=h.split(".");const twoPart=["co.uk","com.bd","co.in","com.au","co.jp","com.br"];
 return parts.length>=3&&twoPart.includes(parts.slice(-2).join("."))?parts.slice(-3).join("."):parts.slice(-2).join(".")}catch(e){return String(url).toLowerCase()}}
function ensureBookmarkCards(){if(!Array.isArray(state.groups))state.groups=[];
 BM_CARD_ORDER.forEach(([name,icon],i)=>{if(!state.groups.some(g=>g&&g.name===name))
  state.groups.splice(Math.min(i,state.groups.length),0,{id:uid(),name,icon,items:[]})})}
function importBookmarksToCards(list){
 ensureBookmarkCards();
 const existing=new Set();state.groups.forEach(g=>(g.items||[]).forEach(it=>existing.add(bmUrlKey(it.url))));
 let added=0,skipped=0;const perCard={};
 (list||[]).forEach(b=>{if(!b||!b.url||!/^https?:\/\//i.test(b.url))return;
  const key=bmUrlKey(b.url);if(existing.has(key)){skipped++;return}
  const cardName=bmClassify(b.url,b.title);
  const card=state.groups.find(g=>g.name===cardName);if(!card)return;
  if(!Array.isArray(card.items))card.items=[];
  if(card.items.length>=12){skipped++;return}
  card.items.push({id:uid(),name:(b.title||"").trim().slice(0,40)||nameFromUrl(b.url),url:b.url});
  existing.add(key);added++;perCard[cardName]=(perCard[cardName]||0)+1});
 state.bookmarkImportDone=true;save();renderAll();
 if(added)toast("Imported "+added+" shortcut"+(added===1?"":"s")+" into cards ("+Object.entries(perCard).map(([k,v])=>k+" "+v).join(", ")+")");
 else toast("No new shortcuts to import — cards already have them");
 return{added,skipped,perCard}}
function flattenBookmarks(nodes,out){(nodes||[]).forEach(n=>{
 if(n.url&&/^https?:\/\//i.test(n.url))out.push({id:"chrome-"+n.id,title:(n.title||"").trim()||nameFromUrl(n.url),url:n.url,manual:false});
 if(n.children)flattenBookmarks(n.children,out)});return out}
function bmImportList(){return [...chromeTopSites,...chromeBookmarks]}
async function loadChromeBookmarks(request){
 if(!bmIsExtension()){bmPermission="web";renderBookmarks();return}
 try{
  if(typeof chrome==="undefined"||!chrome.permissions){bmPermission="denied";renderBookmarks();return}
  let granted=false;
  /* v0.2.48 (Omar: "browser shortcut গুলা এখানে হচ্ছে না"): Chrome's
     new-tab shortcuts are most-visited sites (chrome.topSites), NOT
     bookmarks — importing bookmarks alone left his cards empty.
     Request bookmarks+topSites together (optional, only on click),
     and request FIRST inside the click gesture: awaiting contains()
     before request() can lose transient activation, then Chrome
     refuses the prompt and nothing imports. */
  if(request)granted=await chrome.permissions.request({permissions:["bookmarks","topSites"]});
  else if(chrome.permissions.contains)granted=await chrome.permissions.contains({permissions:["bookmarks"]});
  if(!granted){bmPermission=request?"denied":"unknown";renderBookmarks();renderShortcutPrompt();return}
  bmPermission="granted";
  if(chrome.topSites&&chrome.topSites.get){
   try{const tops=await chrome.topSites.get();
    chromeTopSites=(tops||[]).filter(t=>t&&t.url&&/^https?:\/\//i.test(t.url))
     .map(t=>({id:"top-"+t.url,title:(t.title||"").trim()||nameFromUrl(t.url),url:t.url,manual:false}))}catch(e){chromeTopSites=[]}}
  if(chrome.bookmarks&&chrome.bookmarks.getTree){
   const tree=await chrome.bookmarks.getTree();
   chromeBookmarks=flattenBookmarks(tree,[]);
  }
 }catch(e){bmPermission="denied"}
 renderBookmarks();renderShortcutPrompt()}
if(bmBtnEl&&bmPanelEl){
 bmBtnEl.onclick=()=>{const open=bmPanelEl.hidden;
  if(open){$("#googleApps").hidden=true;closeBell();closeProfileMenu();renderBookmarks();
   loadChromeBookmarks(true).then(()=>{if(bmPermission==="granted"&&!state.bookmarkImportDone&&bmImportList().length)importBookmarksToCards(bmImportList())});
   setTimeout(()=>$("#bmSearch").focus(),40)}
  bmPanelEl.hidden=!open;bmBtnEl.setAttribute("aria-expanded",String(open))};
 $("#bmClose").onclick=closeBookmarks;
 const bmImp=$("#bmImportBtn");if(bmImp)bmImp.onclick=async()=>{
  if(bmIsExtension()){await loadChromeBookmarks(true);
   if(bmPermission==="granted")importBookmarksToCards(bmImportList());
   else toast("Allow shortcuts + bookmarks access first, then import")}
  else if(bmManual().length)importBookmarksToCards(bmManual());
  else toast("Add a bookmark below first — in the extension your Chrome bookmarks import automatically")};
 $("#bmSearch").addEventListener("input",renderBookmarks);
 $("#bmForm").onsubmit=e=>{e.preventDefault();
  const raw=$("#bmUrl").value.trim();if(!raw)return;
  const url=normUrl(raw);let ok=false;try{ok=/^https?:$/.test(new URL(url).protocol)}catch(err){}
  if(!ok){toast("Please enter a valid website");return}
  const title=$("#bmName").value.trim()||nameFromUrl(url);
  if(!Array.isArray(state.bookmarks))state.bookmarks=[];
  state.bookmarks.push({id:uid(),title,url});
  $("#bmName").value="";$("#bmUrl").value="";save();renderBookmarks();
  const r=importBookmarksToCards([{title,url}]);
  if(!r.added)toast("Bookmark added: "+title)};
 document.addEventListener("click",e=>{
  if(!e.target.isConnected)return;
  if(!bmPanelEl.hidden&&!e.target.closest("#bookmarksPanel,#bookmarksBtn"))closeBookmarks()});
}


/* v0.2.48: if onboarding was skipped / permission not given, cards
   stay empty with no visible way back. Show a clear prompt above the
   cards in the extension until shortcuts are imported or dismissed. */
function renderShortcutPrompt(){
 const el=$("#shortcutPrompt");if(!el)return;
 const tiles=(state.groups||[]).reduce((n,g)=>n+((g.items||[]).length),0);
 const show=bmIsExtension()&&state.onboardingDone&&!state.bookmarkImportDone&&!state.shortcutPromptDismissed&&tiles===0;
 el.hidden=!show;if(!show){el.innerHTML="";return}
 el.innerHTML='<span class="sp-text"><strong>Your Chrome shortcuts are not here yet.</strong><small>Bring your most-visited sites and bookmarks into the cards below.</small></span>'
  +'<button type="button" id="spImport" class="sp-btn">'+uiIcon("layout-grid",16)+' Bring my Chrome shortcuts</button>'
  +'<button type="button" id="spDismiss" class="mini-btn" aria-label="Dismiss">'+uiIcon("x",16)+"</button>";
 $("#spImport").onclick=async ev=>{const btn=ev.currentTarget;btn.disabled=true;btn.textContent="Asking Chrome…";
  await loadChromeBookmarks(true);
  if(bmPermission==="granted"){if(bmImportList().length)importBookmarksToCards(bmImportList());
   else toast("No Chrome shortcuts or bookmarks found yet")}
  else toast("Permission was not given — tap Bring my Chrome shortcuts and allow it");
  renderShortcutPrompt()};
 $("#spDismiss").onclick=()=>{state.shortcutPromptDismissed=true;save();renderShortcutPrompt()};
}

 /* Real weather via Open-Meteo (free, no API key, CORS-open: no host permission needed) */
const WMO={0:["Clear","sun"],1:["Mostly clear","cloud-sun"],2:["Partly cloudy","cloud-sun"],3:["Overcast","cloud"],45:["Fog","cloud-fog"],48:["Fog","cloud-fog"],51:["Light drizzle","cloud-drizzle"],53:["Drizzle","cloud-drizzle"],55:["Drizzle","cloud-drizzle"],56:["Freezing drizzle","cloud-rain"],57:["Freezing drizzle","cloud-rain"],61:["Light rain","cloud-rain"],63:["Rain","cloud-rain"],65:["Heavy rain","cloud-rain"],66:["Freezing rain","cloud-rain"],67:["Freezing rain","cloud-rain"],71:["Light snow","cloud-snow"],73:["Snow","snowflake"],75:["Heavy snow","snowflake"],77:["Snow grains","cloud-snow"],80:["Light showers","cloud-rain"],81:["Showers","cloud-rain"],82:["Heavy showers","cloud-lightning"],85:["Snow showers","cloud-snow"],86:["Snow showers","cloud-snow"],95:["Thunderstorm","cloud-lightning"],96:["Thunderstorm","cloud-lightning"],99:["Thunderstorm","cloud-lightning"]};
function renderWeather(){const w=state.weather,city=state.city||"Your city";
 const now=new Date();
 if(w&&w.sunrise&&w.sunset&&w.city===city){$("#clockSub").innerHTML=uiIcon("sunrise",14)+" Sunrise "+esc(w.sunrise)+" · "+uiIcon("sunset",14)+" Sunset "+esc(w.sunset)}else{$("#clockSub").textContent=""}
 if(w&&typeof w.temp==="number"&&w.city===city){
  const wt=$("#weatherTemp");wt.textContent=Math.round(w.temp)+"°";wt.classList.remove("weather-unavailable");
  $("#weatherIcon").innerHTML=uiIcon((WMO[w.code]||["","cloud-sun"])[1],26);
  $("#weatherCity").textContent=city+", "+(WMO[w.code]||[""])[0];
 }else{
  const wt=$("#weatherTemp");wt.textContent="—";wt.title="Weather unavailable";wt.classList.add("weather-unavailable");$("#weatherIcon").innerHTML=uiIcon("cloud-sun",18);
  $("#weatherCity").textContent=state.city?state.city:"Set city in Customize";
 }}
async function fetchWeather(force){
 const city=(state.city||"").trim();
 if(!city&&!state.coords){renderWeather();return}
 const w=state.weather;
 if(!force&&w&&w.city===city&&Date.now()-w.ts<30*60*1000){renderWeather();return}
 try{
  let lat,lon;
  if(state.coords){lat=state.coords.lat;lon=state.coords.lon}
  else{
   const g=await(await fetch("https://geocoding-api.open-meteo.com/v1/search?count=1&name="+encodeURIComponent(city))).json();
   if(!g.results||!g.results.length){renderWeather();return}
   lat=g.results[0].latitude;lon=g.results[0].longitude;
  }
  const url="https://api.open-meteo.com/v1/forecast?latitude="+lat+"&longitude="+lon+"&current=temperature_2m,weather_code&daily=sunrise,sunset&timezone=auto&forecast_days=1";
  const d=await(await fetch(url)).json();
  const fmt=t=>t?new Date(t).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",hour12:false}):"";
  state.weather={temp:d.current.temperature_2m,code:d.current.weather_code,city:city||"My location",
   sunrise:fmt(d.daily&&d.daily.sunrise&&d.daily.sunrise[0]),sunset:fmt(d.daily&&d.daily.sunset&&d.daily.sunset[0]),ts:Date.now()};
  if(!state.city)state.city="My location";
  save();renderWeather();
 }catch(e){renderWeather()/* offline: keep placeholder/last value */}
}
const locBtn=$("#useLocationBtn");
if(locBtn)locBtn.onclick=async()=>{
 const go=()=>{if(!navigator.geolocation){toast("Location not available in this browser");return}
  navigator.geolocation.getCurrentPosition(p=>{
   state.coords={lat:+p.coords.latitude.toFixed(3),lon:+p.coords.longitude.toFixed(3)};
   if(!state.city||state.city==="Dhaka")state.city="My location";
   save();syncPanel();fetchWeather(true);toast("Weather location saved on this computer");
  },()=>toast("Location permission was not given"))};
 if(typeof chrome!=="undefined"&&chrome.permissions&&chrome.permissions.request){
  try{const granted=await chrome.permissions.request({permissions:["geolocation"]});
   if(granted)go();else toast("Location permission was not given");return}catch(e){}
 }
 go()};

load().then(loadGoogleProfile).then(()=>{renderApps();renderAll();maybeOnboardingOrRating();loadHistoryRecents(false);renderBell();renderProfileMenu();restoreFocus();fetchWeather(false);setInterval(renderClock,20000);setInterval(()=>fetchWeather(false),30*60*1000)});

const gb=document.querySelector("#gearBtn"); if(gb) gb.addEventListener("click",()=>document.querySelector("#customizeBtn").click());

/* After editing the name in Customize, replay the typing once. */
document.addEventListener("focusout",e=>{if(e.target&&e.target.id==="setName"){greetKey=null;renderClock()}});

/* v0.2.11: sticky top bar gets its glossy glass background once the
   page is scrolled; transparent again back at the very top. */
(()=>{const bar=document.querySelector(".topbar");if(!bar)return;let ticking=false;
 const mainSearch=document.querySelector("#searchForm"),navForm=document.querySelector("#navSearchForm"),navInput=document.querySelector("#navSearchInput");
 const update=()=>{bar.classList.toggle("scrolled",window.scrollY>8);
  /* v0.2.38 (Omar): navbar search appears once the main search bar is
     about ONE-THIRD scrolled away — its top third passes under the sticky
     navbar — not only when it is fully gone; stays while focused. */
  let show=false;
  if(mainSearch){const r=mainSearch.getBoundingClientRect();
   show=(r.top+r.height/3)<=bar.getBoundingClientRect().bottom}
  if(document.activeElement===navInput)show=true;
  bar.classList.toggle("nav-search-visible",show);
  if(navForm){navForm.setAttribute("aria-hidden",String(!show))}
  if(navInput){navInput.tabIndex=show?0:-1}
  ticking=false};
 if(navInput)navInput.addEventListener("blur",()=>setTimeout(update,60));
 window.addEventListener("scroll",()=>{if(!ticking){ticking=true;requestAnimationFrame(update)}},{passive:true});
 update()})();


/* v0.2.12 Google profile sign-in (Omar: Continue with Google করলে নাম
   আর profile photo automatically get হয়ে যাবে). Standard Chrome
   extension practice: chrome.identity OAuth — Google shows its own
   sign-in/consent, this page never sees or asks for a password, and
   no token is stored. Only the returned name/email/photo are saved,
   locally on this computer, in a separate storage key so settings
   export/import never carries them. Until Omar creates a Google
   Cloud OAuth client and pastes its client_id into manifest.json
   (steps in README), the menu shows a friendly "setup pending" note
   instead of a broken error. Other providers (Apple/Microsoft/
   GitHub) need a backend OAuth server, so they are shown disabled
   as "coming later" — never faked. */
const GOOGLE_PLACEHOLDER_ID="YOUR_GOOGLE_OAUTH_CLIENT_ID.apps.googleusercontent.com";
/* v0.2.15: real Google sign-in on the WEB demo via Google Identity
   Services (GIS), using the Web-application OAuth client from Omar's
   Google Cloud project my-homepage-new-tab. The client ID is public
   (not a secret). GIS is remote code, so it is loaded ONLY on
   http/https pages — never inside the extension page (MV3 forbids
   remote code there; the extension keeps the chrome.identity path,
   which needs its own Chrome-extension OAuth client — see README).
   The web client ID must NOT go into manifest oauth2: getAuthToken
   only accepts a Chrome-extension client tied to the extension ID. */
const GOOGLE_WEB_CLIENT_ID="259353465933-4st7b7msvje3bsbho3v2qf8aghv7ai2r.apps.googleusercontent.com";
const isExtensionPage=()=>location.protocol==="chrome-extension:"||location.protocol==="moz-extension:";
let webAccessToken=""; /* memory only, never stored; used for revoke */
let gisLoading=null;
function loadGIS(){
 if(window.google&&google.accounts&&google.accounts.oauth2)return Promise.resolve();
 if(gisLoading)return gisLoading;
 gisLoading=new Promise((resolve,reject)=>{
  const sc=document.createElement("script");
  sc.src="https://accounts.google.com/gsi/client";sc.async=true;sc.defer=true;
  const timer=setTimeout(()=>reject(new Error("gis-timeout")),12000);
  sc.onload=()=>{clearTimeout(timer);
   if(window.google&&google.accounts&&google.accounts.oauth2)resolve();
   else reject(new Error("gis-unavailable"))};
  sc.onerror=()=>{clearTimeout(timer);gisLoading=null;reject(new Error("gis-load-failed"))};
  document.head.appendChild(sc)});
 return gisLoading}
function applyGoogleProfile(info){
 const fullName=(info.name||"").trim();
 const given=(info.given_name||fullName.split(/\s+/)[0]||"").trim();
 googleProfile={provider:"google",name:fullName||given,givenName:given,
  email:info.email||"",picture:info.picture||"",signedInAt:Date.now()};
 saveGoogleProfile();
 if(given){state.name=given;state.customName=false;save();greetKey=null}
 renderProfileHead();renderProfileMenu();renderClock();syncPanel();
 toast("Signed in as "+(googleProfile.name||googleProfile.email))}
async function fetchGoogleProfile(token){
 const resp=await fetch("https://www.googleapis.com/oauth2/v3/userinfo",
  {headers:{Authorization:"Bearer "+token}});
 if(!resp.ok)throw new Error("Google profile request failed ("+resp.status+")");
 return resp.json()}
function webSignInError(type){
 renderProfileMenu();
 const msgs={
  popup_failed_to_open:"The Google sign-in window could not open. Allow popups for this site, then try Continue with Google again.",
  popup_closed:"The Google sign-in window was closed before finishing. Nothing was saved — you can try again.",
  access_denied:"Google did not allow this account. The app is still in Testing mode, so only approved test accounts can sign in for now.",
  immediate_failed:"Google sign-in could not start. Check your connection, then try Continue with Google again."};
 profileNote(msgs[type]||"Sign-in didn't finish. Nothing was saved — you can try Continue with Google again.")}
async function signInWeb(){
 const btn=$("#googleSignInBtn");
 if(btn){btn.disabled=true;btn.lastChild.textContent="Signing in…"}
 try{await loadGIS()}catch(e){
  renderProfileMenu();
  profileNote("Google sign-in could not load. Check your internet connection, then try Continue with Google again.");
  return}
 try{
  const client=google.accounts.oauth2.initTokenClient({
   client_id:GOOGLE_WEB_CLIENT_ID,
   scope:"openid email profile",
   callback:async resp=>{
    if(!resp||resp.error||!resp.access_token){webSignInError(resp&&resp.error);return}
    webAccessToken=resp.access_token;
    try{applyGoogleProfile(await fetchGoogleProfile(resp.access_token))}
    catch(e){webAccessToken="";webSignInError("")}},
   error_callback:err=>webSignInError(err&&err.type)});
  client.requestAccessToken({prompt:"select_account"});
 }catch(e){webSignInError("")}}
let googleProfile=null;
const hasIdentity=()=>typeof chrome!=="undefined"&&chrome.identity&&typeof chrome.identity.getAuthToken==="function";
function manifestClientId(){try{const m=chrome.runtime&&chrome.runtime.getManifest&&chrome.runtime.getManifest();
 return (m&&m.oauth2&&m.oauth2.client_id)||""}catch(e){return""}}
function profileStorage(){return (typeof chrome!=="undefined"&&chrome.storage&&chrome.storage.local)||null}
function loadGoogleProfile(){return new Promise(res=>{const store=profileStorage();
 if(store){store.get("googleProfile",r=>{googleProfile=(r&&r.googleProfile)||null;res()})}
 else{try{googleProfile=JSON.parse(localStorage.getItem("my-homepage-google-profile")||"null")}catch(e){googleProfile=null}res()}})}
function saveGoogleProfile(){const store=profileStorage();
 if(store){if(googleProfile)store.set({googleProfile});else store.remove("googleProfile")}
 else{try{if(googleProfile)localStorage.setItem("my-homepage-google-profile",JSON.stringify(googleProfile));
  else localStorage.removeItem("my-homepage-google-profile")}catch(e){}}}
function renderProfileHead(){const pn=$("#profileName");if(!pn)return;
 const display=(state.customName&&state.name)||(googleProfile&&googleProfile.name)||state.name||"User";
 pn.textContent=display;
 $("#avatarInitial").textContent=(display.trim()[0]||"Y").toUpperCase();
 const img=$("#avatarPhoto"),pic=googleProfile&&googleProfile.picture;
 if(pic){if(img.getAttribute("src")!==pic)img.src=pic;img.hidden=false}
 else{img.hidden=true;img.removeAttribute("src")}}
const GOOGLE_G_SVG='<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.658-.389-3.917z"/><path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"/><path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.341-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"/><path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.658-.389-3.917z"/></svg>';
function pmAvatarHTML(){const pic=googleProfile&&googleProfile.picture;
 const name=(state.customName&&state.name)||(googleProfile&&googleProfile.name)||state.name||"User";
 return '<span class="pm-avatar">'+esc((name.trim()[0]||"Y").toUpperCase())+
  (pic?'<img src="'+esc(pic)+'" alt="" referrerpolicy="no-referrer" onerror="this.remove()">':"")+"</span>"}
function extensionSetupHTML(){
 /* v0.2.48 (Omar: Continue with Google not working in extension):
    manifest oauth2 client_id is still the placeholder, so
    chrome.identity.getAuthToken cannot work yet. launchWebAuthFlow
    with the existing WEB client also cannot work until the redirect
    URI https://<extension-id>.chromiumapp.org/ is added in Google
    Cloud, and the unpacked extension ID differs per computer, so it
    cannot be hardcoded. Show the real ID + redirect URI with copy
    buttons so Omar can create the Chrome-extension OAuth client.
    Web demo sign-in is unaffected. */
 if(!isExtensionPage())return"";
 const cid=manifestClientId();
 if(cid&&cid!==GOOGLE_PLACEHOLDER_ID)return"";
 const extId=(typeof chrome!=="undefined"&&chrome.runtime&&chrome.runtime.id)||"";
 const redirect=extId?("https://"+extId+".chromiumapp.org/"):"";
 return '<div class="pm-setup"><strong>Extension Google sign-in setup pending</strong>'
  +'<p>Sign-in works on the web demo, but inside the extension Google needs a Chrome-extension OAuth client first. In Google Cloud project <b>my-homepage-new-tab</b>: Clients \u2192 Create client \u2192 Chrome extension \u2192 paste this Extension ID, then put the new client ID in manifest.json (README steps).</p>'
  +(extId?'<label>Extension ID</label><div class="pm-copyrow"><code id="pmExtId">'+esc(extId)+'</code><button type="button" id="pmCopyId">Copy ID</button></div>'
   +'<label>Redirect URI (only for web-auth-flow setup)</label><div class="pm-copyrow"><code id="pmRedirect">'+esc(redirect)+'</code><button type="button" id="pmCopyRedirect">Copy</button></div>':"")
  +"</div>"}
function wireExtensionSetup(){
 const copy=async(text,btn)=>{try{await navigator.clipboard.writeText(text);btn.textContent="Copied \u2713";toast("Copied: "+text)}
  catch(e){toast("Copy failed — select the text and copy it manually")}};
 const a=$("#pmCopyId"),b=$("#pmCopyRedirect");
 if(a)a.onclick=()=>copy(($("#pmExtId")||{}).textContent||"",a);
 if(b)b.onclick=()=>copy(($("#pmRedirect")||{}).textContent||"",b)}
function renderProfileMenu(){const menu=$("#profileMenu");if(!menu)return;
 if(googleProfile){
  menu.innerHTML='<div class="pm-head">'+pmAvatarHTML()+'<div class="pm-who"><strong>'+esc(googleProfile.name||"")+
   "</strong><small>"+esc(googleProfile.email||"")+'</small></div></div>'+
   '<p class="pm-note" id="profileNote">Signed in with Google. Your name and photo filled in automatically and are saved on this computer only.</p>'+
   '<button type="button" class="pm-signout" id="googleSignOutBtn">Sign out</button>';
  $("#googleSignOutBtn").onclick=signOutGoogle;
 }else{
  menu.innerHTML='<div class="pm-head">'+pmAvatarHTML()+'<div class="pm-who"><strong>Welcome</strong>'+
   "<small>Sign in and your name &amp; photo fill in automatically</small></div></div>"+
   '<button type="button" class="google-btn" id="googleSignInBtn">'+GOOGLE_G_SVG+"Continue with Google</button>"+
   '<p class="pm-note" id="profileNote">Google handles the sign-in — this page never asks for or sees your password.</p>'+extensionSetupHTML()+
   '<div class="pm-providers" aria-hidden="true"><button type="button" disabled>Apple</button><button type="button" disabled>Microsoft</button><button type="button" disabled>GitHub</button></div>'+
   '<p class="pm-coming">Other sign-ins coming later</p>';
  $("#googleSignInBtn").onclick=signInGoogle;
  wireExtensionSetup();
 }}
function profileNote(msg){const n=$("#profileNote");if(n)n.textContent=msg}
function getAuthToken(interactive){return new Promise((resolve,reject)=>{
 try{const maybe=chrome.identity.getAuthToken({interactive},result=>{
   const err=chrome.runtime&&chrome.runtime.lastError;
   if(err){reject(new Error(err.message||"Sign-in was not completed"));return}
   resolve(typeof result==="string"?result:(result&&result.token)||"")});
  if(maybe&&typeof maybe.catch==="function")maybe.catch(reject);
 }catch(e){reject(e)}})}
function chromeProfileEmail(){return new Promise(res=>{
 if(!hasIdentity()||typeof chrome.identity.getProfileUserInfo!=="function"){res("");return}
 try{chrome.identity.getProfileUserInfo({accountStatus:"ANY"},info=>{
  res((info&&info.email)||"")})}catch(e){res("")}})}
async function signInGoogle(){
 if(!isExtensionPage()){await signInWeb();return}
 if(!hasIdentity()){
  profileNote("Google sign-in setup is pending for the extension (steps are in the README).");
  toast("Google sign-in setup is pending");return}
 const clientId=manifestClientId();
 if(!clientId||clientId===GOOGLE_PLACEHOLDER_ID){
  const email=await chromeProfileEmail();
  profileNote("Google sign-in is not set up inside the extension yet — copy the Extension ID below and create the Chrome-extension OAuth client (steps below + README). The web demo sign-in already works."+
   (email?" Your Chrome profile email is "+email+", but name and photo need that setup first.":""));
  toast("Extension Google sign-in setup pending — see Extension ID below");return}
 const btn=$("#googleSignInBtn");if(btn){btn.disabled=true;btn.lastChild.textContent="Signing in…"}
 try{
  const token=await getAuthToken(true);
  if(!token)throw new Error("No token returned");
  applyGoogleProfile(await fetchGoogleProfile(token));
 }catch(e){
  renderProfileMenu();
  profileNote("Sign-in didn't finish. Nothing was saved — you can try Continue with Google again.");
 }}
async function signOutGoogle(){
 try{if(!isExtensionPage()&&window.google&&google.accounts){
  if(google.accounts.id&&google.accounts.id.disableAutoSelect)
   try{google.accounts.id.disableAutoSelect()}catch(e){}
  if(webAccessToken&&google.accounts.oauth2&&google.accounts.oauth2.revoke)
   await new Promise(r=>{try{google.accounts.oauth2.revoke(webAccessToken,()=>r())}catch(e){r()}});
  webAccessToken=""}}catch(e){}
 try{if(hasIdentity()){
  try{const token=await getAuthToken(false);
   if(token&&chrome.identity.removeCachedAuthToken)
    await new Promise(r=>chrome.identity.removeCachedAuthToken({token},r));
  }catch(e){/* no cached token: nothing to remove */}
  if(chrome.identity.clearAllCachedAuthTokens)
   try{await new Promise(r=>chrome.identity.clearAllCachedAuthTokens(r))}catch(e){}
 }}catch(e){}
 googleProfile=null;saveGoogleProfile();
 state.name=defaults().name;state.customName=false;save();greetKey=null;
 renderProfileHead();renderProfileMenu();renderClock();syncPanel();
 toast("Signed out")}
const profileBtn=$("#profileBtn"),profileMenu=$("#profileMenu");
function closeProfileMenu(){if(profileMenu&&!profileMenu.hidden){profileMenu.hidden=true;
 profileBtn.setAttribute("aria-expanded","false")}}
if(profileBtn&&profileMenu){
 profileBtn.onclick=()=>{const open=profileMenu.hidden;
  if(open){renderProfileMenu();$("#googleApps").hidden=true}
  profileMenu.hidden=!open;profileBtn.setAttribute("aria-expanded",String(open))};
 document.addEventListener("click",e=>{
  /* sign-in/out re-render the menu mid-click, detaching the target:
     a detached target was inside the menu, so don't close for it */
  if(!e.target.isConnected)return;
  if(!profileMenu.hidden&&!e.target.closest("#profileMenu,#profileBtn"))closeProfileMenu()});
 const photo=$("#avatarPhoto");
 if(photo)photo.addEventListener("error",()=>{photo.hidden=true});
}

/* v0.2.29: Customize panel scroll hint fades out at the bottom */
(function(){
 const sc=document.querySelector("#panelScroll"),hint=document.querySelector("#panelFadeHint");
 if(!sc||!hint)return;
 const update=()=>{hint.classList.toggle("gone",sc.scrollTop+sc.clientHeight>=sc.scrollHeight-24)};
 sc.addEventListener("scroll",update,{passive:true});
 new ResizeObserver(update).observe(sc);
 update();
})();

/* v0.2.41 Onboarding (Omar): first-run only, step by step, so simple
   even kids understand. Big buttons, progress dots, Back / Skip on
   every step. Theme follows the user's PC automatically (Auto).
   Bookmarks permission puts the user's OWN shortcuts into the
   Work / Chat / AI / Shopping cards (unknown -> Work); skipping
   leaves just the named empty cards — no default shortcuts forced.
   Existing users are never forced (see load()); Customize has
   "Show guide again". Rating popup after 3 days of use, once,
   with Rate / Later / Never. */
const STORE_URL=""; /* fill in after Chrome Web Store publish */
let obStep=0,obReplay=false;
const OB_BGS=[["aurora-light","Aurora Light"],["sky","Sky"],["peach","Peach"],["mint","Mint"],["aurora-dark","Aurora Dark"],["night","Night"],["photo-nature","Nature"],["photo-hills","Hills"]];
function obRoot(){let r=$("#onboardingRoot");if(!r){r=document.createElement("div");r.id="onboardingRoot";document.body.appendChild(r)}return r}
function closeOnboarding(){obRoot().innerHTML="";document.body.classList.remove("modal-open")}
function finishOnboarding(){state.onboardingDone=true;save();closeOnboarding();renderAll();
 if(!obReplay)toast("All set — this page is yours now");obReplay=false}
function startOnboarding(replay){obReplay=!!replay;obStep=0;renderOnboarding()}
function obDots(total){return '<div class="ob-dots" aria-hidden="true">'+Array.from({length:total},(_,i)=>'<span class="'+(i===obStep?"on":"")+'"></span>').join("")+"</div>"}
function renderOnboarding(){
 const root=obRoot();document.body.classList.add("modal-open");
 const steps=[
  {icon:"house",title:"Welcome to your new homepage!",
   body:"This page is yours. Your favourite websites, your tasks, your style — all in one calm place. Setting it up takes less than a minute.",
   main:'<button type="button" class="ob-primary" data-ob="next">Let\'s start '+uiIcon("arrow-right",18)+"</button>"},
  {icon:"sparkles",title:"What is your name?",
   body:"We will say hello with your name every time you open a new tab. You can skip this — you can add it later in Customize.",
   main:'<input id="obName" class="ob-input" type="text" placeholder="Your name" autocomplete="off" value="'+esc(state.customName?state.name:"")+'"><button type="button" class="ob-primary" data-ob="name-next">Next '+uiIcon("arrow-right",18)+"</button>"},
  {icon:"palette",title:"Pick a background you love",
   body:"Tap one. The light or dark look follows your computer automatically — you can change everything later in Customize.",
   main:'<div class="ob-bg-grid">'+OB_BGS.map(([id,label])=>'<button type="button" class="ob-bg'+(state.bg===id?" active":"")+'" data-ob-bg="'+id+'" aria-pressed="'+String(state.bg===id)+'">'+(id.startsWith("photo-")?'<img src="backgrounds/'+id.slice(6)+'-thumb.webp" alt="">':'<span class="bg-swatch sw-'+id+'"></span>')+"<span>"+label+"</span></button>").join("")+'</div><button type="button" class="ob-primary" data-ob="next">Next '+uiIcon("arrow-right",18)+"</button>"},
  {icon:"bookmark",title:"Bring your own websites",
   body:"Allow it and your Chrome shortcuts (most-visited sites) and bookmarks will sit in Work, Chat, AI and Shopping cards, ready in one click. Nothing leaves this computer. Skip and the cards stay empty for you to fill.",
   main:(bmIsExtension()
     ?'<button type="button" class="ob-primary" data-ob="bookmarks">Allow my shortcuts</button>'
     :'<p class="ob-note">In the Chrome extension this step imports your real Chrome bookmarks. On this web demo, add bookmarks from the Bookmarks button — each one lands in its card automatically.</p>')
     +'<button type="button" class="ob-ghost" data-ob="next">Skip for now</button>'},
  {icon:"history",title:"See sites you opened recently",
   body:"Recent shows your latest websites under the search bar, so you can jump back in one click. It stays on this computer only.",
   main:(bmIsExtension()
     ?'<button type="button" class="ob-primary" data-ob="recent">Show my recent sites</button>'
     :'<p class="ob-note">On this web demo, sites you open from here will appear in Recent automatically.</p>')
     +'<button type="button" class="ob-ghost" data-ob="next">Skip for now</button>'},
  {icon:"layout-grid",title:"Three easy tricks",
   body:"",
   main:'<ul class="ob-guide">'
     +"<li>"+uiIcon("sliders-horizontal",20)+"<span><strong>Customize</strong> — top right. Change colours, background and widgets.</span></li>"
     +"<li>"+uiIcon("grip-vertical",20)+"<span><strong>Drag</strong> — hold a shortcut or a card and move it where you like.</span></li>"
     +"<li>"+uiIcon("history",20)+"<span><strong>Recent</strong> — under search. Your latest sites, one click away.</span></li></ul>"
     +'<button type="button" class="ob-primary" data-ob="next">Got it '+uiIcon("arrow-right",18)+"</button>"},
  {icon:"circle-check",title:"You are ready!",
   body:"Open a new tab any time and your homepage is here. Make it yours — add sites, move cards, change the background whenever you like.",
   main:'<button type="button" class="ob-primary" data-ob="done">Start using it</button>'}
 ];
 const st=steps[obStep];
 root.innerHTML='<div class="modal-backdrop ob-backdrop"><div class="modal glass ob-card" role="dialog" aria-modal="true" aria-label="Welcome guide">'
  +'<div class="ob-icon">'+uiIcon(st.icon,30)+"</div>"
  +"<h2>"+esc(st.title)+"</h2>"
  +(st.body?'<p class="ob-body">'+esc(st.body)+"</p>":"")
  +'<div class="ob-main">'+st.main+"</div>"
  +obDots(steps.length)
  +'<div class="ob-nav">'
  +(obStep>0?'<button type="button" class="ob-link" data-ob="back">Back</button>':"<span></span>")
  +(obStep<steps.length-1?'<button type="button" class="ob-link" data-ob="skip-all">Skip guide</button>':"<span></span>")
  +"</div></div></div>";
 const go=n=>{obStep=Math.max(0,Math.min(steps.length-1,n));renderOnboarding()};
 root.querySelectorAll("[data-ob]").forEach(b=>b.onclick=async()=>{
  const act=b.dataset.ob;
  if(act==="next")go(obStep+1);
  else if(act==="back")go(obStep-1);
  else if(act==="skip-all"||act==="done")finishOnboarding();
  else if(act==="name-next"){const v=($("#obName")||{}).value||"";
   if(v.trim()){state.name=v.trim();state.customName=true}else{state.name="User";state.customName=false}
   save();renderClock();renderProfileHead();go(obStep+1)}
  else if(act==="bookmarks"){b.disabled=true;b.textContent="Asking Chrome…";
   await loadChromeBookmarks(true);
   if(bmPermission==="granted"){if(bmImportList().length)importBookmarksToCards(bmImportList());
    else toast("No Chrome shortcuts or bookmarks found yet — cards are ready for you")}
   else toast("No problem — cards stay empty, add sites any time");
   go(obStep+1)}
  else if(act==="recent"){b.disabled=true;b.textContent="Asking Chrome…";
   await loadHistoryRecents(true);
   toast(historyPermission==="granted"?"Recent sites are on":"No problem — tap Show recent any time");
   go(obStep+1)}
 });
 root.querySelectorAll("[data-ob-bg]").forEach(b=>b.onclick=()=>{
  state.bg=b.dataset.obBg;state.theme="auto"; /* look follows the PC */
  save();applyLook();renderOnboarding()});
 const nameInput=$("#obName");if(nameInput)setTimeout(()=>nameInput.focus(),40);
 const primary=root.querySelector(".ob-primary");if(primary&&!nameInput)setTimeout(()=>primary.focus(),40);
}
function maybeOnboardingOrRating(){
 if(!state.onboardingDone){startOnboarding(false);return}
 maybeRatingPopup();
}
/* Rating: after 3 days of use, once. Later asks again in 3 days;
   Never (or Rate) stops it for good. */
function maybeRatingPopup(){
 const r=state.rating||{status:"pending"};
 if(r.status==="never"||r.status==="rated")return;
 const now=Date.now(),day=24*60*60*1000;
 const due=(state.firstUsedAt||now)+3*day;
 if(now<due)return;
 if(r.lastPromptAt&&now<r.lastPromptAt+3*day)return;
 const root=obRoot();document.body.classList.add("modal-open");
 root.innerHTML='<div class="modal-backdrop ob-backdrop"><div class="modal glass ob-card" role="dialog" aria-modal="true" aria-label="Rate Daynest">'
  +'<div class="ob-icon ob-stars">'+uiIcon("star",30)+"</div>"
  +"<h2>Enjoying your homepage?</h2>"
  +'<p class="ob-body">You have used it for a few days. A quick rating helps other people find it — thank you!</p>'
  +'<div class="ob-main"><button type="button" class="ob-primary" data-rate="rate">Rate it '+uiIcon("star",17)+'</button>'
  +'<button type="button" class="ob-ghost" data-rate="later">Later</button>'
  +'<button type="button" class="ob-link" data-rate="never">Never ask again</button></div></div></div>';
 root.querySelectorAll("[data-rate]").forEach(b=>b.onclick=()=>{
  const act=b.dataset.rate;
  if(act==="rate"){
   if(STORE_URL){state.rating={status:"rated",lastPromptAt:now};save();closeOnboarding();
    window.open(STORE_URL,"_blank")}
   else{state.rating={status:"pending",lastPromptAt:now};save();closeOnboarding();
    toast("Rating opens after we publish on the Chrome Web Store — thank you!")}
  }else if(act==="later"){state.rating={status:"later",lastPromptAt:now};save();closeOnboarding()}
  else{state.rating={status:"never",lastPromptAt:now};save();closeOnboarding()}
 });
}
const guideBtnEl=$("#guideBtn");
if(guideBtnEl)guideBtnEl.onclick=()=>{togglePanel(true);startOnboarding(true)};
