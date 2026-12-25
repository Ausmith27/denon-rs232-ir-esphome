# Compatible receivers

The firmware speaks Denon's ASCII serial protocol, which Denon used across its AV receivers from about 2001 on. Models differ mainly in the **connector** (3.5 mm jack or DB-9) and a few input names.

| Model | Connector | Status |
|---|---|---|
| AVR-3803 / AVC-3570 | 3.5 mm jack | ✅ Tested |
| AVR-2803 / AVC-2570 | 3.5 mm jack | 🟢 Expected |
| AVR-4802 / AVC-A11SR | DB-9 | 🟢 Expected |
| AVR-4802R | DB-9 | 🟢 Expected |
| AVR-5803 | DB-9 | 🟢 Expected |
| AVR-2805 | DB-9 | 🟢 Expected |
| AVR-3805 / AVC-3890 | DB-9 | 🟢 Expected |
| AVR-3806 / AVC-3920 | DB-9 | 🟢 Expected |
| AVR-4806 / AVC-A11XV | DB-9 + Ethernet | 🟡 Works; also has network control |
| AVR-5805 / AVC-A1XV(A) | DB-9 + Ethernet | 🟡 Works; also has network control |

"Expected" means Denon's published protocol matches, but it hasn't been tested with this project yet. Tested your receiver? Open an issue and it moves to ✅.

Wiring for both connector types is covered in the [full build guide](https://github.com/sponsors/Ausmith27).

**Not compatible without changes:** Marantz receivers before about 2010 and other brands use different serial protocols.
