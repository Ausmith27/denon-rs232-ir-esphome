<p align="center"><img src="docs/images/logo.png" width="180" alt="Project logo"></p>

# Denon AVR: RS-232 + IR control with ESPHome

**Bring a vintage Denon receiver into the smart-home era, with two-way RS-232 serial *and* a full IR remote on one €30 ESP32.**

Built and tested on a 2003 **Denon AVR-3803**. It works with Denon receivers that speak the same serial protocol, both the 3.5 mm jack and DB-9 models: see **[compatible receivers](docs/compatible-receivers.md)**.

![Installed: IR unit on the front panel, WiiM streamer beside it](docs/images/install-front.jpg)

## Serial and IR, working together

| | RS-232 serial | IR remote |
|---|---|---|
| Direction | Two-way: commands **and** live status | One-way: commands |
| What it covers | Power, volume, mute, input, surround mode, all 7 channel levels, raw commands | **All 166 remote codes**: menus, setup, tuner, zones, everything the serial protocol doesn't expose |
| Hardware | RS-232 base → receiver's serial port | Atom's built-in IR LED + M5Stack IR Unit (Grove) |
| Line of sight | Not needed | Needed (IR unit sits on the front panel) |

When serial is connected, the web remote shows the receiver's **real** volume, input, surround mode and levels, and smart buttons use serial. If serial isn't answering, the same buttons fall back to IR automatically.

![Web faceplate](docs/images/web-faceplate.png)

## Two ways to use it (at the same time)

- **With Home Assistant:** ESPHome auto-discovery. Every control becomes an entity (switches, numbers, selects, ~50 IR buttons) for dashboards, scripts and voice.
- **Without Home Assistant:** open `http://denon-avr.local` for the built-in web faceplate and a 6-tab remote with all IR codes. No app, no cloud, no login.

## Hardware

![Bill of materials](docs/images/bom.jpg)

![Hardware kit](docs/images/hardware-kit.jpg)

| Part | Purpose |
|---|---|
| M5Stack Atom Lite (ESP32) | The brain; built-in IR LED on GPIO12 |
| M5Stack Atomic RS-232 base | RS-232 level shifting |
| M5Stack IR Unit + long Grove cable | Strong IR emitter on GPIO26, placed at the receiver's front |
| Serial cable | **3.5 mm TRS** (AVR-3803/2803) **or** a **DB-9 male breakout** (most other models) |
| USB-C power | Any 5 V supply |

![Receiver install, front and rear](docs/images/receiver-install.jpg)

![Rear install](docs/images/install-rear.jpg)

### Serial wiring

![Assembled unit and wiring](docs/images/assembled-wiring.jpg)

| Receiver connector | → **T** | → **R** | → **G** |
|---|---|---|---|
| 3.5 mm jack | Tip | Ring | Sleeve |
| DB-9 female | Pin 2 (TxD) | Pin 3 (RxD) | Pin 5 (GND) |

Settings: 9600 8N1, ASCII + CR. Atom UART: TX GPIO19, RX GPIO22. With the receiver on, R→G reads negative (−9.4 V on the AVR-3803). If nothing answers, swap T and R.

### IR

Denon/Sharp format, 38 kHz, 5-bit address + 8-bit command, sent as a frame plus its inverted repeat. Both emitters fire together. Code table: [`ir/ir_codes.txt`](ir/ir_codes.txt).

## Quick start

1. Copy `firmware/secrets.yaml.example` to `secrets.yaml` and fill in WiFi plus a fresh API key.
2. Copy `firmware/denon-avr.yaml` and `firmware/denon_remote.js` into your ESPHome config folder.
3. Adjust the `Source` input list to match your model (see [compatible receivers](docs/compatible-receivers.md)).
4. Install over USB the first time, then over the air.
5. Open `http://denon-avr.local`, or add the device in Home Assistant.

## Repository layout

```
firmware/   ESPHome config + embedded web UI (denon_remote.js)
ir/         All 166 IR codes (address,command)
tools/      Generator for the web remote layout
docs/       Compatible receivers, images
```

## Roadmap

- [x] Two-way RS-232 control and live status
- [x] Surround modes, channel levels, raw commands
- [x] IR on the same Atom: IR unit at the front, long 3.5 mm cable to the back
- [x] All 166 IR codes plus web remote with live serial values
- [ ] One-click browser flashing (ESP Web Tools)
- [ ] Per-model input profiles (DB-9 models)
- [ ] Video walkthrough

## Get the full build guide

The complete illustrated guide (parts list with sources, step-by-step wiring with photos, Home Assistant and no-Home-Assistant setup, command reference) is available for a **one-time $5 sponsorship**. [Sponsor the project](https://github.com/sponsors/Ausmith27) and the download link appears right after you pay.

## Support the project

If this saved your vintage receiver from the scrap pile, you can [sponsor the project on GitHub](https://github.com/sponsors/Ausmith27). It funds more receiver profiles and the video walkthrough.

### Supporters

Thank you to everyone keeping this project going:

- *Your name here*

## Copyright

© 2026 Clayton Goldsmith. All rights reserved. All text, images and illustrations in this repository are the property of Clayton Goldsmith and may not be copied, redistributed or sold without written permission.

Denon is a trademark of its owner. This project is independent and not affiliated with or endorsed by Denon.
