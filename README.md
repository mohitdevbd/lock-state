# Lock State

![Chrome](https://img.shields.io/badge/Chrome-BBFF39?style=flat-square) ![JavaScript](https://img.shields.io/badge/JavaScript-151815?style=flat-square) ![Manifest V3](https://img.shields.io/badge/Manifest%20V3-151815?style=flat-square)

A minimal Manifest V3 extension that remembers a simulated lock toggle using Chrome extension storage.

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
