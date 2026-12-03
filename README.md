# Powering Brown — BDH emissions interactive

Scrollytelling feature on Brown's energy and emissions. It is plain HTML, CSS and JavaScript, so there is no build step and no dependencies other than the Roboto Flex font from Google Fonts.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Article structure and copy. Placeholder paragraphs follow an HTML comment that reads "Placeholder copy: replace with reporting". |
| `data.js` | **All numbers.** Every value is a placeholder. Replace them here and the charts redraw. Set `placeholder: false` to hide the corner tag. |
| `art.js` | Illustrations as layered SVG. The article uses the campus row (windows light up as you scroll) and the solar array (panels light up in the strategy section). The heater, fan and aircon are still here but not on the page. |
| `main.js` | Scroll steps, charts, scroll-linked window lighting and tooltips. |
| `style.css` | Layout and palette (periwinkle `#E3E5FA`, butter yellow `#FFF3A6` / `#FFEA70`). |
| `assets/*.svg` | Static exports of every illustration state, for Figma or for editors. |

## Run locally

```bash
python3 -m http.server 5173
```

Then open http://localhost:5173. Opening `index.html` straight from disk also works in most browsers.

## Updating data

- `goal.progress` (0–1) sets the progress meter and how many solar panels light up in the strategy section. The opening campus lights every window as you scroll past it.
- `goal.baselineYear`, `goal.targetYear` and `goal.targetLabel` need to be confirmed with reporters.
- The "Most heating in N winters" label, the % change since the first year, and the peak markers are all computed from the data.

## Re-exporting the illustration SVGs

If you change `art.js`, run this to regenerate `assets/`:

```bash
node -e "const A=require('./art.js'),fs=require('fs');const w=(n,s)=>fs.writeFileSync('assets/'+n,s);w('heater-off.svg',A.heater(false));w('heater-on.svg',A.heater(true));[1,2,3].forEach(s=>{w('fan-'+s+'.svg',A.fan(s));w('aircon-'+s+'.svg',A.aircon(s))});[0,1/3,2/3,1].forEach((l,i)=>w('campus-'+(i+1)+'.svg',A.campus(l)))"
```

## Accessibility

- Charts have ARIA labels, and the peer chart is real HTML text.
- With reduced motion turned on, transitions are switched off.
