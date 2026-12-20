# Lock State

![Chrome](https://img.shields.io/badge/Chrome-BBFF39?style=flat-square) ![JavaScript](https://img.shields.io/badge/JavaScript-151815?style=flat-square) ![Manifest V3](https://img.shields.io/badge/Manifest%20V3-151815?style=flat-square)

A minimal Manifest V3 extension that remembers a simulated lock toggle using Chrome extension storage.

[**Open web simulation ↗**](https://mohitdevbd.github.io/mohitdevbd/lock-state/) &nbsp; · &nbsp; [**Case study**](https://mohitdevbd.github.io/mohitdevbd/lock-state/case/) &nbsp; · &nbsp; [All projects](https://mohitdevbd.github.io/mohitdevbd/)

[![Lock State — desktop and mobile web simulation](https://raw.githubusercontent.com/mohitdevbd/mohitdevbd/47fb55887fa94fe7d5e511b644cbcfc7dd968c1a/docs/screens/lock-state.jpg)](https://mohitdevbd.github.io/mohitdevbd/lock-state/)

## Case study · Remembering a popup preference

**The challenge**  
A browser popup closes as soon as the user leaves it. A toggle needs to communicate what action is available when the popup opens again.

**Design decisions**  
I kept the extension’s button logic and replaced Chrome storage with a small browser storage adapter for the web preview.

**What you can verify**  
Toggle the button and reload the preview. The next available action reflects the stored flag. This changes only the example state and provides no account protection.

## Check popup persistence

1. Open the extension popup and note the current button label.
2. Toggle the state, close the popup and reopen it. The label should offer the opposite action.
3. Toggle again to restore the initial state.

> [!NOTE]
> Only the extension’s stored flag changes. The extension cannot lock websites, protect accounts or enforce a PIN.

## Run locally

1. In a test Chrome profile, open `chrome://extensions`.
2. Enable **Developer mode** and select **Load unpacked**.
3. Choose the folder containing [manifest.json](./manifest.json) and open the popup from the extensions menu.

## Explore the code

- [Popup logic](./popup.js)
- [Storage helper](./storage.js)

---

[More projects by Mohit](https://github.com/mohitdevbd?tab=repositories)
