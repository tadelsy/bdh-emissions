/* =====================================================================
   Illustrations, drawn as layered SVG so they can animate.
   Palette: periwinkle + butter yellow, ink outlines (from the art brief).
     BDH_ART.heater(on)            on = false | true
     BDH_ART.fan(stage)            stage = 1 (still) … 3 (full wind), decimals morph
     BDH_ART.aircon(stage)         same
     BDH_ART.campus(lit)           lit = 0 … 1 share of windows lit
   Works in the browser (window.BDH_ART) and in Node (export script).
   ===================================================================== */
(function (root) {
  const INK = "#23203A", CREAM = "#FFFBEA", PERI = "#B9BDF0", PERI_L = "#DCDFFA",
        PERI_D = "#4B4C9E", NIGHT = "#2E2A5C", WIN_OFF = "#17142F",
        BUTTER = "#FFF3A6", AMBER = "#FFC34D", TASSEL = "#FF9A3C", TASSEL2 = "#FFC857";
  let uidN = 0;
  const uid = p => p + (++uidN);
  const svg = (vb, body, label) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="${label}" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;
  const lerp = (a, b, t) => a + (b - a) * t;

  /* ---------- tassel: two strands, morphs between 3 stages ---------- */
  function tassel(hub, stages, s) {
    s = Math.max(1, Math.min(3, s));
    const i = Math.min(1, Math.floor(s - 1)), t = s - 1 - i;
    const strand = k => {
      const a = stages[i][k], b = stages[i + 1][k];
      const p = a.map((v, j) => lerp(v, b[j], t).toFixed(1));
      return `M${hub[0]} ${hub[1]} C${p[0]} ${p[1]} ${p[2]} ${p[3]} ${p[4]} ${p[5]}`;
    };
    return `<g class="tassel" fill="none">
      <path class="tA" d="${strand(0)}" stroke="${INK}" stroke-width="10"/><path class="tA" d="${strand(0)}" stroke="${TASSEL}" stroke-width="6"/>
      <path class="tB" d="${strand(1)}" stroke="${INK}" stroke-width="9"/><path class="tB" d="${strand(1)}" stroke="${TASSEL2}" stroke-width="5"/>
      <circle cx="${hub[0]}" cy="${hub[1]}" r="6" fill="${TASSEL}" stroke="${INK}" stroke-width="2.5"/></g>`;
  }
  const FAN_HUB = [120, 116];
  const FAN_STAGES = [
    [[118, 138, 126, 156, 114, 180], [124, 140, 134, 158, 128, 176]],
    [[96, 124, 78, 104, 48, 132], [100, 132, 80, 138, 54, 152]],
    [[82, 98, 40, 132, 0, 96], [84, 122, 44, 94, 4, 122]]
  ];
  const AC_HUB = [178, 170];
  const AC_STAGES = [
    [[175, 184, 182, 194, 172, 208], [181, 184, 188, 194, 184, 206]],
    [[158, 182, 132, 174, 112, 196], [160, 188, 138, 192, 118, 208]],
    [[146, 160, 100, 188, 56, 158], [150, 178, 104, 160, 60, 184]]
  ];

  /* ---------- 1. kerosene heater ---------- */
  function heater(on) {
    const g = uid("hg"), f = uid("hf");
    const aura = on ? `<defs>
        <radialGradient id="${g}"><stop offset="0" stop-color="${AMBER}" stop-opacity=".85"/><stop offset=".45" stop-color="${BUTTER}" stop-opacity=".7"/><stop offset="1" stop-color="${BUTTER}" stop-opacity="0"/></radialGradient>
        <radialGradient id="${f}" cx=".5" cy=".6"><stop offset="0" stop-color="#FFF7D0"/><stop offset=".55" stop-color="${AMBER}"/><stop offset="1" stop-color="#F29A2E"/></radialGradient></defs>
      <circle class="aura" cx="150" cy="200" r="150" fill="url(#${g})"/>
      <g class="heatwaves" fill="none" stroke="${AMBER}" stroke-width="4"><path d="M118 70 q-8 -12 0 -24 t0 -24"/><path d="M150 62 q-8 -12 0 -24 t0 -24"/><path d="M182 70 q-8 -12 0 -24 t0 -24"/></g>` : "";
    const flame = on ? `url(#${f})` : "#E4E3F3";
    const body = `${aura}
      <g stroke="${INK}" stroke-width="3">
        <path d="M92 130 L92 92 Q92 66 118 66 L182 66 Q208 66 208 92 L208 130" fill="none" stroke-width="6"/>
        <rect x="128" y="58" width="44" height="14" rx="7" fill="${PERI}"/>
        <rect x="70" y="124" width="160" height="26" rx="9" fill="${PERI_D}"/>
        <ellipse cx="150" cy="128" rx="64" ry="7" fill="${NIGHT}"/>
        <rect x="80" y="150" width="140" height="124" fill="${on ? "#FFF6D8" : CREAM}"/>
        <rect x="120" y="178" width="60" height="58" rx="8" fill="${flame}"/>
        ${on ? `<path d="M150 228 q-14 -12 -6 -30 q4 10 8 4 q2 -14 10 -20 q-2 16 6 24 q4 12 -18 22z" fill="#FFF7D0" stroke="none" opacity=".9"/>` : ""}
        <g stroke-width="5" fill="none"><path d="M86 150 V274"/><path d="M108 150 V274"/><path d="M130 150 V274"/><path d="M170 150 V274"/><path d="M192 150 V274"/><path d="M214 150 V274"/></g>
        <path d="M80 160 H220 M80 266 H220" stroke-width="2.5" fill="none"/>
        <rect x="74" y="270" width="152" height="56" rx="10" fill="${CREAM}"/>
        <rect x="112" y="280" width="52" height="18" rx="4" fill="#fff"/>
        <path d="M152 283 V295" stroke="#E0533D" stroke-width="3"/>
        <circle cx="112" cy="310" r="6" fill="#fff"/><circle cx="128" cy="310" r="6" fill="#fff"/>
        <circle cx="152" cy="310" r="10" fill="${PERI_D}"/>
        <rect x="172" y="300" width="9" height="18" rx="2" fill="#E0533D"/>
        <rect x="60" y="326" width="180" height="22" rx="11" fill="${PERI}"/>
        <rect x="52" y="344" width="196" height="18" rx="9" fill="${NIGHT}"/>
      </g>
      <g fill="#fff" opacity=".5"><rect x="86" y="164" width="6" height="96" rx="3"/></g>`;
    return svg("0 0 300 372", body, on ? "Kerosene heater, switched on, glowing" : "Kerosene heater, switched off");
  }

  /* ---------- 2a. box fan ---------- */
  function fan(stage) {
    let spokes = "";
    for (let i = 0; i < 18; i++) {
      const a = i / 18 * Math.PI * 2, b = a + .35;
      spokes += `<path d="M${120 + 14 * Math.cos(a)} ${116 + 14 * Math.sin(a)} Q${120 + 50 * Math.cos(b)} ${116 + 50 * Math.sin(b)} ${120 + 80 * Math.cos(a + .15)} ${116 + 80 * Math.sin(a + .15)}"/>`;
    }
    const body = `
      <g stroke="${INK}" stroke-width="3">
        <path d="M92 30 Q124 6 166 26" fill="none" stroke-width="6"/>
        <rect x="64" y="196" width="34" height="16" rx="8" fill="${PERI_D}"/><rect x="172" y="196" width="34" height="16" rx="8" fill="${PERI_D}"/>
        <circle cx="146" cy="116" r="94" fill="${PERI}"/>
        <path d="M120 22 L146 22 M120 210 L146 210" stroke-width="3"/>
        <circle cx="120" cy="116" r="94" fill="${CREAM}"/>
        <circle cx="120" cy="116" r="82" fill="${PERI_L}"/>
        <g fill="none" stroke-width="2.5">${spokes}</g>
        <circle cx="120" cy="116" r="82" fill="none" stroke-width="3"/>
        <circle cx="120" cy="116" r="14" fill="${PERI_D}"/>
      </g>
      ${tassel(FAN_HUB, FAN_STAGES, stage)}`;
    return svg("-10 0 260 220", body, "Box fan with a tassel blowing in the wind");
  }

  /* ---------- 2b. window air conditioner ---------- */
  function aircon(stage) {
    let vents = "", grille = "";
    for (let x = 74; x <= 100; x += 6) vents += `<path d="M${x} 74 V166"/>`;
    for (let y = 78; y <= 162; y += 10) grille += `<path d="M112 ${y} H244"/>`;
    const body = `
      <g stroke="${INK}" stroke-width="3">
        <path d="M60 60 L100 34 L314 34 L280 60 Z" fill="${PERI_L}"/>
        <path d="M280 60 L314 34 L314 156 L280 182 Z" fill="${PERI}"/>
        <rect x="60" y="60" width="220" height="122" rx="5" fill="${CREAM}"/>
        <g fill="none" stroke-width="2">${vents}</g>
        <rect x="108" y="70" width="140" height="100" rx="4" fill="${PERI_L}"/>
        <g fill="none" stroke-width="2.5">${grille}</g>
        <circle cx="264" cy="98" r="10" fill="#fff"/><path d="M264 98 L270 92" stroke-width="2.5"/>
        <circle cx="264" cy="138" r="10" fill="#fff"/><path d="M264 138 L258 132" stroke-width="2.5"/>
      </g>
      ${tassel(AC_HUB, AC_STAGES, stage)}`;
    return svg("30 20 300 200", body, "Window air conditioner with a tassel blowing in the wind");
  }

  /* ---------- 3. campus row, left to right ---------- */
  function campus(lit) {
    const wins = [];
    const W = (x, y, w, h, arch) => wins.push({ x, y, w, h, arch });
    // building windows
    W(70, 170, 12, 30, 1); W(92, 170, 12, 30, 1); W(70, 214, 12, 24, 1); W(92, 214, 12, 24, 1);
    for (let r = 0; r < 2; r++) [166, 196, 226, 280, 310, 340].forEach(x => W(x, 166 + r * 40, 16, 20));
    W(422, 176, 14, 34, 1); W(514, 176, 14, 34, 1);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) W(618 + c * 34, 140 + r * 28, 16, 20);
    W(700, 92, 20, 18, 1);
    for (let r = 0; r < 2; r++) [872, 896, 956, 980].forEach(x => W(x, 178 + r * 28, 14, 18));
    // deterministic lighting order
    let sd = 11; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
    const order = wins.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    const rank = []; order.forEach((w, k) => rank[w] = k);
    const nLit = Math.round(Math.max(0, Math.min(1, lit)) * wins.length);
    const glow = uid("cg");
    const winSvg = wins.map((w, i) => {
      const on = rank[i] < nLit;
      const d = w.arch
        ? `M${w.x} ${w.y + w.h} V${w.y + w.w / 2} A${w.w / 2} ${w.w / 2} 0 0 1 ${w.x + w.w} ${w.y + w.w / 2} V${w.y + w.h} Z`
        : `M${w.x} ${w.y} h${w.w} v${w.h} h${-w.w} Z`;
      return `<path class="win${on ? " on" : ""}" data-rank="${rank[i]}" d="${d}" fill="${on ? BUTTER : WIN_OFF}"${on ? ` filter="url(#${glow})"` : ""}/>`;
    }).join("");
    const tree = x => `<path d="M${x} 250 V206 M${x} 222 L${x - 14} 208 M${x} 214 L${x + 14} 198 M${x} 232 L${x + 12} 220" stroke="${NIGHT}" stroke-width="3" fill="none"/>`;
    const body = `<defs><filter id="${glow}" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
      <g fill="${NIGHT}">
        <!-- 1 chapel + spire -->
        <rect x="56" y="150" width="62" height="100"/><path d="M52 152 L87 64 L122 152 Z"/><rect x="85" y="34" width="4" height="34"/><path d="M80 44 H94" stroke="${NIGHT}" stroke-width="3"/>
        <!-- 2 long gabled hall -->
        <rect x="150" y="150" width="210" height="100"/><path d="M144 152 L255 104 L366 152 Z"/>
        <!-- 3 temple front -->
        <rect x="402" y="146" width="146" height="104"/><path d="M392 148 L475 96 L558 148 Z"/><rect x="396" y="146" width="158" height="8"/>
        <!-- 4 big hall + cupola -->
        <rect x="600" y="124" width="220" height="126"/><rect x="594" y="118" width="232" height="10"/>
        <rect x="688" y="84" width="44" height="36"/><path d="M684 86 Q710 50 736 86 Z"/><rect x="708" y="40" width="4" height="22"/>
        <!-- 5 gabled house -->
        <rect x="862" y="162" width="140" height="88"/><path d="M852 164 L932 112 L1012 164 Z"/><rect x="972" y="118" width="16" height="34"/>
      </g>
      <g fill="none" stroke="${PERI}" stroke-width="2">
        <path d="M56 160 H118 M56 244 H118"/><path d="M68 152 L87 98 L106 152"/>
        <path d="M150 158 H360 M150 196 H360 M150 244 H244 M266 244 H360"/><path d="M164 152 L255 112 L346 152"/>
        <path d="M410 154 L475 112 L540 154"/><circle cx="475" cy="132" r="9"/>
        <path d="M410 160 V244 M446 160 V244 M504 160 V244 M540 160 V244" stroke-width="3"/>
        <path d="M402 244 H454 M496 244 H548"/>
        <path d="M600 134 H820 M600 244 H702 M722 244 H820 M610 128 V244 M810 128 V244"/><path d="M694 86 Q710 62 726 86"/>
        <path d="M862 170 H1002"/><path d="M866 164 L932 122 L998 164"/>
      </g>
      <!-- temple door with scroll brackets -->
      <g stroke="${PERI}" stroke-width="2" fill="none"><rect x="462" y="214" width="26" height="36" fill="${WIN_OFF}"/><path d="M458 210 q-6 6 0 14 M492 210 q6 6 0 14"/><path d="M456 208 H494"/></g>
      <rect x="244" y="220" width="22" height="30" fill="${WIN_OFF}"/><rect x="702" y="226" width="20" height="24" fill="${WIN_OFF}"/><rect x="926" y="222" width="18" height="28" fill="${WIN_OFF}"/>
      ${winSvg}
      ${tree(32)}${tree(134)}${tree(380)}${tree(578)}${tree(840)}${tree(1030)}
      <path class="ground" d="M-4000 250 H5000" stroke="${PERI}" stroke-width="3" fill="none"/>`;
    return svg("0 20 1060 236", body, `Row of five Brown campus buildings, ${Math.round(lit * 100)}% of windows lit`);
  }

  /* ---------- 4. solar array: panels light up in order, left to right ---------- */
  function solar(lit) {
    const panels = [];
    // back row (smaller, higher) and front row; ranked by column so light sweeps left to right
    const rows = [{ y: 40, w: 128, h: 46, x0: 70, dx: 160 }, { y: 104, w: 138, h: 52, x0: 46, dx: 168 }, { y: 176, w: 148, h: 58, x0: 22, dx: 176 }];
    rows.forEach((r, ri) => { for (let c = 0; c < 4; c++) panels.push({ x: r.x0 + c * r.dx, y: r.y, w: r.w, h: r.h, legs: 260, rank: c * 3 + ri }); });
    const n = Math.round(Math.max(0, Math.min(1, lit)) * panels.length);
    const sk = 16; // tilt
    const one = q => {
      const on = q.rank < n;
      const pts = `${q.x + sk},${q.y} ${q.x + q.w + sk},${q.y} ${q.x + q.w},${q.y + q.h} ${q.x},${q.y + q.h}`;
      let grid = "";
      for (let i = 1; i < 4; i++) { const t = i / 4; grid += `M${q.x + sk + q.w * t} ${q.y} L${q.x + q.w * t} ${q.y + q.h} `; }
      grid += `M${q.x + sk / 2} ${q.y + q.h / 2} H${q.x + q.w + sk / 2}`;
      const lx1 = q.x + q.w * .22, lx2 = q.x + q.w * .78, ly = q.y + q.h;
      return `<g class="pnl${on ? "" : " off"}" data-rank="${q.rank}">
        <path d="M${lx1} ${ly} V${q.legs} M${lx2} ${ly} V${q.legs}" stroke="${NIGHT}" stroke-width="4" fill="none"/>
        <polygon class="face" points="${pts}" fill="${on ? BUTTER : PERI_D}" stroke="${INK}" stroke-width="3"/>
        <path d="${grid}" stroke="${on ? AMBER : PERI}" stroke-width="1.6" fill="none" class="cells"/></g>`;
    };
    const body = `${panels.map(one).join("")}`;
    return svg("0 20 740 246", body, `Rows of solar panels, ${Math.round(lit * 100)}% lit`);
  }

  const api = { heater, fan, aircon, campus, solar, colors: { INK, CREAM, PERI, PERI_L, PERI_D, NIGHT, BUTTER, AMBER, TASSEL } };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.BDH_ART = api;
})(typeof window !== "undefined" ? window : globalThis);
