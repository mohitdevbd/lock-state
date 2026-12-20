export const Storage={
 async get(key){return await chrome.storage.local.get(key);},
 async set(obj){return await chrome.storage.local.set(obj);},
 async getSettings(){const {settings}=await chrome.storage.local.get('settings');return settings||{};},
 async saveSettings(settings){await chrome.storage.local.set({settings});},
 async isLocked(){const {locked}=await chrome.storage.local.get('locked');return locked??true;},
 async setLocked(v){await chrome.storage.local.set({locked:v});}
};