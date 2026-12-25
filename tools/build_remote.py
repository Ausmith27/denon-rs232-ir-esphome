import re
K={}
for l in open('ir_keys.txt'):
    m=re.match(r'(.+) \((\d+),(\d+)\)\s*$',l.strip())
    if m: K[m.group(1).strip()]=f"{m.group(2)},{m.group(3)}"
used=set()
def ir(name,label,cls=''):
    used.add(name); return (label, f"ir:{K[name]}", ('ir '+cls).strip())
def auto(name,serial,label,cls=''):
    used.add(name); return (label, f"auto:{serial}|{K[name]}", cls)
def btn(t):
    label,a,cls=t
    return f'<div class="rb {cls}" data-a="{a}">{label}</div>'
def grid(items,cols=3,extra=''):
    return f'<div class="rgrid c{cols} {extra}">'+''.join(btn(i) for i in items)+'</div>'
def sec(t): return f'<div class="rsec">{t}</div>'
srcs=[('PHONO','PHONO'),('CD','CD'),('TUNER','TUNER'),('DVD','DVD'),('VDP','VDP'),('TV','TV'),('DBS','DBS'),('V.AUX','V.AUX'),('VCR-1','VCR-1'),('VCR-2','VCR-2'),('CDR/TAPE','CDR/TAPE')]
main = (
 sec('VOLUME')+
 f'<div class="rvol">{btn(auto("MASTER VOLUME DOWN","btn:Volume Down","VOL −","big"))}{btn(auto("MUTING","tg:Mute","MUTE","big mute"))}{btn(auto("MASTER VOLUME UP","btn:Volume Up","VOL +","big"))}</div>'+
 grid([ir("MASTER VOL. PRESET1(0dB)","PRESET 0 dB"),ir("MASTER VOL. PRESET2(-20dB)","PRESET −20"),ir("MASTER VOL. PRESET3(-40dB)","PRESET −40")])+
 sec('INPUT')+
 grid([auto(k,f"sel:Source:{s}",k,'src') for k,s in srcs]+[ir("VCR-3","VCR-3"),ir("TAPE-2","TAPE-2"),ir("VIDEO SELECT","VIDEO SEL.")])+
 sec('QUICK')+
 grid([ir("STATUS","STATUS"),ir("DIMMER","DIMMER"),ir("ON SCREEN","ON SCREEN")])
)
sound = (
 sec('SURROUND MODE')+
 grid([auto("STEREO","ms:STEREO","STEREO"),auto("DIRECT","ms:DIRECT","DIRECT"),auto("PURE DIRECT","ms:PURE DIRECT","PURE DIRECT"),
       ir("5CH/7CH STEREO","5/7CH STEREO"),ir("DOLBY / DTS SURROUND","DOLBY / DTS"),ir("DSP SIMULATION","DSP SIM."),
       ir("2CH PLAY(INPUT CH)","2CH PLAY"),ir("MULTI CH PLAY (INPUT  CH)","MULTI CH"),ir("DTS SURROUND","DTS SURR.")])+
 sec('DOLBY · DTS · THX')+
 grid([ir("DOLBY PL","DOLBY PL"),ir("DOLBY PL II CINEMA","PL II CINEMA"),ir("DOLBY PL  II MUSIC","PL II MUSIC"),
       ir("DOLBY DIGITAL EX","DD EX"),ir("DTS ES MATRIX","DTS ES MTRX"),ir("DTS NEO:6 CINEMA","NEO:6 CIN."),
       ir("DTS NEO:6 MUSIC","NEO:6 MUS."),ir("CINEMA MODE","CINEMA"),ir("MUSIC MODE","MUSIC"),
       ir("HOME THX CINEMA","HOME THX"),ir("THX ULTRA2 CINEMA","THX ULTRA2"),ir("THX MUSIC MODE","THX MUSIC"),ir("THX SURROUND EX","THX SURR EX")])+
 sec('DSP')+
 grid([ir("WIDE SCREEN","WIDE SCREEN"),ir("SUPER STADIUM","STADIUM"),ir("ROCK ARENA","ROCK ARENA"),ir("JAZZ CLUB","JAZZ CLUB"),
       ir("CLASSIC CONCERT","CLASSIC"),ir("MONO MOVIE","MONO MOVIE"),ir("MATRIX","MATRIX"),ir("VIDEO GAME","VIDEO GAME"),ir("VIRTUAL","VIRTUAL")])+
 sec('INPUT MODE')+
 grid([ir("INPUT MODE","MODE"),ir("INPUT MODE AUTO","AUTO"),ir("INPUT MODE PCM","PCM"),ir("INPUT MODE DTS","DTS"),
       ir("INPUT MODE ANALOG","ANALOG"),ir("INPUT MODE EXT.IN","EXT. IN"),ir("INPUT MODE EXT.IN2","EXT. IN 2"),ir("INPUT MODE RF","RF")],4)+
 sec('TONE')+
 grid([ir("TONE DEFEAT ON","TONE DEF. ON"),ir("TONE DEFEAT OFF","TONE DEF. OFF"),ir("ALL BASS DOWN","BASS −"),
       ir("ALL TREBLE UP","TREBLE +"),ir("ALL TREBLE DOWN","TREBLE −"),ir("CINEMA EQ ON","C.EQ ON"),ir("CINEMA EQ OFF","C.EQ OFF")])
)
menu = (
 grid([ir("SYSTEM SET UP","SETUP"),ir("ON SCREEN","ON SCREEN"),ir("STATUS","STATUS")])+
 f'''<div class="dpad">
  <div class="dp up ir" data-a="ir:{K['CURSOR UP']}">▲</div><div class="dp left ir" data-a="ir:{K['CURSOR LEFT']}">◀</div>
  <div class="dp ok ir" data-a="ir:{K['ENTER']}">ENTER</div><div class="dp right ir" data-a="ir:{K['CURSOR RIGHT']}">▶</div>
  <div class="dp down ir" data-a="ir:{K['CURSOR DOWN']}">▼</div></div>'''+
 grid([ir("SURROUND PARAMETER","SURR. PARAM"),ir("AUDIO FUNCTION","AUDIO FUNC."),ir("VIDEO FUNCTION","VIDEO FUNC.")])
)
for n in ["CURSOR UP","CURSOR LEFT","ENTER","CURSOR RIGHT","CURSOR DOWN"]: used.add(n)
chans=[("FL","FL LEVEL"),("FR","FR LEVEL"),("C","CENTER LEVEL"),("SL","SL LEVEL"),("SR","SR LEVEL"),("SB / SBL","SB/SBL LEVEL"),("SBR","SBR LEVEL"),("SUB","SW LEVEL")]
rows=''.join(f'<div class="lrow"><span>{lab}</span>{btn(ir(k+" DOWN","−"))}{btn(ir(k+" UP","+"))}</div>' for lab,k in chans)
levels = (
 grid([ir("CH SELECT","CH SELECT"),ir("CH VOLUME DOWN","CH −"),ir("CH VOLUME UP","CH +"),ir("TEST TONE","TEST TONE")],4)+
 sec('CHANNEL LEVEL (IR)')+f'<div class="lrows">{rows}</div>'+
 sec('SURROUND BACK · SPEAKERS')+
 grid([ir("SURROUND BACK ON/OFF","SB ON/OFF"),ir("SB:MATRIX ON","SB MATRIX"),ir("SB:NON MATRIX","SB NON-MTRX"),ir("SB:OFF","SB OFF"),ir("SPEAKER","SPEAKER A/B")])
)
tuner = (
 grid([ir("TUNER BAND","BAND"),ir("TUNING MODE(AUTO/MANUAL)","AUTO/MAN."),ir("TUNER MEMORY","MEMORY"),
       ir("TUNER TUNING DOWN","TUNE −"),ir("TUNER TUNING UP","TUNE +"),ir("TUNER SHIFT","SHIFT"),
       ir("TUNER PRESET DOWN","PRESET −"),ir("TUNER PRESET UP","PRESET +"),auto("TUNER","sel:Source:TUNER","TUNER IN")])+
 sec('PRESET BANK')+grid([ir(f"TUNER SHIFT {x}",x) for x in "ABCDE"],5)+
 sec('PRESET CHANNEL')+grid([ir(f"TUNER PRESET CH {i}",str(i)) for i in range(1,9)],4)
)
z2src=["CD","TUNER","PHONO","DVD","VDP","TV","DBS","V.AUX","VCR-1","VCR-2","VCR-3","TAPE-2","CDR/TAPE"]
z1src=[("CD","CD"),("TUNER","TUNER"),("PHONO","PHONO"),("DVD","DVD"),("VDP","VDP"),("TV","TV"),("DBS/SAT","DBS/SAT"),("V.AUX","V.AUX"),("VCR-1","VCR-1"),("VCR-2","VCR-2"),("VCR-3","VCR-3"),("TAPE-1","TAPE-1"),("TAPE-2","TAPE-2")]
zones = (
 grid([ir("MAIN ZONE ON","MAIN ON"),ir("MAIN ZONE OFF","MAIN OFF"),ir("MULTI","MULTI"),ir("MULTI ON/OFF","MULTI ON/OFF"),ir("MULTI PRESET DOWN","M.PRESET −"),ir("MULTI PRESET UP","M.PRESET +")])+
 sec('ZONE 2')+
 grid([ir("MULTI ZONE2 ON","Z2 ON"),ir("MULTI ZONE2 OFF","Z2 OFF"),ir("ZONE2 VOLUME DOWN","Z2 VOL −"),ir("ZONE2 VOLUME UP","Z2 VOL +"),
       ir("ZONE2 VOL. PRESET1(0dB)","Z2 0 dB"),ir("ZONE2 VOL. PRESET2(-20dB)","Z2 −20"),ir("ZONE2 VOL. PRESET3(-40dB)","Z2 −40")])+
 grid([ir("ZONE2 "+s,s) for s in z2src],4,'mt')+
 sec('ZONE 1 (MULTI) SOURCE')+
 grid([ir("ZONE1 "+k,l) for k,l in z1src],4)
)
power = (grid([auto("POWER ON","sw:Power:turn_on","ON","pwr-on"),ir("POWER","⏻ POWER"),auto("POWER OFF","sw:Power:turn_off","STANDBY","pwr-off")]))
missing=[k for k in K if k not in used]
print("keys",len(K),"used",len(used),"missing",missing)
tabs=[("main","MAIN",main),("sound","SOUND",sound),("menu","MENU",menu),("levels","LEVELS",levels),("tuner","TUNER",tuner),("zones","ZONES",zones)]
tabbar='<div class="rtabs">'+''.join(f'<div class="rtab{" on" if i==0 else ""}" data-tab="{k}">{l}</div>' for i,(k,l,_) in enumerate(tabs))+'</div>'
panes=''.join(f'<div class="rpane" data-pane="{k}"{"" if i==0 else " style=\"display:none\""}>{h}</div>' for i,(k,_,h) in enumerate(tabs))
html=f'''  <div class="rwrap" id="page_remote" style="display:none">
    <div class="brand"><a class="navlink" href="#">◂ FACEPLATE</a><small>AVR-3803 · REMOTE</small></div>
    <div class="rc">
      <div class="rled" id="r_led"></div>
      <div class="rlcd"><span id="r_src">----</span><span id="r_ms"></span><span id="r_vol">-- dB</span></div>
      {power}
      {tabbar}
      {panes}
      <div class="rnote"><span class="irdot"></span> IR key · white = serial when connected, IR as fallback</div>
    </div>
  </div>`;'''
t=open('denon_remote.js').read()
a=t.index('  <div class="rwrap" id="page_remote"'); b=t.index('`;',a)+2
t=t[:a]+html+t[b:]
# handler
s=t.index('  // ---------- Remote page ----------'); e=t.index('  function route()')
H=r'''  // ---------- Remote page ----------
  function flash(el) { el.classList.add("hit"); setTimeout(() => el.classList.remove("hit"), 140); }
  function irLed() { const l = $("r_led"); l.classList.add("tx"); setTimeout(() => l.classList.remove("tx"), 160); }
  let lastRxAt = 0;
  const serialAlive = () => Date.now() - lastRxAt < 70000;
  function sendIr(code) { act("IR Send", "set", "value=" + encodeURIComponent(code)); irLed(); }
  function runSerial(spec) {
    const p = spec.split(":"), kind = p[0];
    if (kind === "btn") act(p[1], "press");
    else if (kind === "sw") act(p[1], p[2]);
    else if (kind === "tg") { const e = ent[p[1].toLowerCase()]; act(p[1], e && e.value ? "turn_off" : "turn_on"); }
    else if (kind === "sel") setSel(p[1], p.slice(2).join(":"));
    else if (kind === "ms") setSel("Surround Mode Select", p.slice(1).join(":"));
  }
  document.querySelectorAll("#page_remote [data-a]").forEach((el) => {
    el.addEventListener("click", () => {
      flash(el);
      const a = el.dataset.a;
      if (a.startsWith("ir:")) sendIr(a.slice(3));
      else if (a.startsWith("auto:")) { const [ser, code] = a.slice(5).split("|"); if (serialAlive()) runSerial(ser); else sendIr(code); }
    });
  });
  document.querySelectorAll("#page_remote .rtab").forEach((tb) => tb.addEventListener("click", () => {
    document.querySelectorAll("#page_remote .rtab").forEach((x) => x.classList.toggle("on", x === tb));
    document.querySelectorAll("#page_remote .rpane").forEach((p) => (p.style.display = p.dataset.pane === tb.dataset.tab ? "" : "none"));
  }));
  function renderRemote() {
    const p = ent["power"], src = ent["source"], v = ent["volume"], m = ent["mute"], ms = ent["surround mode"];
    const on = !!(p && p.value), live = serialAlive();
    $("r_src").textContent = !live ? "IR ONLY" : on ? ((src && src.value) || "----") : "STANDBY";
    $("r_ms").textContent = live && on && ms ? (ms.value || ms.state || "") : "";
    $("r_vol").textContent = live && on && v && typeof v.value === "number" ? v.value.toFixed(0) + " dB" : "";
    document.querySelectorAll("#page_remote .mute").forEach((b) => b.classList.toggle("on", !!(live && m && m.value)));
    document.querySelectorAll("#page_remote .src").forEach((b) => b.classList.toggle("sel", !!(live && src && b.dataset.a.includes("sel:Source:" + src.value + "|"))));
  }
  setInterval(renderRemote, 5000);

'''
t=t[:s]+H+t[e:]
# track rx time
old='if (name === "last rx" && d.state && d.state !== "unknown") {'
assert old in t
t=t.replace(old, old+' lastRxAt = Date.now();',1)
# css
c='  .rnote{'
CSS=r'''  .rtabs{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin:16px 0 4px;background:#12100e;border-radius:12px;padding:4px}
  .rtab{font-size:9.5px;letter-spacing:.12em;color:#8d8172;text-align:center;padding:8px 0;border-radius:9px;cursor:pointer;user-select:none}
  .rtab.on{background:#3b3631;color:#ffc27a}
  .rgrid.c4{grid-template-columns:repeat(4,1fr)}.rgrid.c5{grid-template-columns:repeat(5,1fr)}.rgrid.mt{margin-top:9px}
  .rvol{grid-template-columns:1fr .8fr 1fr !important}
  .rb.mute.on{color:#1a120a;background:#ffc27a}
  .rlcd span:nth-child(2){font-size:11px;opacity:.8;align-self:center}
  .lrows{display:grid;gap:7px}
  .lrow{display:grid;grid-template-columns:1fr 64px 64px;gap:8px;align-items:center}
  .lrow span{font-size:11px;letter-spacing:.15em;color:#c9b89e}
'''
t=t.replace(c,CSS+c,1)
open('denon_remote.js','w').write(t); print(len(t))
