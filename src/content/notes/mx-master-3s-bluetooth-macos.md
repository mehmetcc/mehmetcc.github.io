---
title: "Fixing a stuck Logitech MX Master 3S on macOS"
pubDate: 2026-12-13
---

Sometimes the MX Master 3S stops reconnecting or starts lagging over Bluetooth on
macOS, and toggling Bluetooth off and on in the menu bar does nothing.

The mouse uses Bluetooth Low Energy, so restarting the BLE daemon usually fixes
it without a reboot:

```bash
sudo killall -9 BTLEServer
```

`launchd` brings `BTLEServer` right back up. The mouse should reconnect on its
own a few seconds later.
