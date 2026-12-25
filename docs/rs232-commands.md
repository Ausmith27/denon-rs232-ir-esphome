# RS-232 command reference

Every command is plain ASCII followed by a carriage return (`\r`), at **9600 baud, 8N1**. The receiver answers in the same format, and it also sends a message on its own whenever something changes on the front panel or remote.

You can send any of these from the web UI's command console, or from Home Assistant with the **Send Command** text entity.

## Power

| Command | Action | Reply |
|---|---|---|
| `PWON` | Power on | `PWON` |
| `PWSTANDBY` | Standby | `PWSTANDBY` |
| `PW?` | Query power state | `PWON` / `PWSTANDBY` |

## Master volume

| Command | Action | Reply |
|---|---|---|
| `MVUP` | Volume up one step | `MV**` |
| `MVDOWN` | Volume down one step | `MV**` |
| `MV**` | Set volume directly, `**` = `00`–`98` (`80` = 0 dB, `35` = −45 dB) | `MV**` |
| `MV?` | Query volume | `MV**` |

The firmware converts this to dB: dB = value − 80.

## Mute

| Command | Action | Reply |
|---|---|---|
| `MUON` | Mute on | `MUON` |
| `MUOFF` | Mute off | `MUOFF` |
| `MU?` | Query mute | `MUON` / `MUOFF` |

## Input select (`SI`)

| Command | Input |
|---|---|
| `SIPHONO` | Phono |
| `SICD` | CD |
| `SITUNER` | Tuner |
| `SIDVD` | DVD |
| `SIVDP` | VDP |
| `SITV` | TV |
| `SIDBS` | DBS (DBS/SAT on some models) |
| `SIV.AUX` | V.AUX |
| `SIVCR-1` | VCR-1 |
| `SIVCR-2` | VCR-2 |
| `SICDR/TAPE` | CDR/Tape |
| `SI?` | Query current input |

Input names vary by model. Later Denons add or rename inputs (for example DVR or HDP), so check your model's protocol sheet.

## Surround mode (`MS`)

| Command | Mode |
|---|---|
| `MSSTEREO` | Stereo |
| `MSDIRECT` | Direct |
| `MSPURE DIRECT` | Pure Direct |
| `MS5CH STEREO` | 5-channel stereo |
| `MS7CH STEREO` | 7-channel stereo |
| `MSDOLBY DIGITAL` | Dolby Digital |
| `MSDTS SURROUND` | DTS Surround |
| `MSMATRIX` | Matrix |
| `MSVIRTUAL` | Virtual |
| `MSWIDE SCREEN` | Wide Screen |
| `MSROCK ARENA` | Rock Arena |
| `MSJAZZ CLUB` | Jazz Club |
| `MSCLASSIC CONCERT` | Classic Concert |
| `MSSUPER STADIUM` | Super Stadium |
| `MSMONO MOVIE` | Mono Movie |
| `MSVIDEO GAME` | Video Game |
| `MS?` | Query current mode |

Dolby and DTS modes only engage when a matching digital source is playing.

## Channel levels (`CV`)

Channel codes: `FL` front left, `FR` front right, `C` center, `SL` surround left, `SR` surround right, `SB` surround back, `SW` subwoofer.

| Command | Action |
|---|---|
| `CVFL UP` / `CVFL DOWN` | Step a channel up or down (use any channel code) |
| `CVFL **` | Set a channel directly, `**` = `38`–`62` (`50` = 0 dB, range ±12 dB) |
| `CV?` | Query all channel levels (one reply per channel) |

Note the **space** between the channel code and the value: `CVSW 52` sets the subwoofer to +2 dB. Replies look like `CVC 50`.

## Polling

The firmware sends `PW?`, `MV?`, `MU?`, `SI?`, `MS?` and `CV?` every 30 seconds, and the **Refresh** button sends them on demand.

## Notes from testing (AVR-3803)

- Zone 2 commands (`Z2ON`, `Z2?`) get no reply over serial on the 3803.
- Switch the receiver on at the front panel once after a power cut; after that, `PWON` from standby works.
- After power-on, wait about 5 seconds before sending volume or input commands.

## Not available over serial

Setup menus, cursor navigation, tone controls, tuner presets and speaker setup aren't in the serial protocol. This project covers those with the **IR remote** instead. See [`ir/ir_codes.txt`](../ir/ir_codes.txt) for every IR code.
