"use strict";
const $=s=>document.querySelector(s);
const uid=()=>Math.random().toString(36).slice(2,9);
const COLORS=["#25a35a","#7b4dff","#e05252","#2f7de1","#f08c1e","#0aa3a3","#d94f9e","#5a6b8c","#8a5a2b","#3d9970"];
const colorFor=name=>COLORS[[...name].reduce((a,c)=>a+c.charCodeAt(0),0)%COLORS.length];
const S=(name,url)=>({id:uid(),name,url});
const PRESETS={
 seller:{message:"Here's your day, ready to sell. Let's make it count.",groups:[
  {id:uid(),name:"Chat",icon:"💬",items:[S("WhatsApp","https://web.whatsapp.com"),S("Messenger","https://www.messenger.com"),S("Gmail","https://mail.google.com"),S("Telegram","https://web.telegram.org"),S("Instagram","https://www.instagram.com"),S("Facebook","https://www.facebook.com"),S("Slack","https://slack.com")]},
  {id:uid(),name:"Sell",icon:"🛍️",items:[S("eBay","https://www.ebay.com"),S("Etsy","https://www.etsy.com"),S("Amazon Seller","https://sellercentral.amazon.com"),S("Shopify","https://www.shopify.com"),S("Printify","https://printify.com"),S("Facebook Page","https://www.facebook.com")]},
  {id:uid(),name:"Money",icon:"💲",items:[S("PayPal","https://www.paypal.com"),S("Wise","https://wise.com"),S("Stripe","https://dashboard.stripe.com"),S("Revolut","https://www.revolut.com"),S("Notion","https://www.notion.so"),S("Sheets","https://sheets.google.com")]},
  {id:uid(),name:"Ship",icon:"🚚",items:[S("DHL","https://www.dhl.com"),S("UPS","https://www.ups.com"),S("FedEx","https://www.fedex.com"),S("USPS","https://www.usps.com"),S("ShipStation","https://www.shipstation.com")]}]},
 normal:{message:"Everything you need, in one calm place.",groups:[
  {id:uid(),name:"Favorites",icon:"⭐",items:[S("YouTube","https://www.youtube.com"),S("Gmail","https://mail.google.com"),S("Facebook","https://www.facebook.com"),S("WhatsApp","https://web.whatsapp.com")]},
  {id:uid(),name:"Work",icon:"💼",items:[S("Drive","https://drive.google.com"),S("Docs","https://docs.google.com"),S("Calendar","https://calendar.google.com"),S("GitHub","https://github.com")]},
  {id:uid(),name:"Fun",icon:"🎬",items:[S("Netflix","https://www.netflix.com"),S("Spotify","https://open.spotify.com"),S("Reddit","https://www.reddit.com")]}]},
 student:{message:"Small steps every day. You've got this.",groups:[
  {id:uid(),name:"Class",icon:"🎓",items:[S("Classroom","https://classroom.google.com"),S("Drive","https://drive.google.com"),S("Docs","https://docs.google.com"),S("Calendar","https://calendar.google.com")]},
  {id:uid(),name:"Study",icon:"📚",items:[S("YouTube","https://www.youtube.com"),S("ChatGPT","https://chatgpt.com"),S("Wikipedia","https://www.wikipedia.org"),S("Translate","https://translate.google.com")]},
  {id:uid(),name:"Life",icon:"🌿",items:[S("Gmail","https://mail.google.com"),S("WhatsApp","https://web.whatsapp.com"),S("Maps","https://maps.google.com")]}]},
 minimal:{message:"Breathe in. One thing at a time.",groups:[
  {id:uid(),name:"Essentials",icon:"✦",items:[S("Gmail","https://mail.google.com"),S("YouTube","https://www.youtube.com"),S("Drive","https://drive.google.com"),S("Calendar","https://calendar.google.com")]}]}
};
const GOOGLE_APPS=[["Gmail","https://mail.google.com","#e05252"],["Drive","https://drive.google.com","#f2b705"],["Docs","https://docs.google.com","#2f7de1"],["Sheets","https://sheets.google.com","#25a35a"],["Calendar","https://calendar.google.com","#7b4dff"],["YouTube","https://www.youtube.com","#e02323"],["Maps","https://maps.google.com","#0aa3a3"],["Photos","https://photos.google.com","#f08c1e"],["Translate","https://translate.google.com","#3d9970"],["Meet","https://meet.google.com","#0a8a6a"],["News","https://news.google.com","#5a6b8c"],["Gemini","https://gemini.google.com","#7b4dff"]];
function defaults(){return{name:"Omar",message:PRESETS.seller.message,city:"Dhaka",coords:null,weather:null,preset:"seller",theme:"light",bg:"aurora-light",customBg:"",blur:14,show:{today:true,templates:true,weather:true,focus:true,groups:true},groups:JSON.parse(JSON.stringify(PRESETS.seller.groups)),today:[{id:uid(),text:"Reply to WhatsApp buyers",done:true},{id:uid(),text:"Update listing photos",done:true},{id:uid(),text:"Print shipping labels (3)",done:false},{id:uid(),text:"Check payout",done:false},{id:uid(),text:"Follow up on tracking",done:false}],templates:[{id:uid(),title:"Shipping update",body:"Your order is on its way. Thank you for shopping with us!"},{id:uid(),title:"New buyer message",body:"Hi! Thanks for your order. How can I help you?"},{id:uid(),title:"Return / Refund reply",body:"We can help with that. Please share your order number."}]}}
let state=defaults();
const hasChromeStorage=typeof chrome!=="undefined"&&chrome.storage&&chrome.storage.local;
function save(){if(hasChromeStorage)chrome.storage.local.set({state});else try{localStorage.setItem("my-homepage-state",JSON.stringify(state))}catch(e){}}
function load(){return new Promise(res=>{if(hasChromeStorage)chrome.storage.local.get("state",r=>{if(r&&r.state)state=Object.assign(defaults(),r.state);res()});else{try{const s=localStorage.getItem("my-homepage-state");if(s)state=Object.assign(defaults(),JSON.parse(s))}catch(e){}res()}})}
let toastTimer;function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2200)}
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

function renderClock(){const now=new Date(),h=now.getHours();const greet=h<12?"Good morning":h<17?"Good afternoon":h<21?"Good evening":"Good night";
 $("#greeting").innerHTML=esc(greet)+(state.name?", <span class=\"name-accent\">"+esc(state.name)+"</span>":""); const pn=$("#profileName"); if(pn){pn.textContent=state.name||"You"; $("#avatarInitial").textContent=(state.name||"Y")[0].toUpperCase();}
 $("#dailyMessage").textContent=state.message||"";
 $("#dateLine").textContent=now.toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"});
 $("#todayDate").textContent=now.toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric"});
 let hh=h%12||12;$("#clockTime").textContent=String(hh).padStart(2,"0")+":"+String(now.getMinutes()).padStart(2,"0");
 $("#clockAmpm").textContent=h<12?"AM":"PM";
 renderWeather();
 $("#footerMode").textContent=(state.theme==="dark"?"Dark":"Light")+" mode";
}
function applyLook(){document.body.classList.toggle("dark",state.theme==="dark");document.body.dataset.bg=state.bg;
 document.documentElement.style.setProperty("--blur",state.blur+"px");
 $("#bg").style.backgroundImage=state.bg==="custom"&&state.customBg?`url(${state.customBg})`:"";
 $("#weather").hidden=!state.show.weather;$("#todayCard").hidden=!state.show.today;$("#templatesCard").hidden=!state.show.templates;
 $("#focusPill").hidden=!state.show.focus;$("#groups").hidden=!state.show.groups;$("#addGroupBtn").hidden=!state.show.groups;
 renderClock()}
function renderChips(){const first=state.groups.flatMap(g=>g.items).slice(0,5);
 $("#quickChips").innerHTML='<span class="chip chip-all">All</span>'+first.map(i=>`<a class="chip" href="${esc(i.url)}"><span class="chip-icon">${tileIconHTML(i.name,i.url)}</span>${esc(i.name)}</a>`).join("")}


const GROUP_ICONS={chat:["#12b76a",'<path d="M4 5h16v11H9l-5 4z" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>'],sell:["#8b5cf6",'<path d="M5 8h14l-1.2 12H6.2zM9 8V6a3 3 0 0 1 6 0v2" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>'],money:["#0aa36c",'<circle cx="12" cy="12" r="8.4" fill="none" stroke="#fff" stroke-width="2"/><path d="M12 6.5v11M14.8 8.6c-.7-.8-1.7-1.2-2.8-1.2-1.6 0-2.8.9-2.8 2.1 0 3 5.7 1.6 5.7 4.3 0 1.3-1.3 2.2-2.9 2.2-1.2 0-2.3-.5-3-1.4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>'],ship:["#2f7de1",'<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><circle cx="7" cy="18" r="1.8" fill="#fff"/><circle cx="17" cy="18" r="1.8" fill="#fff"/>']};
function groupIconHTML(g){const k=String(g.name||"").trim().toLowerCase();const gi=GROUP_ICONS[k];
 if(gi)return `<span class="group-icon" style="background:${gi[0]}"><svg viewBox="0 0 24 24" aria-hidden="true">${gi[1]}</svg></span>`;
 return `<span class="group-icon" style="background:var(--card-solid)">${esc(g.icon||"▦")}</span>`}
let dragData=null;
function renderGroups(){const wrap=$("#groups");wrap.innerHTML="";
 state.groups.forEach((g,gi)=>{
  const card=document.createElement("section");card.className="group glass";card.dataset.gid=g.id;
  card.innerHTML=`<div class="group-head" draggable="true" title="Drag to move group">${groupIconHTML(g)}<h3>${esc(g.name)}</h3><span class="count">${g.items.length}</span><button class="mini-btn" data-act="edit-group" aria-label="Rename group">✎</button><button class="mini-btn" data-act="del-group" aria-label="Delete group">🗑</button></div><div class="tiles"></div>`;
  const tiles=card.querySelector(".tiles");
  g.items.forEach(item=>{
   const a=document.createElement("a");a.className="tile";a.href=item.url;a.draggable=true;a.dataset.id=item.id;
   a.innerHTML=`${tileIconHTML(item.name,item.url)}<span class="tile-label">${esc(item.name)}</span><span class="tile-actions"><button data-act="edit" aria-label="Edit shortcut">✎</button><button data-act="del" aria-label="Delete shortcut">✕</button></span>`;
   a.addEventListener("click",e=>{if(e.target.closest("button"))e.preventDefault()});
   a.querySelector('[data-act="edit"]').onclick=()=>{const name=prompt("Shortcut name (leave empty to auto-fill from website)",item.name);if(name===null)return;const url=prompt("Website URL",item.url);if(url===null)return;item.url=normUrl(url)||item.url;item.name=name.trim()||nameFromUrl(item.url);save();renderAll()};
   a.querySelector('[data-act="del"]').onclick=()=>{if(confirm("Delete shortcut "+item.name+"?")){g.items=g.items.filter(x=>x.id!==item.id);save();renderAll()}};
   a.addEventListener("dragstart",e=>{dragData={type:"item",gid:g.id,id:item.id};e.dataTransfer.effectAllowed="move"});
   a.addEventListener("dragover",e=>{if(dragData&&dragData.type==="item"){e.preventDefault();card.classList.add("drag-over")}});
   a.addEventListener("dragleave",()=>card.classList.remove("drag-over"));
   a.addEventListener("drop",e=>{e.preventDefault();card.classList.remove("drag-over");dropItem(g,item.id)});
   tiles.appendChild(a)});
  const add=document.createElement("button");add.className="tile add-tile";add.innerHTML=`<span class="letter">+</span><span class="tile-label">Add</span>`;
  add.onclick=()=>{const url=prompt("Website URL (e.g. youtube.com) — its icon will be added automatically");if(!url||!url.trim())return;
   const finalUrl=normUrl(url);
   const name=prompt("Shortcut name (leave empty to auto-fill: "+nameFromUrl(finalUrl)+")","");
   if(name===null)return;
   const finalName=name.trim()||nameFromUrl(finalUrl);
   g.items.push(S(finalName,finalUrl));save();renderAll();toast("Added "+finalName+" with its icon")};
  tiles.appendChild(add);
  tiles.addEventListener("dragover",e=>{if(dragData&&dragData.type==="item")e.preventDefault()});
  tiles.addEventListener("drop",e=>{if(e.target===tiles){e.preventDefault();dropItem(g,null)}});
  const head=card.querySelector(".group-head");
  head.addEventListener("dragstart",e=>{dragData={type:"group",gid:g.id};e.dataTransfer.effectAllowed="move"});
  card.addEventListener("dragover",e=>{if(dragData&&dragData.type==="group"&&dragData.gid!==g.id){e.preventDefault();card.classList.add("drag-over")}});
  card.addEventListener("dragleave",()=>card.classList.remove("drag-over"));
  card.addEventListener("drop",e=>{if(dragData&&dragData.type==="group"){e.preventDefault();card.classList.remove("drag-over");
    const from=state.groups.findIndex(x=>x.id===dragData.gid),to=gi;const[moved]=state.groups.splice(from,1);state.groups.splice(to,0,moved);dragData=null;save();renderAll()}});
  card.querySelector('[data-act="edit-group"]').onclick=()=>{const name=prompt("Group name",g.name);if(name){g.name=name.trim();save();renderAll()}};
  card.querySelector('[data-act="del-group"]').onclick=()=>{if(confirm("Delete group "+g.name+" and its shortcuts?")){state.groups=state.groups.filter(x=>x.id!==g.id);save();renderAll()}};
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
 state.today.forEach(t=>{const li=document.createElement("li");if(t.done)li.className="done";
  li.innerHTML=`<input type="checkbox" ${t.done?"checked":""} aria-label="Mark done"><span>${esc(t.text)}</span><button class="mini-btn" aria-label="Delete task">✕</button>`;
  li.querySelector("input").onchange=e=>{t.done=e.target.checked;save();renderToday()};
  li.querySelector("button").onclick=()=>{state.today=state.today.filter(x=>x.id!==t.id);save();renderToday()};
  list.appendChild(li)});
 const done=state.today.filter(t=>t.done).length,total=state.today.length,pct=total?Math.round(done/total*100):0;
 $("#todayBar").style.width=pct+"%";$("#todayCount").textContent=done+" of "+total+" done";$("#todayPct").textContent=pct+"%"}
function renderTemplates(){const list=$("#templateList");list.innerHTML="";
 state.templates.forEach(t=>{const li=document.createElement("li");
  li.innerHTML=`<div class="t-text"><strong>${esc(t.title)}</strong><small>${esc(t.body)}</small></div><button class="copy-btn">Copy</button><button class="mini-btn" aria-label="Edit template">✎</button><button class="mini-btn" aria-label="Delete template">✕</button>`;
  const[copy,edit,del]=li.querySelectorAll("button");
  copy.onclick=async()=>{try{await navigator.clipboard.writeText(t.body);toast("Copied: "+t.title)}catch(e){prompt("Copy this text:",t.body)}};
  edit.onclick=()=>{const title=prompt("Template title",t.title);if(title===null)return;const body=prompt("Template text",t.body);if(body===null)return;t.title=title;t.body=body;save();renderTemplates()};
  del.onclick=()=>{if(confirm("Delete template "+t.title+"?")){state.templates=state.templates.filter(x=>x.id!==t.id);save();renderTemplates()}};
  list.appendChild(li)})}
function renderApps(){$("#googleApps").innerHTML=GOOGLE_APPS.map(([n,u,c])=>`<a href="${u}" role="menuitem">${tileIconHTML(n,u).replace('class="letter','class="letter app-letter')}${n}</a>`).join("")}
function syncPanel(){$("#setName").value=state.name;$("#setMessage").value=state.message;$("#setCity").value=state.city;
 $("#setPreset").value=state.preset;$("#setTheme").value=state.theme;$("#setBg").value=state.bg;$("#setBlur").value=state.blur;
 $("#showToday").checked=state.show.today;$("#showTemplates").checked=state.show.templates;$("#showWeather").checked=state.show.weather;
 $("#showFocus").checked=state.show.focus;$("#showGroups").checked=state.show.groups}
function renderAll(){applyLook();renderGroups();renderToday();renderTemplates();syncPanel()}

/* Search + launcher */
const searchInput=$("#searchInput"),launcher=$("#launcherResults");
function doSearch(q){q=q.trim();if(!q)return;
 if(/^[^\s]+\.[^\s]{2,}(\/\S*)?$/.test(q)&&!q.includes(" ")){location.href=normUrl(q);return}
 if(typeof chrome!=="undefined"&&chrome.search&&chrome.search.query){chrome.search.query({text:q,disposition:"CURRENT_TAB"});return}
 location.href="https://www.google.com/search?q="+encodeURIComponent(q)}
$("#searchForm").addEventListener("submit",e=>{e.preventDefault();
 const active=launcher.querySelector("a.active");if(active&&!launcher.hidden){location.href=active.href;return}
 doSearch(searchInput.value)});
searchInput.addEventListener("input",()=>{const q=searchInput.value.trim().toLowerCase();
 if(!q){launcher.hidden=true;return}
 const hits=state.groups.flatMap(g=>g.items.map(i=>({...i,group:g.name}))).filter(i=>i.name.toLowerCase().includes(q)).slice(0,8);
 if(!hits.length){launcher.hidden=true;return}
 launcher.innerHTML=hits.map((i,idx)=>`<a href="${esc(i.url)}" class="${idx===0?"active":""}"><span>${esc(i.name)}</span><small>${esc(i.group)}</small></a>`).join("");
 launcher.hidden=false});
document.addEventListener("keydown",e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();searchInput.focus();searchInput.select()}
 if(e.key==="Escape"){launcher.hidden=true;$("#googleApps").hidden=true;$("#customizePanel").hidden=true}});
searchInput.addEventListener("blur",()=>setTimeout(()=>launcher.hidden=true,180));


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
function togglePanel(force){panel.hidden=force!==undefined?force:!panel.hidden;$("#customizeBtn").setAttribute("aria-expanded",String(!panel.hidden))}
$("#customizeBtn").onclick=()=>togglePanel();
$("#customizeClose").onclick=()=>togglePanel(true);
document.querySelector('[data-open="customize"]').onclick=()=>togglePanel(false);
$("#footerTheme").onclick=()=>{state.theme=state.theme==="dark"?"light":"dark";if(state.theme==="dark"&&state.bg==="aurora-light")state.bg="aurora-dark";save();renderAll()};
function resetAll(){if(confirm("Reset everything to defaults? Your shortcuts, tasks and templates will be replaced.")){state=defaults();save();renderAll();toast("Reset done")}}
$("#resetBtn").onclick=resetAll;const fr=$("#footerReset"); if(fr) fr.onclick=resetAll;
$("#addGroupBtn").onclick=()=>{const name=prompt("New group name");if(!name)return;state.groups.push({id:uid(),name:name.trim(),icon:"▦",items:[]});save();renderAll()};

/* Customize bindings */
$("#setName").oninput=e=>{state.name=e.target.value;save();renderClock()};
$("#setMessage").oninput=e=>{state.message=e.target.value;save();renderClock()};
let cityTimer;$("#setCity").oninput=e=>{state.city=e.target.value;state.coords=null;save();renderWeather();clearTimeout(cityTimer);cityTimer=setTimeout(()=>fetchWeather(true),900)};
$("#setTheme").onchange=e=>{state.theme=e.target.value;save();applyLook()};
$("#setBg").onchange=e=>{state.bg=e.target.value;save();applyLook()};
$("#setBlur").oninput=e=>{state.blur=+e.target.value;save();applyLook()};
$("#setBgFile").onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();
 r.onload=()=>{state.customBg=r.result;state.bg="custom";save();renderAll();toast("Background saved on this computer")};r.readAsDataURL(f)};
[["showToday","today"],["showTemplates","templates"],["showWeather","weather"],["showFocus","focus"],["showGroups","groups"]]
 .forEach(([id,key])=>{$("#"+id).onchange=e=>{state.show[key]=e.target.checked;save();applyLook()}});
$("#setPreset").onchange=e=>{const p=e.target.value;if(!confirm("Switch preset? Shortcut groups will be replaced. Tasks and templates stay.")){e.target.value=state.preset;return}
 state.preset=p;state.groups=JSON.parse(JSON.stringify(PRESETS[p].groups));state.message=PRESETS[p].message;
 if(p==="minimal"){state.show.today=false;state.show.templates=false}else{state.show.today=true;state.show.templates=true}
 save();renderAll();toast("Preset applied")};
$("#exportBtn").onclick=()=>{const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="my-homepage-settings.json";a.click();URL.revokeObjectURL(a.href)};
$("#importFile").onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();
 r.onload=()=>{try{state=Object.assign(defaults(),JSON.parse(r.result));save();renderAll();toast("Settings imported")}catch(err){alert("This file is not a valid settings file.")}};r.readAsText(f)};

/* Today + templates forms */
$("#todayForm").onsubmit=e=>{e.preventDefault();const v=$("#todayInput").value.trim();if(!v)return;
 state.today.push({id:uid(),text:v,done:false});$("#todayInput").value="";save();renderToday()};
$("#templateForm").onsubmit=e=>{e.preventDefault();const title=$("#templateTitle").value.trim(),body=$("#templateBody").value.trim();
 if(!title||!body)return;state.templates.push({id:uid(),title,body});$("#templateTitle").value="";$("#templateBody").value="";save();renderTemplates()};

/* Focus timer */
let focusLeft=25*60,focusTimer=null;
function drawFocus(){$("#focusTime").textContent=String(Math.floor(focusLeft/60)).padStart(2,"0")+":"+String(focusLeft%60).padStart(2,"0");
 $("#focusToggle").textContent=focusTimer?"⏸":"▶"}
$("#focusToggle").onclick=()=>{if(focusTimer){clearInterval(focusTimer);focusTimer=null}
 else{focusTimer=setInterval(()=>{focusLeft--;if(focusLeft<=0){focusLeft=0;clearInterval(focusTimer);focusTimer=null;toast("Focus session complete 🎉")}drawFocus()},1000)}drawFocus()};
$("#focusReset").onclick=()=>{clearInterval(focusTimer);focusTimer=null;focusLeft=25*60;drawFocus()};


/* Real weather via Open-Meteo (free, no API key, CORS-open: no host permission needed) */
const WMO={0:["Clear","☀️"],1:["Mostly clear","🌤️"],2:["Partly cloudy","⛅"],3:["Overcast","☁️"],45:["Fog","🌫️"],48:["Fog","🌫️"],51:["Light drizzle","🌦️"],53:["Drizzle","🌦️"],55:["Drizzle","🌦️"],56:["Freezing drizzle","🌧️"],57:["Freezing drizzle","🌧️"],61:["Light rain","🌦️"],63:["Rain","🌧️"],65:["Heavy rain","🌧️"],66:["Freezing rain","🌧️"],67:["Freezing rain","🌧️"],71:["Light snow","🌨️"],73:["Snow","❄️"],75:["Heavy snow","❄️"],77:["Snow grains","🌨️"],80:["Light showers","🌦️"],81:["Showers","🌧️"],82:["Heavy showers","⛈️"],85:["Snow showers","🌨️"],86:["Snow showers","🌨️"],95:["Thunderstorm","⛈️"],96:["Thunderstorm","⛈️"],99:["Thunderstorm","⛈️"]};
function renderWeather(){const w=state.weather,city=state.city||"Your city";
 const now=new Date();
 let sub=now.toLocaleDateString(undefined,{weekday:"long"})+(state.city?" · "+state.city:"");
 if(w&&w.sunrise&&w.sunset)sub="Sunrise "+w.sunrise+" · Sunset "+w.sunset;
 $("#clockSub").textContent=sub;
 if(w&&typeof w.temp==="number"&&w.city===city){
  $("#weatherTemp").textContent=Math.round(w.temp)+"°";
  $("#weatherIcon").textContent=(WMO[w.code]||["","⛅"])[1];
  $("#weatherCity").textContent=city+", "+(WMO[w.code]||[""])[0];
 }else{
  $("#weatherTemp").textContent="--°";$("#weatherIcon").textContent="⛅";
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

load().then(()=>{renderApps();renderAll();drawFocus();fetchWeather(false);setInterval(renderClock,20000);setInterval(()=>fetchWeather(false),30*60*1000)});

const gb=document.querySelector("#gearBtn"); if(gb) gb.addEventListener("click",()=>document.querySelector("#customizeBtn").click());
