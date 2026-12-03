{
/* ======================================================================
   Powering Brown — scroll logic, charts and lightning.
   Data: data.js   Art: art.js
   ====================================================================== */
const D = window.BDH_DATA, A = window.BDH_ART, NS = "http://www.w3.org/2000/svg";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const C = x => Math.max(0, Math.min(1, x));
const fmt = n => Math.round(n).toLocaleString("en-US");
const kfmt = n => n >= 1000 ? (+(n / 1000).toFixed(1)) + "k" : String(n);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const niceMax = v => { v *= 1.08; const p = 10 ** Math.floor(Math.log10(v)); return Math.ceil(v / p * 2) / 2 * p; };
const narrow = () => innerWidth < 600;
if (!D.placeholder) $("#tag").remove();
const totals = D.years.map((_, i) => D.electricity[i] + D.gas[i]);
const G = D.goal, PCT = Math.round(C(G.progress) * 100);

/* ---------------- campus windows + solar panels light up as you scroll ---------------- */
const heroArt = $("#artHero"), finalArt = $("#artFinal");
heroArt.innerHTML = A.campus(1);   // drawn fully lit once; CSS dims the ones marked .off
finalArt.innerHTML = A.solar(1);
function setLit(el, sel, f) {
  const items = el.querySelectorAll(sel), n = Math.round(C(f) * items.length);
  if (el._n === n) return;
  el._n = n;
  items.forEach(w => w.classList.toggle("off", +w.dataset.rank >= n));
}
const stage3 = f => f < .1 ? 0 : f < .4 ? 1 / 3 : f < .7 ? 2 / 3 : 1; // three steps of light

/* ---------------- chart helper ---------------- */
function chart(svg, draw) {
  let W = 0, H = 0;
  const ro = new ResizeObserver(() => { const w = svg.clientWidth, h = svg.clientHeight; if (w && h && (w !== W || h !== H)) { W = w; H = h; draw(w, h); } });
  ro.observe(svg);
  return ro;
}
const yTicks = (max, y, m, W) => [0, max / 2, max].map(v =>
  (v ? `<line class="grid" x1="${m.l}" x2="${W - m.r}" y1="${y(v)}" y2="${y(v)}"/>` : "") + `<text class="tick" x="${m.l - 8}" y="${y(v) + 4}" text-anchor="end">${kfmt(v)}</text>`).join("");
/* black x and y axis lines: always appended last so nothing sits on top of them */
const axes = (m, W, H) => `<g class="axes"><line class="ax" x1="${m.l}" x2="${W - m.r}" y1="${H - m.b}" y2="${H - m.b}"/><line class="ax" x1="${m.l}" x2="${m.l}" y1="${m.t}" y2="${H - m.b}"/></g>`;

/* ---------------- 1. sources ---------------- */
const src = $("#src");
const srcRO = chart(src, (W, H) => {
  const m = { t: 40, r: 24, b: 34, l: 52 }, n = D.years.length;
  const max = niceMax(Math.max(...totals));
  const x = i => m.l + (W - m.l - m.r) * i / (n - 1), y = v => H - m.b - (H - m.t - m.b) * v / max;
  const gasD = `M${D.gas.map((v, i) => x(i) + " " + y(v)).join(" L")} L${x(n - 1)} ${y(0)} L${x(0)} ${y(0)} Z`;
  const elecD = `M${totals.map((v, i) => x(i) + " " + y(v)).join(" L")} L${D.gas.map((v, i) => x(n - 1 - i) + " " + y(D.gas[n - 1 - i])).join(" L")} Z`;
  const lineD = "M" + totals.map((v, i) => x(i) + " " + y(v)).join(" L");
  const every = narrow() ? 5 : 2, mid = Math.floor(n / 2);
  const years = D.years.map((yr, i) => i % every === 0 || i === n - 1 ? `<text class="tick" x="${x(i)}" y="${H - m.b + 20}" text-anchor="middle">${yr}</text>` : "").join("");
  const hits = D.years.map((yr, i) => `<rect class="hit${i % 2 ? " alt" : ""}" x="${Math.max(m.l, x(i) - (W - m.l - m.r) / (n - 1) / 2)}" y="${m.t}" width="${(W - m.l - m.r) / (n - 1) / (i === 0 || i === n - 1 ? 2 : 1)}" height="${H - m.t - m.b}" data-tip="<b>${yr}</b> · total ${fmt(totals[i])} · gas ${fmt(D.gas[i])} · electricity ${fmt(D.electricity[i])}"/>`).join("");
  // heating demand bars
  const hn = D.hdd.length, hmax = niceMax(Math.max(...D.hdd)), bw = (W - m.l - m.r) / hn;
  const hy = v => H - m.b - (H - m.t - m.b) * v / hmax;
  const pk = D.hdd.indexOf(Math.max(...D.hdd));
  const hbars = D.hdd.map((v, i) => `<rect class="hbar${i === pk ? " peak" : ""}" x="${m.l + i * bw + bw * .18}" y="${hy(v)}" width="${bw * .64}" height="${hy(0) - hy(v)}" data-tip="<b>Winter ${esc(D.winters[i])}</b> · ${fmt(v)} heating degree days"/>`).join("");
  const hlabels = D.winters.map((w, i) => !narrow() || i % 3 === 0 || i === hn - 1 ? `<text class="tick" x="${m.l + i * bw + bw / 2}" y="${H - m.b + 20}" text-anchor="middle">${esc(w)}</text>` : "").join("");
  const px = m.l + pk * bw + bw / 2, anchor = pk > hn * .6 ? "end" : "start";
  src.innerHTML = `
    <g class="lyr lyr-em">${hits}${yTicks(max, y, m, W)}
      <path class="area gas" d="${gasD}"/><path class="area elec" d="${elecD}"/>
      <text class="lbl" x="${x(mid)}" y="${y(D.gas[mid] / 2)}" text-anchor="middle">Natural gas</text>
      <text class="lbl" x="${x(mid)}" y="${y(D.gas[mid] + D.electricity[mid] / 2) + 5}" text-anchor="middle">Electricity</text>
      <path class="yline-o draw" pathLength="1" d="${lineD}"/><path class="yline draw" pathLength="1" d="${lineD}"/>
      <circle class="dot end" cx="${x(n - 1)}" cy="${y(totals[n - 1])}" r="7"/>
      ${years}${axes(m, W, H)}</g>
    <g class="lyr lyr-hdd">${yTicks(hmax, hy, m, W)}${hbars}${hlabels}
      <text class="lbl" x="${px + (anchor === "end" ? -bw * .4 : bw * .4)}" y="${hy(D.hdd[pk]) - 12}" text-anchor="${anchor}">Most heating in ${hn} winters</text>${axes(m, W, H)}</g>`;
});
function sourcesStep(i) {
  src.dataset.step = i;
  $("#srcUnit").textContent = i === 3 ? "Heating degree days per winter" : "Metric tons of CO₂e per year";
}

/* ---------------- 2. impact ---------------- */
const imp = $("#imp"), y0 = D.years[0], yN = D.years[D.years.length - 1];
const drop = Math.round((1 - totals[totals.length - 1] / totals[0]) * 100);
$("#impText").textContent = drop >= 0
  ? `Total emissions fell about ${drop}% between ${y0} and ${yN}, mostly because of cleaner electricity.`
  : `Total emissions rose about ${-drop}% between ${y0} and ${yN}.`;
$("#impGoalText").textContent = `To reach ${G.targetLabel.toLowerCase()} by ${G.targetYear}, that line has to keep falling, all the way to zero.`;
chart(imp, (W, H) => {
  const m = { t: 30, r: 120, b: 34, l: 56 }, max = niceMax(Math.max(...totals));
  const x = yr => m.l + (W - m.l - m.r) * (yr - y0) / (G.targetYear - y0), y = v => H - m.b - (H - m.t - m.b) * v / max;
  const lineD = "M" + totals.map((v, i) => x(D.years[i]) + " " + y(v)).join(" L");
  const lx = x(yN), ly = y(totals[totals.length - 1]);
  const ticks = [];
  for (let yr = y0; yr <= G.targetYear; yr += 5) ticks.push(`<text class="tick" x="${x(yr)}" y="${H - m.b + 20}" text-anchor="middle">${yr}</text>`);
  const bw = x(y0 + 1) - x(y0);
  const hits = D.years.map((yr, i) => `<rect class="hit${i % 2 ? " alt" : ""}" x="${Math.max(m.l, x(yr) - bw / 2)}" y="${m.t}" width="${i === 0 ? bw / 2 : bw}" height="${H - m.t - m.b}" data-tip="<b>${yr}</b> · ${fmt(totals[i])} MTCO₂e"/>`).join("");
  imp.innerHTML = `${hits}${yTicks(max, y, m, W)}${axes(m, W, H)}${ticks.join("")}
    <g class="proj"><path class="proj-line" d="M${lx} ${ly} L${x(G.targetYear)} ${y(0)}"/>
      <circle class="target" cx="${x(G.targetYear)}" cy="${y(0)}" r="10"/>
      <text class="lbl" x="${x(G.targetYear) - 4}" y="${y(0) - 30}" text-anchor="start">${esc(G.targetLabel)} by ${G.targetYear}</text></g>
    <path class="yline-o draw main" pathLength="1" d="${lineD}"/><path class="yline draw main" pathLength="1" d="${lineD}"/>
    <circle class="dot end" cx="${lx}" cy="${ly}" r="7"/>
    <g class="ann"><text class="lbl" x="${lx + 14}" y="${ly - 14}">${drop >= 0 ? "−" : "+"}${Math.abs(drop)}% since ${y0}</text></g>`;
});
function impactStep(i) { imp.dataset.step = i; }

/* ---------------- 3. peers ---------------- */
let measure = "perStudent";
function renderPeers() {
  const rows = [...D.peers].sort((a, b) => b[measure] - a[measure]), max = Math.max(...rows.map(r => r[measure]));
  const val = v => measure === "perStudent" ? v.toFixed(1) : fmt(v);
  $("#peers").innerHTML = rows.map((r, i) => `<div class="row${r.school === "Brown" ? " brown" : ""}">
      <span>${esc(r.school)}</span><span class="track" style="--w:${(r[measure] / max * 88).toFixed(1)}%"><span class="fill"></span><span class="v">${val(r[measure])}</span></span></div>`).join("");
  $("#peerUnit").textContent = measure === "perStudent" ? "Metric tons of CO₂e per student" : "Total metric tons of CO₂e per year";
  requestAnimationFrame(() => requestAnimationFrame(() => $("#peers").classList.add("grown")));
}
$$(".toggle button").forEach(b => b.addEventListener("click", () => {
  measure = b.dataset.m;
  $$(".toggle button").forEach(o => o.setAttribute("aria-pressed", o === b));
  $("#peers").classList.remove("grown");
  renderPeers();
}));
let peersSeen = false;
new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting && !peersSeen) { peersSeen = true; renderPeers(); }
}), { threshold: .6 }).observe($("#peerBlock"));
$("#peers").innerHTML = "";

/* ---------------- 4. strategy ---------------- */
const sol = $("#sol");
chart(sol, (W, H) => {
  const m = { t: 34, r: 16, b: 34, l: 52 }, n = D.solarMWh.length, max = niceMax(Math.max(...D.solarMWh));
  const bw = (W - m.l - m.r) / n, y = v => H - m.b - (H - m.t - m.b) * v / max;
  const pk = D.solarMWh.indexOf(Math.max(...D.solarMWh));
  sol.innerHTML = yTicks(max, y, m, W) + D.solarMWh.map((v, i) =>
    `<rect class="sbar${i === pk ? " peak" : ""}" style="transition-delay:${i * 45}ms" x="${m.l + i * bw + bw * .16}" y="${y(v)}" width="${bw * .68}" height="${y(0) - y(v)}" rx="3" data-tip="<b>${esc(D.solarMonths[i])}</b> · ${fmt(v)} MWh"/>
     <text class="tick" x="${m.l + i * bw + bw / 2}" y="${H - m.b + 20}" text-anchor="middle">${esc(narrow() ? D.solarMonths[i][0] : D.solarMonths[i])}</text>`).join("") +
    `<text class="lbl" x="${m.l + pk * bw + bw / 2}" y="${y(D.solarMWh[pk]) - 12}" text-anchor="middle">${esc(D.solarMonths[pk])} peak</text>` + axes(m, W, H);
});
$("#mBase").textContent = `Baseline (${G.baselineYear})`;
$("#mTarget").textContent = `${G.targetLabel} (${G.targetYear})`;
$("#mPct").textContent = `${PCT}% of the way`;
$("#finalCap").textContent = `${PCT}% of panels lit: ${PCT}% of the way from Brown’s ${G.baselineYear} baseline to ${G.targetLabel.toLowerCase()}.`;
/* each block starts its animation once when it scrolls into view */
const stratIO = new IntersectionObserver((es, io) => es.forEach(e => {
  if (!e.isIntersecting) return;
  if (e.target.id === "blkSolar") sol.classList.add("grown");
  if (e.target.id === "blkMeter") $("#mFill").style.width = PCT + "%";
  io.unobserve(e.target);
}), { threshold: .5 });
stratIO.observe($("#blkSolar")); stratIO.observe($("#blkMeter"));

/* ---------------- scrolly controller ---------------- */
function scrolly(sec, onStep) {
  const steps = $$(".step", sec); let cur = -1;
  const io = new IntersectionObserver(es => {
    for (const e of es) {
      if (!e.isIntersecting) continue;
      const i = +e.target.dataset.step; if (i === cur) continue;
      cur = i; steps.forEach(s => s.classList.toggle("on", s === e.target)); onStep(i);
    }
  }, { rootMargin: "-50% 0px -50% 0px" });
  steps.forEach(s => io.observe(s));
  // scrolled back up above the first card (even in one jump): return to the first step
  addEventListener("scroll", () => {
    if (cur <= 0) return;
    const r = steps[0].getBoundingClientRect();
    if (r.top + r.height / 2 > innerHeight / 2) { cur = 0; onStep(0); }
  }, { passive: true });
  return io;
}
const scrollyIOs = [scrolly($("#sources"), sourcesStep), scrolly($("#impact"), impactStep)];

/* ---------------- scroll-linked window lighting ---------------- */
const heroWrap = $("#heroWrap"), panelsVis = $("#blkPanels .block-vis");
function onScroll() {
  // hero: campus stays pinned while every window lights up
  const hr = heroWrap.getBoundingClientRect();
  setLit(heroArt, ".win", stage3(-hr.top / Math.max(1, hr.height - innerHeight)));
  // solar panels light up to Brown's progress share as the block rises from the bottom to the middle of the screen
  const pr = panelsVis.getBoundingClientRect();
  setLit(finalArt, ".pnl", G.progress * C((innerHeight - pr.top) / (innerHeight * .55)));
}
let raf = 0;
addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; onScroll(); }); }, { passive: true });
addEventListener("resize", onScroll);
onScroll();

/* ---------------- tooltip ---------------- */
const tip = $("#tip");
document.addEventListener("pointermove", e => {
  const t = e.target.closest && e.target.closest("[data-tip]");
  if (t) {
    tip.innerHTML = t.getAttribute("data-tip"); tip.style.opacity = 1;
    tip.style.left = Math.min(e.clientX + 14, innerWidth - tip.offsetWidth - 8) + "px"; tip.style.top = (e.clientY + 16) + "px";
  } else tip.style.opacity = 0;
});

}
