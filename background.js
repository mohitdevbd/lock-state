const DEFAULT_SETTINGS={locked:true,idleMinutes:5,failedAttempts:0};
chrome.runtime.onInstalled.addListener(async()=>{
 const data=await chrome.storage.local.get('settings');
 if(!data.settings){await chrome.storage.local.set({settings:DEFAULT_SETTINGS});}
});
chrome.runtime.onMessage.addListener((msg,sender,sendResponse)=>{
 if(msg.action==='GET_SETTINGS'){
 chrome.storage.local.get('settings').then(d=>sendResponse(d.settings));
 return true;
 }
});