# Denon AVR-3803: RS-232 + IR control with ESPHome

**Bring a 2003 Denon receiver into the smart-home era, with two-way RS-232 serial *and* a full IR remote on one €30 ESP32.**

| | RS-232 serial | IR remote |
|---|---|---|
| Direction | Two-way: commands **and** live status | One-way: commands |
| What it covers | Power, volume, mute, input, surround mode, all 7 channel levels, raw commands | **All 166 remote codes**: menus, tuner, zones, setup, everything the serial protocol doesn't expose |
| Hardware | 3.5 mm SERIAL CONTROL jack → M5Stack RS-232 base | Built-in IR LED on the Atom + M5Stack IR Unit (Grove) |
| Needs line of sight | No | Yes |

The two work together: when serial is connected, the web remote shows the receiver's **real** values (volume, input, surround mode, levels), and smart buttons use serial when it's alive and fall back to IR when it isn't.

![Web faceplate](docs/images/web-faceplate.png)

## Two ways to use it

- **With Home Assistant:** the device shows up automatically via the ESPHome integration. Every control becomes an entity (switches, numbers, selects, IR buttons) for dashboards and automations.
- **Without Home Assistant:** flash it, join it to WiFi, and open `http://denon-avr-3803.local` for the built-in web faceplate and a full 6-tab IR remote. No app, no cloud, no password.

Both run at the same time.

## Hardware

| Part | Purpose |
|---|---|
| M5Stack Atom Lite (ESP32) | The brain; built-in IR LED on GPIO12 |
| M5Stack Atomic RS-232 base | Level shifting for the Denon serial port |
| M5Stack IR Unit (Grove) | Stronger IR transmitter on GPIO26 |
| 3.5 mm stereo (TRS) cable | Denon SERIAL CONTROL jack → RS-232 base |
| Grove cable (longer, optional) | Lets the IR unit face the receiver |

Full bill of materials with prices: see the build guide.

### Wiring (serial)

| 3.5 mm plug | Signal | RS-232 base terminal |
|---|---|---|
| Tip | Denon TX | **T** |
| Ring | Denon RX | **R** |
| Sleeve | Ground | **G** |

Atom pins: UART TX GPIO19, RX GPIO22. Serial settings: 9600 8N1, ASCII commands terminated with CR.

Sanity check with a multimeter: R→G should read about **−9 V**. If you see +9 V, the tip and ring are swapped.

### IR

Denon/Sharp format, 38 kHz carrier, 5-bit address + 8-bit command, sent as a frame plus its inverted repeat. Both IR emitters fire together. The full code table is in [`ir/ir_codes.txt`](ir/ir_codes.txt).

## Repository layout

```
firmware/   ESPHome config + embedded web UI (denon_remote.js)
ir/         All 166 IR key codes (address,command)
tools/      Script that generates the remote layout from the code table
docs/       Images and guides
```

## Quick start (ESPHome)

1. Copy `firmware/secrets.yaml.example` to `firmware/secrets.yaml` and fill in your WiFi and a fresh API key.
2. Put `denon-avr-3803.yaml` and `denon_remote.js` in your ESPHome config folder.
3. Install over USB the first time, then over the air.
4. Open `http://denon-avr-3803.local`, or add the device in Home Assistant.

## Compatibility

Built and tested on the **Denon AVR-3803**. Other Denon receivers from the same era with a serial port and the same ASCII protocol are likely to work with small changes.

## Status

Working: serial bring-up, live status, surround modes, channel levels, all IR codes, web faceplate and remote, Home Assistant entities.
Coming: one-click browser flashing, more receiver profiles, video walkthrough.
