# Compatible receivers

The firmware speaks Denon's ASCII serial protocol: 9600 baud, 8N1, commands like `PWON`, `MV45`, `SIDVD`, `MSSTEREO`, `CVFL 50`, each ending in a carriage return. Denon used this protocol across its AV receivers from roughly 2001 onward, so many models can use the same bridge.

What changes between models is mostly **the connector**, plus a few input names.

## Status key

- ✅ **Tested**: confirmed working with this project
- 🟢 **Expected**: same protocol per Denon's published spec, not yet tested here
- 🟡 **Works, but…**: same protocol, but the receiver also has network control, so the bridge is optional

## Denon receivers

| Model | Connector | Adapter needed | Status |
|---|---|---|---|
| AVR-3803 / AVC-3570 | 3.5 mm stereo mini jack | None (3.5 mm TRS cable) | ✅ Tested |
| AVR-2803 / AVC-2570 | 3.5 mm stereo mini jack | None (3.5 mm TRS cable) | 🟢 Expected |
| AVR-4802 / AVC-A11SR | DB-9 female | DB-9 male breakout | 🟢 Expected |
| AVR-4802R | DB-9 female | DB-9 male breakout | 🟢 Expected |
| AVR-5803 | RS-232 (DB-9) | DB-9 male breakout | 🟢 Expected |
| AVR-2805 | DB-9 female | DB-9 male breakout | 🟢 Expected |
| AVR-3805 / AVC-3890 | DB-9 female | DB-9 male breakout | 🟢 Expected |
| AVR-3806 / AVC-3920 | DB-9 female | DB-9 male breakout | 🟢 Expected |
| AVR-4806 / AVC-A11XV | DB-9 female + Ethernet | DB-9 male breakout | 🟡 Has Telnet control too |
| AVR-5805 / AVC-A1XV(A) | DB-9 female + Ethernet | DB-9 male breakout | 🟡 Has Telnet control too |
| AVR-x310CI / x312CI / X2000 (NA) | DB-9 + Ethernet | DB-9 male breakout | 🟡 Has IP control too |

Tested your receiver? Open an issue or PR and it moves to ✅.

## Wiring

### 3.5 mm jack models (AVR-3803, AVR-2803)

| 3.5 mm plug | RS-232 base terminal |
|---|---|
| Tip | **T** |
| Ring | **R** |
| Sleeve | **G** |

### DB-9 models (the "alternate connector")

![DB-9 wiring](images/db9-wiring.jpg)

The receiver has a **female** DB-9 (DCE). Use a **male** DB-9 screw-terminal breakout (a few euros) and three wires:

| DB-9 pin | Signal (receiver side) | RS-232 base terminal |
|---|---|---|
| 2 | TxD (out of the receiver) | **T** |
| 3 | RxD (into the receiver) | **R** |
| 5 | Ground | **G** |

The RS-232 base's labels are device-side, which is why the receiver's TxD goes to **T**.

**Quick check:** with the receiver powered, R→G should read a negative voltage (−5 to −12 V; −9.4 V on the AVR-3803). If nothing answers, swap the T and R wires; wrong orientation doesn't damage anything.

## Things to adjust per model

1. **Input names:** the `Source` select in `denon-avr.yaml` uses the AVR-3803's inputs (PHONO, CD, TUNER, DVD, VDP, TV, DBS, V.AUX, VCR-1, VCR-2, CDR/TAPE). Later models add or rename some, e.g. DBS/SAT, DVR or HDP. Match them to the `SI` list in your model's protocol PDF.
2. **Surround modes:** names in the `Surround Mode Select` vary by generation. Unknown names still show up in the "Surround Mode" sensor, so you can copy them from there.
3. **IR codes:** most Denon receivers of this era share the same remote codes (address 2 / 4 / 12), so the remote works broadly. A few model-specific keys may differ.
4. **Zone 2 / Zone 3:** commands vary by model and aren't part of the default config.

## Not compatible without changes

- **Marantz receivers before about 2010** (SR-series) use a different serial protocol. The hardware works; the command parser would need rewriting.
- **Other brands** (Yamaha, Onkyo, Pioneer and others) each have their own protocols. The same hardware could be used, but not this firmware as-is.

## Protocol references

Denon publishes the serial protocol PDF for most models on its support site. Search for "<model> serial protocol" or "<model> control protocol".
