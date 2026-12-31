"use strict";
const hasStorage=typeof chrome!=="undefined"&&chrome.storage&&chrome.storage.local;
function getState(cb){if(hasStorage)chrome.storage.local.get("state",r=>cb(r&&r.state));else cb(null)}
function setState(state){if(hasStorage)chrome.storage.local.set({state})}
document.getElementById("open").onclick=()=>{if(typeof chrome!=="undefined"&&chrome.tabs)chrome.tabs.create({url:"chrome://newtab"});window.close()};
getState(state=>{if(state&&state.preset)document.getElementById("preset").value=state.preset==="seller"?"everyday":state.preset});
document.getElementById("preset").onchange=e=>{
  if(!confirm("Switch preset? Shortcut groups will be replaced next time the homepage loads. Tasks and templates stay."))return;
  getState(state=>{state=state||{};state.preset=e.target.value;state.presetPending=e.target.value;setState(state);
    alert("Preset saved. Open a new tab, then open Customize and choose the preset to apply its groups.");});};
document.getElementById("theme").onclick=()=>{getState(state=>{state=state||{};
  state.theme=state.theme==="dark"?"light":"dark";setState(state);
  alert("Theme set to "+state.theme+". Open a new tab to see it.");});};
