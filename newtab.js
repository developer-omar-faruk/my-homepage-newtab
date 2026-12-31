"use strict";
const $=s=>document.querySelector(s);
const uid=()=>Math.random().toString(36).slice(2,9);
const COLORS=["#25a35a","#7b4dff","#e05252","#2f7de1","#f08c1e","#0aa3a3","#d94f9e","#5a6b8c","#8a5a2b","#3d9970"];
const colorFor=name=>COLORS[[...name].reduce((a,c)=>a+c.charCodeAt(0),0)%COLORS.length];
const S=(name,url)=>({id:uid(),name,url});
const PRESETS={
 seller:{message:"Here's your day, ready to sell. Let's make it count.",groups:[
  {id:uid(),name:"Chat",icon:"💬",items:[S("WhatsApp","https://web.whatsapp.com"),S("Messenger","https://www.messenger.com"),S("Gmail","https://mail.google.com"),S("Telegram","https://web.telegram.org"),S("Instagram","https://www.instagram.com"),S("Facebook","https://www.facebook.com")]},
  {id:uid(),name:"Sell",icon:"🛍️",items:[S("eBay","https://www.ebay.com"),S("Etsy","https://www.etsy.com"),S("Amazon Seller","https://sellercentral.amazon.com"),S("Shopify","https://www.shopify.com"),S("Facebook Page","https://www.facebook.com")]},
  {id:uid(),name:"Money",icon:"💲",items:[S("PayPal","https://www.paypal.com"),S("Wise","https://wise.com"),S("Stripe","https://dashboard.stripe.com"),S("Sheets","https://sheets.google.com")]},
  {id:uid(),name:"Ship",icon:"🚚",items:[S("DHL","https://www.dhl.com"),S("UPS","https://www.ups.com"),S("FedEx","https://www.fedex.com"),S("USPS","https://www.usps.com")]}]},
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
function defaults(){return{name:"Omar",message:PRESETS.seller.message,city:"",preset:"seller",theme:"light",bg:"aurora-light",customBg:"",blur:14,show:{today:true,templates:true,weather:true,focus:true,groups:true},groups:JSON.parse(JSON.stringify(PRESETS.seller.groups)),today:[{id:uid(),text:"Reply to WhatsApp buyers",done:true},{id:uid(),text:"Update listing photos",done:true},{id:uid(),text:"Print shipping labels (3)",done:false},{id:uid(),text:"Check payout",done:false},{id:uid(),text:"Follow up on tracking",done:false}],templates:[{id:uid(),title:"Shipping update",body:"Your order is on its way. Thank you for shopping with us!"},{id:uid(),title:"New buyer message",body:"Hi! Thanks for your order. How can I help you?"},{id:uid(),title:"Return / Refund reply",body:"We can help with that. Please share your order number."}]}}
let state=defaults();
const hasChromeStorage=typeof chrome!=="undefined"&&chrome.storage&&chrome.storage.local;
function save(){if(hasChromeStorage)chrome.storage.local.set({state});else try{localStorage.setItem("my-homepage-state",JSON.stringify(state))}catch(e){}}
function load(){return new Promise(res=>{if(hasChromeStorage)chrome.storage.local.get("state",r=>{if(r&&r.state)state=Object.assign(defaults(),r.state);res()});else{try{const s=localStorage.getItem("my-homepage-state");if(s)state=Object.assign(defaults(),JSON.parse(s))}catch(e){}res()}})}
let toastTimer;function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2200)}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function normUrl(u){u=u.trim();if(!u)return"";if(!/^https?:\/\//i.test(u))u="https://"+u;return u}

function renderClock(){const now=new Date(),h=now.getHours();const greet=h<12?"Good morning":h<17?"Good afternoon":h<21?"Good evening":"Good night";
 $("#greeting").innerHTML=esc(greet)+(state.name?", <span class=\"name-accent\">"+esc(state.name)+"</span>":""); const pn=$("#profileName"); if(pn){pn.textContent=state.name||"You"; $("#avatarInitial").textContent=(state.name||"Y")[0].toUpperCase();}
 $("#dailyMessage").textContent=state.message||"";
 $("#dateLine").textContent=now.toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"});
 $("#todayDate").textContent=now.toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric"});
 let hh=h%12||12;$("#clockTime").textContent=String(hh).padStart(2,"0")+":"+String(now.getMinutes()).padStart(2,"0");
 $("#clockAmpm").textContent=h<12?"AM":"PM";
 $("#clockSub").textContent=now.toLocaleDateString(undefined,{weekday:"long"})+(state.city?" · "+state.city:"");
 $("#weatherCity").textContent=state.city?state.city+", Clear":"Set city in Customize";
 $("#footerMode").textContent=(state.theme==="dark"?"Dark":"Light")+" mode";
}
function applyLook(){document.body.classList.toggle("dark",state.theme==="dark");document.body.dataset.bg=state.bg;
 document.documentElement.style.setProperty("--blur",state.blur+"px");
 $("#bg").style.backgroundImage=state.bg==="custom"&&state.customBg?`url(${state.customBg})`:"";
 $("#weather").hidden=!state.show.weather;$("#todayCard").hidden=!state.show.today;$("#templatesCard").hidden=!state.show.templates;
 $("#focusPill").hidden=!state.show.focus;$("#groups").hidden=!state.show.groups;$("#addGroupBtn").hidden=!state.show.groups;
 renderClock()}
function renderChips(){const first=state.groups.flatMap(g=>g.items).slice(0,5);
 $("#quickChips").innerHTML='<span class="chip chip-all">All</span>'+first.map(i=>`<a class="chip" href="${esc(i.url)}">${esc(i.name)}</a>`).join("")}

let dragData=null;
function renderGroups(){const wrap=$("#groups");wrap.innerHTML="";
 state.groups.forEach((g,gi)=>{
  const card=document.createElement("section");card.className="group glass";card.dataset.gid=g.id;
  card.innerHTML=`<div class="group-head" draggable="true" title="Drag to move group"><span class="group-icon">${esc(g.icon||"▦")}</span><h3>${esc(g.name)}</h3><span class="count">${g.items.length}</span><button class="mini-btn" data-act="edit-group" aria-label="Rename group">✎</button><button class="mini-btn" data-act="del-group" aria-label="Delete group">🗑</button></div><div class="tiles"></div>`;
  const tiles=card.querySelector(".tiles");
  g.items.forEach(item=>{
   const a=document.createElement("a");a.className="tile";a.href=item.url;a.draggable=true;a.dataset.id=item.id;
   a.innerHTML=`<span class="letter" style="background:${colorFor(item.name)}">${esc(item.name.trim()[0]||"?").toUpperCase()}</span><span>${esc(item.name)}</span><span class="tile-actions"><button data-act="edit" aria-label="Edit shortcut">✎</button><button data-act="del" aria-label="Delete shortcut">✕</button></span>`;
   a.addEventListener("click",e=>{if(e.target.closest("button"))e.preventDefault()});
   a.querySelector('[data-act="edit"]').onclick=()=>{const name=prompt("Shortcut name",item.name);if(name===null)return;const url=prompt("Website URL",item.url);if(url===null)return;item.name=name.trim()||item.name;item.url=normUrl(url)||item.url;save();renderAll()};
   a.querySelector('[data-act="del"]').onclick=()=>{if(confirm("Delete shortcut "+item.name+"?")){g.items=g.items.filter(x=>x.id!==item.id);save();renderAll()}};
   a.addEventListener("dragstart",e=>{dragData={type:"item",gid:g.id,id:item.id};e.dataTransfer.effectAllowed="move"});
   a.addEventListener("dragover",e=>{if(dragData&&dragData.type==="item"){e.preventDefault();card.classList.add("drag-over")}});
   a.addEventListener("dragleave",()=>card.classList.remove("drag-over"));
   a.addEventListener("drop",e=>{e.preventDefault();card.classList.remove("drag-over");dropItem(g,item.id)});
   tiles.appendChild(a)});
  const add=document.createElement("button");add.className="tile add-tile";add.innerHTML=`<span class="letter">+</span><span>Add</span>`;
  add.onclick=()=>{const name=prompt("Shortcut name (e.g. YouTube)");if(!name)return;const url=prompt("Website URL (e.g. youtube.com)");if(!url)return;g.items.push(S(name.trim(),normUrl(url)));save();renderAll()};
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
function renderApps(){$("#googleApps").innerHTML=GOOGLE_APPS.map(([n,u,c])=>`<a href="${u}" role="menuitem"><span class="app-tile" style="background:${c}">${n[0]}</span>${n}</a>`).join("")}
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
$("#setCity").oninput=e=>{state.city=e.target.value;save();renderClock()};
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

load().then(()=>{renderApps();renderAll();drawFocus();setInterval(renderClock,20000)});

const gb=document.querySelector("#gearBtn"); if(gb) gb.addEventListener("click",()=>document.querySelector("#customizeBtn").click());
