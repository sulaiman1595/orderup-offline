# Order Up Offline

[Install the web player](https://sulaiman1595.github.io/orderup-offline/)

In Safari, use Share → Add to Home Screen. Turn on Open as Web App if offered. Open the new icon online and wait for **Offline ready** and the main menu. After that, reopen from that same icon. Clearing site storage or removing the app can erase saves and offline files.

Based on the [emonte02/orderup preservation port](https://github.com/emonte02/orderup/tree/5c826faae4b066019414bdf59b5cfa24e3ed9b63). This static build adds a scoped service worker, a Home Screen installer, cache verification status and an ETC1 fallback. The initial download comes from the upstream player and is checked against its v1.65 manifest. Personal saves stay on the device. No commercial APK, OBB or saved games are committed here.

See [runtime notices](THIRD_PARTY.md) and [emulator build sources](https://github.com/emonte02/orderup/tree/5c826faae4b066019414bdf59b5cfa24e3ed9b63/tools).
