/* =====================================================================
   ALL ARTICLE DATA LIVES HERE. Every number below is a PLACEHOLDER.
   Replace with real figures from reporters / Facilities; the charts
   redraw from this file, so no other code needs to change.
   ===================================================================== */
window.BDH_DATA = {
  placeholder: true, // set to false to hide the "placeholder data" tag

  /* Section 1 — Sources: emissions by source, metric tons CO2e per year */
  years:       [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
  electricity: [24000, 23200, 22500, 21000, 19800, 16500, 15200, 13800, 12100, 10900, 9800],
  gas:         [46000, 45500, 46800, 45200, 44100, 39800, 42300, 41500, 40200, 40900, 42100],

  /* Section 1 — Heating demand per winter (heating degree days) */
  winters: ["’16–17", "’17–18", "’18–19", "’19–20", "’20–21", "’21–22", "’22–23", "’23–24", "’24–25", "’25–26"],
  hdd:     [5480, 5720, 5610, 5290, 5550, 5400, 5180, 5050, 5660, 5940],

  /* Section 3 — Peers: emissions per student (MTCO2e) and total (MTCO2e) */
  peers: [
    { school: "Brown",     perStudent: 5.2, total: 51900 },
    { school: "Columbia",  perStudent: 7.0, total: 248000 },
    { school: "Cornell",   perStudent: 4.8, total: 155000 },
    { school: "Dartmouth", perStudent: 4.5, total: 30100 },
    { school: "Harvard",   perStudent: 6.0, total: 190000 },
    { school: "Penn",      perStudent: 6.5, total: 182000 },
    { school: "Princeton", perStudent: 5.5, total: 49600 },
    { school: "Yale",      perStudent: 4.6, total: 69500 }
  ],

  /* Section 4 — Strategy: Dry Bridge solar output, MWh per month */
  solarMonths: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
  solarMWh:    [1800, 2400, 3500, 4300, 5000, 5300, 5500, 5000, 4100, 3000, 2000, 1600],

  /* Section 4 — Goal (confirm baseline and target with reporters) */
  goal: {
    baselineYear: 2007,
    targetYear: 2040,
    targetLabel: "Net zero",
    progress: 0.45 // share of the way from baseline to target, 0–1
  }
};
