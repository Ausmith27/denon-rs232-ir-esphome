<p align="center"><img src="docs/images/logo.png" width="180" alt="Project logo"></p>

# Denon AVR: RS-232 + IR control with ESPHome

**Bring a vintage Denon receiver into the smart-home era, with two-way RS-232 serial *and* a full IR remote on one €30 ESP32.**

![Installed: IR unit on the front panel](docs/images/install-front.jpg)

## What it does

| | RS-232 serial | IR remote |
|---|---|---|
| Direction | Two-way: commands **and** live status | One-way: commands |
| Covers | Power, volume, mute, input, surround mode, all 7 channel levels | **All 166 remote codes**: menus, setup, tuner, zones |

When serial is connected, the web remote shows the receiver's **real** volume, input, surround mode and levels. If serial isn't answering, the same buttons fall back to IR automatically.

![Web faceplate](docs/images/web-faceplate.png)

![Web IR remote: six tabs covering all 166 codes](docs/images/web-remote.png)

Full list of serial commands: **[RS-232 command reference](docs/rs232-commands.md)**.

## Two ways to use it (at the same time)

- **With Home Assistant:** auto-discovered through ESPHome. Every control becomes an entity for dashboards, scripts and voice.
- **Without Home Assistant:** a built-in web faceplate and a 6-tab remote with every IR code. No app, no cloud, no login.

## Compatible receivers

Tested on the **Denon AVR-3803**. Expected to work with Denon receivers that use the same serial protocol, including the AVR-2803, AVR-2805, AVR-3805, AVR-3806, AVR-4802 and AVR-5803. See [compatible receivers](docs/compatible-receivers.md).

## Get the full build guide

The complete illustrated guide covers the parts list with sources, step-by-step wiring for 3.5 mm and DB-9 receivers, Home Assistant and stand-alone setup, and the command reference. It's yours for a **one-time $5 sponsorship**: [sponsor the project](https://github.com/sponsors/Ausmith27) and the download link appears right after you pay.

## Repository contents

```
firmware/   ESPHome config + embedded web UI
ir/         IR code table
docs/       RS-232 command reference, compatible receivers
tools/      Web remote layout generator
```

## Supporters

Thank you to everyone keeping this project going:

- *Your name here*

## Copyright

© 2026 Clayton Goldsmith. All rights reserved. All text, images and illustrations in this repository are the property of Clayton Goldsmith and may not be copied, redistributed or sold without written permission.

Denon is a trademark of its owner. This project is independent and not affiliated with or endorsed by Denon.
