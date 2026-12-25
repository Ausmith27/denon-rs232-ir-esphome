// Denon AVR-3803 custom web remote for ESPHome web_server (js_include, js_url: "")
(function () {
  const SOURCES = ["CD", "DVD", "TV", "TUNER", "PHONO", "VDP", "DBS", "V.AUX", "VCR-1", "VCR-2", "CDR/TAPE"];
  const CHANNELS = [
    ["Front Left Level", "FL"], ["Front Right Level", "FR"], ["Center Level", "C"],
    ["Surround Left Level", "SL"], ["Surround Right Level", "SR"],
    ["Surround Back Level", "SB"], ["Subwoofer Level", "SW"]
  ];
  const ent = {};        // name(lowercase) -> {path, value, state, options}
  const VMIN = -80, VMAX = -10;

  document.title = "Denon AVR-3803";
  const meta = document.createElement("meta");
  meta.name = "viewport"; meta.content = "width=device-width, initial-scale=1, maximum-scale=1";
  document.head.appendChild(meta);

  const css = `
  :root{--bg:#0b0d10;--panel:#14181d;--panel2:#1b2027;--line:#262c35;--txt:#d9dee5;--dim:#7d8794;
        --vfd:#5ef2d6;--vfdglow:rgba(94,242,214,.45);--amber:#ffb547;--red:#ff4d4d;--on:#3ddc84}
  *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
  html,body{margin:0;background:radial-gradient(1200px 600px at 50% -10%,#1a2230 0%,var(--bg) 60%);color:var(--txt);
        font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;min-height:100vh}
  .wrap{max-width:760px;margin:0 auto;padding:18px 14px 40px}
  .brand{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
  .brand h1{font-size:15px;letter-spacing:.35em;font-weight:600;margin:0;color:#aeb6c2}
  .brand small{color:var(--dim);letter-spacing:.15em;font-size:11px}
  .dot{width:9px;height:9px;border-radius:50%;background:#444;display:inline-block;margin-right:7px;vertical-align:middle;transition:.3s}
  .dot.live{background:var(--on);box-shadow:0 0 10px var(--on)}
  .face{background:linear-gradient(180deg,#1d232b,#12161b);border:1px solid var(--line);border-radius:18px;padding:16px;
        box-shadow:0 20px 50px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.05)}
  .vfd{background:#05090a;border-radius:12px;border:1px solid #0f1a1a;padding:14px 16px;position:relative;overflow:hidden;
       font-family:"SFMono-Regular",Consolas,"Liberation Mono",monospace;color:var(--vfd);text-shadow:0 0 8px var(--vfdglow)}
  .vfd:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,.025) 0 1px,transparent 1px 3px);pointer-events:none}
  .vfd .row{display:flex;justify-content:space-between;align-items:baseline;gap:10px}
  .vfd .src{font-size:28px;letter-spacing:.12em}
  .vfd .vol{font-size:28px}
  .vfd .ms{font-size:13px;letter-spacing:.2em;opacity:.85;margin-top:6px}
  .vfd .flags{font-size:11px;letter-spacing:.2em;margin-top:8px;display:flex;gap:14px}
  .vfd .flags span{opacity:.15}.vfd .flags span.on{opacity:1}
  .vfd.off{color:#1d3b36;text-shadow:none}
  .ctrl{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:14px;margin:18px 0 6px}
  .btn{background:var(--panel2);border:1px solid var(--line);color:var(--txt);border-radius:12px;padding:12px 10px;font-size:13px;
       letter-spacing:.12em;cursor:pointer;transition:.15s;user-select:none;text-align:center}
  .btn:hover{border-color:#3a4350}.btn:active{transform:scale(.97)}
  .btn.sel{border-color:var(--vfd);color:var(--vfd);box-shadow:0 0 0 1px var(--vfd) inset,0 0 14px rgba(94,242,214,.18)}
  .pwr{width:64px;height:64px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:24px;padding:0}
  .pwr.on{color:var(--on);border-color:var(--on);box-shadow:0 0 18px rgba(61,220,132,.35)}
  .pwr.offst{color:var(--red);border-color:#5a2222}
  .side{display:flex;flex-direction:column;gap:10px}
  .mute.on{color:var(--amber);border-color:var(--amber);box-shadow:0 0 14px rgba(255,181,71,.25)}
  .knobwrap{display:flex;flex-direction:column;align-items:center}
  .knob{width:150px;height:150px;border-radius:50%;position:relative;touch-action:none;cursor:grab;
        background:radial-gradient(circle at 35% 30%,#3a424d,#1a1f26 60%,#0e1115);border:1px solid #2c333c;
        box-shadow:0 10px 25px rgba(0,0,0,.6),inset 0 2px 3px rgba(255,255,255,.08)}
  .knob svg{position:absolute;inset:-14px;width:178px;height:178px;pointer-events:none}
  .knob .ind{position:absolute;left:50%;top:12px;width:4px;height:18px;margin-left:-2px;border-radius:2px;background:var(--vfd);
        box-shadow:0 0 8px var(--vfd);transform-origin:50% 63px}
  .knob .cap{position:absolute;inset:30px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#2a3038,#151a20);border:1px solid #232930}
  .knobl{margin-top:10px;font-size:11px;color:var(--dim);letter-spacing:.25em}
  h2{font-size:11px;letter-spacing:.3em;color:var(--dim);font-weight:600;margin:22px 4px 10px}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px}
  .card{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:12px}
  select,input[type=text]{width:100%;background:var(--panel2);color:var(--txt);border:1px solid var(--line);border-radius:10px;
        padding:11px 12px;font-size:14px;outline:none}
  select:focus,input:focus{border-color:var(--vfd)}
  details summary{cursor:pointer;list-style:none;font-size:11px;letter-spacing:.3em;color:var(--dim);font-weight:600;padding:4px}
  details summary::-webkit-details-marker{display:none}
  details summary:after{content:" ▸"}details[open] summary:after{content:" ▾"}
  .lvl{display:grid;grid-template-columns:44px 1fr 62px;align-items:center;gap:10px;padding:7px 2px}
  .lvl b{font-size:12px;letter-spacing:.12em;color:#aeb6c2}
  .lvl span{font-family:monospace;font-size:13px;text-align:right;color:var(--vfd)}
  input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:4px;background:#2a313a;border-radius:3px;outline:none}
  input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;border-radius:50%;background:var(--vfd);box-shadow:0 0 10px var(--vfdglow);cursor:pointer}
  input[type=range]::-moz-range-thumb{width:18px;height:18px;border:0;border-radius:50%;background:var(--vfd)}
  .term{display:flex;gap:8px}.term .btn{white-space:nowrap}
  .log{margin-top:10px;font-family:monospace;font-size:12px;color:var(--vfd);background:#05090a;border-radius:10px;padding:10px;
       max-height:150px;overflow:auto;border:1px solid #0f1a1a}
  .log div{opacity:.9}.log div.tx{color:var(--amber)}
  .foot{text-align:center;color:#4a525d;font-size:10px;letter-spacing:.25em;margin-top:26px}
  .navlink{color:var(--vfd);text-decoration:none;font-size:11px;letter-spacing:.25em;border:1px solid var(--line);border-radius:999px;padding:7px 12px;background:var(--panel)}
  .rwrap{max-width:420px;margin:0 auto;padding:18px 14px 40px}
  .rc{position:relative;background:linear-gradient(180deg,#2a2622,#171513 70%);border:1px solid #3a342d;border-radius:34px 34px 42px 42px;
      padding:22px 18px 26px;box-shadow:0 24px 60px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.07)}
  .rled{position:absolute;top:12px;left:50%;width:8px;height:8px;margin-left:-4px;border-radius:50%;background:#3a2a1a;transition:.1s}
  .rled.tx{background:#ff6a2a;box-shadow:0 0 10px #ff6a2a}
  .rlcd{margin:10px 6px 16px;background:#9fb38a;color:#1d2a14;border-radius:8px;padding:8px 12px;display:flex;justify-content:space-between;
        font-family:"SFMono-Regular",Consolas,monospace;font-size:15px;letter-spacing:.08em;box-shadow:inset 0 2px 4px rgba(0,0,0,.35)}
  .rrow3{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin:8px 0}
  .rvol{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0 4px}
  .rgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}
  .rsec{font-size:10px;letter-spacing:.35em;color:#c9a46a;margin:18px 4px 8px;display:flex;align-items:center;gap:8px}
  .rsec:after{content:"";flex:1;height:1px;background:#3a342d}
  .rb{background:linear-gradient(180deg,#3b3631,#2b2723);border:1px solid #47403a;color:#f1e6d4;border-radius:12px;padding:11px 4px;font-size:11px;
      letter-spacing:.06em;text-align:center;cursor:pointer;user-select:none;box-shadow:0 2px 0 #0e0c0b;transition:transform .08s,box-shadow .08s}
  .rb:active,.rb.hit{transform:translateY(2px);box-shadow:0 0 0 #0e0c0b}
  .rb.ir{color:#ffc27a}
  .rb.big{padding:16px 4px;font-size:14px;border-radius:999px}
  .rb.pwr-on{color:#7ee2a0;border-color:#2f5a3e}.rb.pwr-off{color:#ff8a7a;border-color:#5a2f2a}
  .rb.sel,.rb.on{border-color:#c9a46a;box-shadow:0 0 0 1px #c9a46a inset,0 2px 0 #0e0c0b}
  .dpad{position:relative;width:186px;height:186px;margin:14px auto;border-radius:50%;background:radial-gradient(circle,#2b2723 55%,#221f1c 56%);
        border:1px solid #47403a;box-shadow:inset 0 2px 6px rgba(0,0,0,.5)}
  .dp{position:absolute;display:flex;align-items:center;justify-content:center;color:#ffc27a;cursor:pointer;user-select:none;font-size:15px}
  .dp.up{top:8px;left:63px;width:60px;height:44px}.dp.down{bottom:8px;left:63px;width:60px;height:44px}
  .dp.left{left:8px;top:63px;width:44px;height:60px}.dp.right{right:8px;top:63px;width:44px;height:60px}
  .dp.ok{top:58px;left:58px;width:70px;height:70px;border-radius:50%;background:linear-gradient(180deg,#4a433c,#332e29);border:1px solid #5a5148;
        font-size:11px;letter-spacing:.12em;color:#f1e6d4;box-shadow:0 3px 0 #0e0c0b}
  .dp:active,.dp.hit{filter:brightness(1.5)}
  .side .mini{align-self:stretch}
  .mini{background:linear-gradient(180deg,#20262e,#171b21);border:1px solid #2c343e;color:#aeb8c4;border-radius:999px;padding:7px 12px;
        font-size:10.5px;letter-spacing:.18em;text-align:center;cursor:pointer;user-select:none;transition:.18s;
        box-shadow:0 0 0 1px rgba(94,242,214,.04) inset,0 0 10px rgba(94,242,214,.08)}
  .mini:hover{color:var(--vfd);border-color:rgba(94,242,214,.45);box-shadow:0 0 12px rgba(94,242,214,.28)}
  .mini:active{transform:scale(.96);box-shadow:0 0 18px rgba(94,242,214,.5)}
  .mini.mute.on{color:var(--amber);border-color:rgba(255,181,71,.6);box-shadow:0 0 14px rgba(255,181,71,.35)}
  .srclabel{font-size:10px;letter-spacing:.3em;color:var(--dim);margin:16px 2px 8px;display:flex;align-items:center;gap:8px}
  .srclabel:after{content:"";flex:1;height:1px;background:var(--line)}
  .srcrow{display:grid;grid-template-columns:repeat(auto-fill,minmax(70px,1fr));gap:7px}
  .chip{background:#11151a;border:1px solid #232a32;color:#9aa4b0;border-radius:8px;padding:7px 4px;font-size:10.5px;letter-spacing:.1em;
        text-align:center;cursor:pointer;user-select:none;transition:.18s}
  .chip:hover{color:var(--txt);border-color:#3a4350}
  .chip:active{transform:scale(.96)}
  .chip.sel{color:var(--vfd);border-color:rgba(94,242,214,.6);box-shadow:0 0 12px rgba(94,242,214,.3),0 0 0 1px rgba(94,242,214,.25) inset;text-shadow:0 0 6px var(--vfdglow)}
  .rpane{padding-top:10px}
  .rtabs{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin:16px 0 4px;background:#12100e;border-radius:12px;padding:4px}
  .rtab{font-size:9.5px;letter-spacing:.12em;color:#8d8172;text-align:center;padding:8px 0;border-radius:9px;cursor:pointer;user-select:none}
  .rtab.on{background:#3b3631;color:#ffc27a}
  .rgrid.c4{grid-template-columns:repeat(4,1fr)}.rgrid.c5{grid-template-columns:repeat(5,1fr)}.rgrid.mt{margin-top:9px}
  .rvol{grid-template-columns:1fr .8fr 1fr !important}
  .rb.mute.on{color:#1a120a;background:#ffc27a}
  .rlcd span:nth-child(2){font-size:11px;opacity:.8;align-self:center}
  .lrows{display:grid;gap:7px}
  .lrow{display:grid;grid-template-columns:1fr 64px 64px;gap:8px;align-items:center}
  .lrow span{font-size:11px;letter-spacing:.15em;color:#c9b89e}
  .rlcd{flex-direction:column;gap:2px}.rlcd .l1,.rlcd .l2{display:flex;justify-content:space-between}
  .rlcd .l2{font-size:10.5px;opacity:.8;letter-spacing:.12em;min-height:13px}
  .lv{font-style:normal;display:block;font-family:monospace;font-size:11px;color:#ffc27a;letter-spacing:.05em;margin-top:2px}
  .rb.pwr-on.on{background:#2f5a3e;color:#dfffe9}.rb.pwr-off.on{background:#5a2f2a;color:#ffe1dc}
  .rnote{margin-top:18px;font-size:10px;color:#8d8172;letter-spacing:.12em;text-align:center}
  .irdot{display:inline-block;width:7px;height:7px;border-radius:50%;background:#ffc27a;vertical-align:middle;margin-right:4px}
  @media(max-width:520px){.knob{width:124px;height:124px}.knob svg{width:152px;height:152px}.knob .ind{transform-origin:50% 50px}
    .vfd .src,.vfd .vol{font-size:22px}.pwr{width:56px;height:56px}}
  `;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  document.body.innerHTML = `
  <div class="wrap" id="page_face">
    <div class="brand"><h1><span class="dot" id="live"></span>DENON</h1><a class="navlink" href="#remote">REMOTE ▸</a></div>
    <div class="face">
      <div class="vfd off" id="vfd">
        <div class="row"><div class="src" id="d_src">----</div><div class="vol" id="d_vol">-- dB</div></div>
        <div class="ms" id="d_ms">&nbsp;</div>
        <div class="flags"><span id="f_pwr">POWER</span><span id="f_mute">MUTE</span><span id="f_dig">SERIAL</span></div>
      </div>
      <div class="ctrl">
        <div class="side">
          <div class="btn pwr" id="b_pwr" title="Power">⏻</div>
        </div>
        <div class="knobwrap">
          <div class="knob" id="knob">
            <svg viewBox="0 0 178 178"><circle cx="89" cy="89" r="82" fill="none" stroke="#222831" stroke-width="4"
              stroke-dasharray="386 515" transform="rotate(135 89 89)" stroke-linecap="round"/>
              <circle id="arc" cx="89" cy="89" r="82" fill="none" stroke="#5ef2d6" stroke-width="4"
              stroke-dasharray="0 515" transform="rotate(135 89 89)" stroke-linecap="round"
              style="filter:drop-shadow(0 0 4px rgba(94,242,214,.7))"/></svg>
            <div class="cap"></div><div class="ind" id="ind"></div>
          </div>
          <div class="knobl">MASTER VOLUME</div>
        </div>
        <div class="side">
          <div class="mini" id="b_up">VOL ▲</div>
          <div class="mini" id="b_dn">VOL ▼</div>
          <div class="mini mute" id="b_mute">MUTE</div>
        </div>
      </div>
      <div class="srclabel">INPUT</div>
      <div class="srcrow" id="srcgrid"></div>
    </div>


    <h2>SURROUND MODE</h2>
    <div class="card"><select id="ms"></select></div>

    <h2>&nbsp;</h2>
    <div class="card"><details id="lvl"><summary>SPEAKER LEVELS</summary><div id="lvls"></div></details></div>

    <h2>&nbsp;</h2>
    <div class="card"><details><summary>COMMAND CONSOLE</summary>
      <div style="margin-top:10px" class="term"><input type="text" id="cmd" placeholder="e.g. PW?  MSSTEREO  CVSW 52" maxlength="25">
      <div class="btn" id="b_send">SEND</div><div class="btn" id="b_ref">↻</div></div>
      <div class="log" id="log"></div></details></div>

    <div class="foot">ESPHOME · M5 ATOM · RS-232 BRIDGE</div>
  </div>
  <div class="rwrap" id="page_remote" style="display:none">
    <div class="brand"><a class="navlink" href="#">◂ FACEPLATE</a><small>AVR-3803 · REMOTE</small></div>
    <div class="rc">
      <div class="rled" id="r_led"></div>
      <div class="rlcd"><div class="l1"><span id="r_src">----</span><span id="r_vol">-- dB</span></div><div class="l2"><span id="r_ms"></span><span id="r_flags"></span></div></div>
      <div class="rgrid c3 "><div class="rb pwr-on" data-a="auto:sw:Power:turn_on|2,225">ON</div><div class="rb ir" data-a="ir:2,193">⏻ POWER</div><div class="rb pwr-off" data-a="auto:sw:Power:turn_off|2,226">STANDBY</div></div>
      <div class="rtabs"><div class="rtab on" data-tab="main">MAIN</div><div class="rtab" data-tab="sound">SOUND</div><div class="rtab" data-tab="menu">MENU</div><div class="rtab" data-tab="levels">LEVELS</div><div class="rtab" data-tab="tuner">TUNER</div><div class="rtab" data-tab="zones">ZONES</div></div>
      <div class="rpane" data-pane="main"><div class="rsec">VOLUME</div><div class="rvol"><div class="rb big" data-a="auto:btn:Volume Down|2,242">VOL −</div><div class="rb big mute" data-a="auto:tg:Mute|2,240">MUTE</div><div class="rb big" data-a="auto:btn:Volume Up|2,241">VOL +</div></div><div class="rgrid c3 "><div class="rb ir" data-a="ir:12,131">PRESET 0 dB</div><div class="rb ir" data-a="ir:12,133">PRESET −20</div><div class="rb ir" data-a="ir:12,134">PRESET −40</div></div><div class="rsec">INPUT</div><div class="rgrid c3 "><div class="rb src" data-a="auto:sel:Source:PHONO|2,195">PHONO</div><div class="rb src" data-a="auto:sel:Source:CD|2,196">CD</div><div class="rb src" data-a="auto:sel:Source:TUNER|2,197">TUNER</div><div class="rb src" data-a="auto:sel:Source:DVD|2,227">DVD</div><div class="rb src" data-a="auto:sel:Source:VDP|2,202">VDP</div><div class="rb src" data-a="auto:sel:Source:TV|2,201">TV</div><div class="rb src" data-a="auto:sel:Source:DBS|2,200">DBS</div><div class="rb src" data-a="auto:sel:Source:V.AUX|2,204">V.AUX</div><div class="rb src" data-a="auto:sel:Source:VCR-1|2,205">VCR-1</div><div class="rb src" data-a="auto:sel:Source:VCR-2|2,206">VCR-2</div><div class="rb src" data-a="auto:sel:Source:CDR/TAPE|2,210">CDR/TAPE</div><div class="rb ir" data-a="ir:2,207">VCR-3</div><div class="rb ir" data-a="ir:2,211">TAPE-2</div><div class="rb ir" data-a="ir:2,216">VIDEO SEL.</div></div><div class="rsec">QUICK</div><div class="rgrid c3 "><div class="rb ir" data-a="ir:2,222">STATUS</div><div class="rb ir" data-a="ir:12,223">DIMMER</div><div class="rb ir" data-a="ir:2,223">ON SCREEN</div></div></div><div class="rpane" data-pane="sound" style="display:none"><div class="rsec">SURROUND MODE</div><div class="rgrid c3 "><div class="rb " data-a="auto:ms:STEREO|12,157">STEREO</div><div class="rb " data-a="auto:ms:DIRECT|12,158">DIRECT</div><div class="rb " data-a="auto:ms:PURE DIRECT|2,106">PURE DIRECT</div><div class="rb ir" data-a="ir:12,168">5/7CH STEREO</div><div class="rb ir" data-a="ir:2,228">DOLBY / DTS</div><div class="rb ir" data-a="ir:2,230">DSP SIM.</div><div class="rb ir" data-a="ir:12,169">2CH PLAY</div><div class="rb ir" data-a="ir:12,170">MULTI CH</div><div class="rb ir" data-a="ir:12,129">DTS SURR.</div></div><div class="rsec">DOLBY · DTS · THX</div><div class="rgrid c3 "><div class="rb ir" data-a="ir:4,145">DOLBY PL</div><div class="rb ir" data-a="ir:4,143">PL II CINEMA</div><div class="rb ir" data-a="ir:4,144">PL II MUSIC</div><div class="rb ir" data-a="ir:4,148">DD EX</div><div class="rb ir" data-a="ir:4,147">DTS ES MTRX</div><div class="rb ir" data-a="ir:4,141">NEO:6 CIN.</div><div class="rb ir" data-a="ir:4,142">NEO:6 MUS.</div><div class="rb ir" data-a="ir:4,149">CINEMA</div><div class="rb ir" data-a="ir:4,150">MUSIC</div><div class="rb ir" data-a="ir:12,139">HOME THX</div><div class="rb ir" data-a="ir:4,138">THX ULTRA2</div><div class="rb ir" data-a="ir:4,139">THX MUSIC</div><div class="rb ir" data-a="ir:4,140">THX SURR EX</div></div><div class="rsec">DSP</div><div class="rgrid c3 "><div class="rb ir" data-a="ir:4,129">WIDE SCREEN</div><div class="rb ir" data-a="ir:4,130">STADIUM</div><div class="rb ir" data-a="ir:4,131">ROCK ARENA</div><div class="rb ir" data-a="ir:4,132">JAZZ CLUB</div><div class="rb ir" data-a="ir:4,133">CLASSIC</div><div class="rb ir" data-a="ir:4,134">MONO MOVIE</div><div class="rb ir" data-a="ir:4,135">MATRIX</div><div class="rb ir" data-a="ir:4,136">VIDEO GAME</div><div class="rb ir" data-a="ir:4,137">VIRTUAL</div></div><div class="rsec">INPUT MODE</div><div class="rgrid c4 "><div class="rb ir" data-a="ir:12,182">MODE</div><div class="rb ir" data-a="ir:4,179">AUTO</div><div class="rb ir" data-a="ir:4,180">PCM</div><div class="rb ir" data-a="ir:4,181">DTS</div><div class="rb ir" data-a="ir:2,220">ANALOG</div><div class="rb ir" data-a="ir:12,181">EXT. IN</div><div class="rb ir" data-a="ir:4,184">EXT. IN 2</div><div class="rb ir" data-a="ir:4,182">RF</div></div><div class="rsec">TONE</div><div class="rgrid c3 "><div class="rb ir" data-a="ir:2,249">TONE DEF. ON</div><div class="rb ir" data-a="ir:2,250">TONE DEF. OFF</div><div class="rb ir" data-a="ir:12,128">BASS −</div><div class="rb ir" data-a="ir:12,183">TREBLE +</div><div class="rb ir" data-a="ir:12,184">TREBLE −</div><div class="rb ir" data-a="ir:2,213">C.EQ ON</div><div class="rb ir" data-a="ir:2,217">C.EQ OFF</div></div></div><div class="rpane" data-pane="menu" style="display:none"><div class="rgrid c3 "><div class="rb ir" data-a="ir:12,160">SETUP</div><div class="rb ir" data-a="ir:2,223">ON SCREEN</div><div class="rb ir" data-a="ir:2,222">STATUS</div></div><div class="dpad">
  <div class="dp up ir" data-a="ir:12,163">▲</div><div class="dp left ir" data-a="ir:12,127">◀</div>
  <div class="dp ok ir" data-a="ir:2,224">ENTER</div><div class="dp right ir" data-a="ir:2,221">▶</div>
  <div class="dp down ir" data-a="ir:12,164">▼</div></div><div class="rgrid c3 "><div class="rb ir" data-a="ir:12,161">SURR. PARAM</div><div class="rb ir" data-a="ir:12,172">AUDIO FUNC.</div><div class="rb ir" data-a="ir:12,173">VIDEO FUNC.</div></div></div><div class="rpane" data-pane="levels" style="display:none"><div class="rgrid c4 "><div class="rb ir" data-a="ir:12,175">CH SELECT</div><div class="rb ir" data-a="ir:12,177">CH −</div><div class="rb ir" data-a="ir:12,176">CH +</div><div class="rb ir" data-a="ir:2,234">TEST TONE</div></div><div class="rsec">CHANNEL LEVEL (IR)</div><div class="lrows"><div class="lrow"><span>FL<em class="lv" data-ch="front left level"></em></span><div class="rb ir" data-a="ir:2,199">−</div><div class="rb ir" data-a="ir:2,194">+</div></div><div class="lrow"><span>FR<em class="lv" data-ch="front right level"></em></span><div class="rb ir" data-a="ir:2,208">−</div><div class="rb ir" data-a="ir:2,203">+</div></div><div class="lrow"><span>C<em class="lv" data-ch="center level"></em></span><div class="rb ir" data-a="ir:2,246">−</div><div class="rb ir" data-a="ir:2,245">+</div></div><div class="lrow"><span>SL<em class="lv" data-ch="surround left level"></em></span><div class="rb ir" data-a="ir:2,244">−</div><div class="rb ir" data-a="ir:2,243">+</div></div><div class="lrow"><span>SR<em class="lv" data-ch="surround right level"></em></span><div class="rb ir" data-a="ir:2,215">−</div><div class="rb ir" data-a="ir:2,214">+</div></div><div class="lrow"><span>SB / SBL<em class="lv" data-ch="surround back level"></em></span><div class="rb ir" data-a="ir:2,235">−</div><div class="rb ir" data-a="ir:2,231">+</div></div><div class="lrow"><span>SBR</span><div class="rb ir" data-a="ir:2,248">−</div><div class="rb ir" data-a="ir:2,247">+</div></div><div class="lrow"><span>SUB<em class="lv" data-ch="subwoofer level"></em></span><div class="rb ir" data-a="ir:2,229">−</div><div class="rb ir" data-a="ir:2,236">+</div></div></div><div class="rsec">SURROUND BACK · SPEAKERS</div><div class="rgrid c3 "><div class="rb ir" data-a="ir:12,130">SB ON/OFF</div><div class="rb ir" data-a="ir:2,251">SB MATRIX</div><div class="rb ir" data-a="ir:2,252">SB NON-MTRX</div><div class="rb ir" data-a="ir:2,253">SB OFF</div><div class="rb ir" data-a="ir:2,237">SPEAKER A/B</div></div></div><div class="rpane" data-pane="tuner" style="display:none"><div class="rgrid c3 "><div class="rb ir" data-a="ir:12,215">BAND</div><div class="rb ir" data-a="ir:12,216">AUTO/MAN.</div><div class="rb ir" data-a="ir:12,204">MEMORY</div><div class="rb ir" data-a="ir:12,218">TUNE −</div><div class="rb ir" data-a="ir:12,217">TUNE +</div><div class="rb ir" data-a="ir:12,205">SHIFT</div><div class="rb ir" data-a="ir:12,213">PRESET −</div><div class="rb ir" data-a="ir:12,214">PRESET +</div><div class="rb " data-a="auto:sel:Source:TUNER|2,197">TUNER IN</div></div><div class="rsec">PRESET BANK</div><div class="rgrid c5 "><div class="rb ir" data-a="ir:12,185">A</div><div class="rb ir" data-a="ir:12,186">B</div><div class="rb ir" data-a="ir:12,187">C</div><div class="rb ir" data-a="ir:12,188">D</div><div class="rb ir" data-a="ir:12,189">E</div></div><div class="rsec">PRESET CHANNEL</div><div class="rgrid c4 "><div class="rb ir" data-a="ir:12,193">1</div><div class="rb ir" data-a="ir:12,194">2</div><div class="rb ir" data-a="ir:12,195">3</div><div class="rb ir" data-a="ir:12,196">4</div><div class="rb ir" data-a="ir:12,197">5</div><div class="rb ir" data-a="ir:12,198">6</div><div class="rb ir" data-a="ir:12,199">7</div><div class="rb ir" data-a="ir:12,200">8</div></div></div><div class="rpane" data-pane="zones" style="display:none"><div class="rgrid c3 "><div class="rb ir" data-a="ir:2,121">MAIN ON</div><div class="rb ir" data-a="ir:2,122">MAIN OFF</div><div class="rb ir" data-a="ir:2,219">MULTI</div><div class="rb ir" data-a="ir:2,93">MULTI ON/OFF</div><div class="rb ir" data-a="ir:12,151">M.PRESET −</div><div class="rb ir" data-a="ir:12,150">M.PRESET +</div></div><div class="rsec">ZONE 2</div><div class="rgrid c3 "><div class="rb ir" data-a="ir:2,123">Z2 ON</div><div class="rb ir" data-a="ir:2,124">Z2 OFF</div><div class="rb ir" data-a="ir:12,142">Z2 VOL −</div><div class="rb ir" data-a="ir:12,141">Z2 VOL +</div><div class="rb ir" data-a="ir:12,135">Z2 0 dB</div><div class="rb ir" data-a="ir:12,136">Z2 −20</div><div class="rb ir" data-a="ir:12,137">Z2 −40</div></div><div class="rgrid c4 mt"><div class="rb ir" data-a="ir:12,144">CD</div><div class="rb ir" data-a="ir:12,145">TUNER</div><div class="rb ir" data-a="ir:12,143">PHONO</div><div class="rb ir" data-a="ir:12,190">DVD</div><div class="rb ir" data-a="ir:12,146">VDP</div><div class="rb ir" data-a="ir:12,155">TV</div><div class="rb ir" data-a="ir:12,138">DBS</div><div class="rb ir" data-a="ir:12,147">V.AUX</div><div class="rb ir" data-a="ir:12,148">VCR-1</div><div class="rb ir" data-a="ir:12,153">VCR-2</div><div class="rb ir" data-a="ir:12,154">VCR-3</div><div class="rb ir" data-a="ir:12,149">TAPE-2</div><div class="rb ir" data-a="ir:12,156">CDR/TAPE</div></div><div class="rsec">ZONE 1 (MULTI) SOURCE</div><div class="rgrid c4 "><div class="rb ir" data-a="ir:2,74">CD</div><div class="rb ir" data-a="ir:2,72">TUNER</div><div class="rb ir" data-a="ir:2,73">PHONO</div><div class="rb ir" data-a="ir:2,78">DVD</div><div class="rb ir" data-a="ir:2,79">VDP</div><div class="rb ir" data-a="ir:2,82">TV</div><div class="rb ir" data-a="ir:2,83">DBS/SAT</div><div class="rb ir" data-a="ir:2,87">V.AUX</div><div class="rb ir" data-a="ir:2,84">VCR-1</div><div class="rb ir" data-a="ir:2,85">VCR-2</div><div class="rb ir" data-a="ir:2,86">VCR-3</div><div class="rb ir" data-a="ir:2,91">TAPE-1</div><div class="rb ir" data-a="ir:2,92">TAPE-2</div></div></div>
      <div class="rnote"><span class="irdot"></span> IR key · white = serial when connected, IR as fallback</div>
    </div>
  </div>`;

  const $ = (id) => document.getElementById(id);

  // ---------- REST helpers ----------
  function path(name) { const e = ent[name.toLowerCase()]; return e ? e.path : null; }
  function post(url) { return fetch(url, { method: "POST" }).catch(() => {}); }
  function act(name, action, q) {
    const p = path(name); if (!p) return;
    post("/" + p + "/" + action + (q ? "?" + q : ""));
  }
  const setNum = (n, v) => act(n, "set", "value=" + encodeURIComponent(v));
  const setSel = (n, v) => act(n, "set", "option=" + encodeURIComponent(v));

  // ---------- Source buttons ----------
  SOURCES.forEach((s) => {
    const b = document.createElement("div"); b.className = "chip"; b.textContent = s; b.dataset.src = s;
    b.onclick = () => setSel("Source", s); $("srcgrid").appendChild(b);
  });

  // ---------- Level sliders ----------
  CHANNELS.forEach(([name, short]) => {
    const row = document.createElement("div"); row.className = "lvl";
    row.innerHTML = `<b>${short}</b><input type="range" min="-12" max="12" step="1" value="0"><span>--</span>`;
    const r = row.querySelector("input"), sp = row.querySelector("span");
    r.oninput = () => (sp.textContent = fmt(+r.value));
    r.onchange = () => setNum(name, r.value);
    row.dataset.name = name.toLowerCase(); $("lvls").appendChild(row);
  });
  function fmt(v) { return (v > 0 ? "+" : "") + v + " dB"; }

  // ---------- Buttons ----------
  $("b_pwr").onclick = () => { const e = ent["power"]; act("Power", e && e.value ? "turn_off" : "turn_on"); };
  $("b_mute").onclick = () => { const e = ent["mute"]; act("Mute", e && e.value ? "turn_off" : "turn_on"); };
  $("b_up").onclick = () => act("Volume Up", "press");
  $("b_dn").onclick = () => act("Volume Down", "press");
  $("b_ref").onclick = () => act("Refresh", "press");
  $("ms").onchange = (e) => setSel("Surround Mode Select", e.target.value);
  function sendCmd() {
    const v = $("cmd").value.trim(); if (!v) return;
    act("Send Command", "set", "value=" + encodeURIComponent(v)); logLine("> " + v, true); $("cmd").value = "";
  }
  $("b_send").onclick = sendCmd;
  $("cmd").onkeydown = (e) => { if (e.key === "Enter") sendCmd(); };

  function logLine(t, tx) {
    const d = document.createElement("div"); if (tx) d.className = "tx"; d.textContent = t;
    const l = $("log"); l.appendChild(d); while (l.children.length > 60) l.removeChild(l.firstChild); l.scrollTop = l.scrollHeight;
  }

  // ---------- Knob ----------
  let vol = VMIN, dragging = false, pending = null, timer = null;
  function drawKnob(v) {
    const f = (v - VMIN) / (VMAX - VMIN);
    $("ind").style.transform = "rotate(" + (-135 + f * 270) + "deg)";
    $("arc").setAttribute("stroke-dasharray", (386 * f).toFixed(1) + " 515");
    $("d_vol").textContent = v.toFixed(0) + " dB";
  }
  function queueVol(v) {
    v = Math.round(Math.max(VMIN, Math.min(VMAX, v))); vol = v; drawKnob(v); pending = v;
    clearTimeout(timer); timer = setTimeout(() => { if (pending !== null) { setNum("Volume", pending); pending = null; } }, 220);
  }
  const knob = $("knob");
  let startY = 0, startV = 0;
  knob.addEventListener("pointerdown", (e) => { dragging = true; startY = e.clientY; startV = vol; knob.setPointerCapture(e.pointerId); knob.style.cursor = "grabbing"; });
  knob.addEventListener("pointermove", (e) => { if (!dragging) return; queueVol(startV + (startY - e.clientY) / 4); });
  const end = () => { dragging = false; knob.style.cursor = "grab"; };
  knob.addEventListener("pointerup", end); knob.addEventListener("pointercancel", end);
  knob.addEventListener("wheel", (e) => { e.preventDefault(); queueVol(vol + (e.deltaY < 0 ? 1 : -1)); }, { passive: false });

  // ---------- State rendering ----------
  function render() {
    renderRemote();
    const p = ent["power"], m = ent["mute"], src = ent["source"], ms = ent["surround mode select"], msr = ent["surround mode"], v = ent["volume"];
    const on = !!(p && p.value);
    $("vfd").classList.toggle("off", !on);
    $("b_pwr").classList.toggle("on", on); $("b_pwr").classList.toggle("offst", !on);
    $("f_pwr").classList.toggle("on", on);
    const muted = !!(m && m.value);
    $("b_mute").classList.toggle("on", muted); $("f_mute").classList.toggle("on", muted);
    if (src && src.value) {
      $("d_src").textContent = on ? src.value : "STANDBY";
      document.querySelectorAll("#srcgrid .chip").forEach((b) => b.classList.toggle("sel", b.dataset.src === src.value));
    } else if (!on) $("d_src").textContent = "STANDBY";
    if (msr) $("d_ms").textContent = on ? (msr.value || msr.state || "") : "";
    if (ms && ms.options && $("ms").options.length !== ms.options.length) {
      $("ms").innerHTML = ms.options.map((o) => `<option>${o}</option>`).join("");
    }
    if (ms && ms.value) $("ms").value = ms.value;
    if (v && !dragging && pending === null && typeof v.value === "number") { vol = v.value; drawKnob(vol); }
    document.querySelectorAll("#lvls .lvl").forEach((row) => {
      const e = ent[row.dataset.name]; if (!e || typeof e.value !== "number") return;
      const r = row.querySelector("input"); if (document.activeElement !== r) { r.value = e.value; row.querySelector("span").textContent = fmt(e.value); }
    });
  }

  // ---------- Remote page ----------
  function flash(el) { el.classList.add("hit"); setTimeout(() => el.classList.remove("hit"), 140); }
  function irLed() { const l = $("r_led"); l.classList.add("tx"); setTimeout(() => l.classList.remove("tx"), 160); }
  let lastRxAt = 0;
  const serialAlive = () => Date.now() - lastRxAt < 70000;
  let rfT = null;
  function sendIr(code) { act("IR Send", "set", "value=" + encodeURIComponent(code)); irLed(); if (serialAlive()) { clearTimeout(rfT); rfT = setTimeout(() => act("Refresh", "press"), 1500); } }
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
    const msv = live && on && ms ? String(ms.value || ms.state || "").toUpperCase() : "";
    document.querySelectorAll('#page_remote [data-pane="sound"] .rb, #page_remote [data-pane="main"] .rb').forEach((b) => {
      if (b.classList.contains("src")) return;
      const lab = b.textContent.trim().toUpperCase(), alts = MS_MATCH[lab] || [lab];
      b.classList.toggle("sel", !!msv && alts.includes(msv));
    });
    document.querySelectorAll("#page_remote .pwr-on").forEach((b) => b.classList.toggle("on", live && on));
    document.querySelectorAll("#page_remote .pwr-off").forEach((b) => b.classList.toggle("on", live && !on));
    document.querySelectorAll("#page_remote .lv").forEach((el) => {
      const e = ent[el.dataset.ch];
      el.textContent = live && e && typeof e.value === "number" ? (e.value > 0 ? "+" : "") + e.value.toFixed(0) + " dB" : "";
    });
    $("r_flags").textContent = !live ? "SERIAL OFF" : [on ? "ON" : "STBY", m && m.value ? "MUTE" : ""].filter(Boolean).join(" · ");
  }
  const MS_MATCH = { "5/7CH STEREO": ["5CH STEREO", "7CH STEREO"], "DOLBY / DTS": ["DOLBY DIGITAL", "DTS SURROUND"], "DTS SURR.": ["DTS SURROUND"],
    "STADIUM": ["SUPER STADIUM"], "CLASSIC": ["CLASSIC CONCERT"], "DOLBY PL": ["DOLBY PRO LOGIC", "DOLBY PL"], "DSP SIM.": [] };
  setInterval(renderRemote, 5000);

  function route() {
    const r = location.hash === "#remote";
    $("page_face").style.display = r ? "none" : "";
    $("page_remote").style.display = r ? "" : "none";
    document.title = r ? "AVR-3803 Remote" : "Denon AVR-3803";
  }
  window.addEventListener("hashchange", route); route();

  // ---------- Event stream ----------
  function idToPath(id) {
    if (id.indexOf("/") >= 0) return id.split("/").map(encodeURIComponent).join("/");
    const i = id.indexOf("-"); return id.slice(0, i) + "/" + id.slice(i + 1);
  }
  let lastRx = null;
  function connect() {
    const es = new EventSource("/events");
    es.addEventListener("open", () => $("live").classList.add("live"));
    es.addEventListener("error", () => $("live").classList.remove("live"));
    es.addEventListener("state", (ev) => {
      let d; try { d = JSON.parse(ev.data); } catch (x) { return; }
      if (!d.id) return;
      const name = (d.name || d.id.split(/[-/]/).slice(1).join(" ").replace(/_/g, " ")).toLowerCase();
      const e = ent[name] || (ent[name] = {});
      e.path = idToPath(d.id);
      e.value = d.value; e.state = d.state;
      if (/number/.test(d.id)) { let nv = parseFloat(d.value); if (isNaN(nv)) { const m = String(d.state || "").match(/-?\d+(\.\d+)?/); if (m) nv = +m[0]; } if (!isNaN(nv)) e.value = nv; }
      if (d.option) e.options = d.option;
      if (name === "last rx" && d.state && d.state !== "unknown") { lastRxAt = Date.now(); $("f_dig").classList.add("on"); clearTimeout(window.__rxT); window.__rxT = setTimeout(() => $("f_dig").classList.remove("on"), 70000); if (d.state !== lastRx) { lastRx = d.state; logLine(d.state); } }
      render();
    });
  }
  drawKnob(VMIN);
  connect();
})();
