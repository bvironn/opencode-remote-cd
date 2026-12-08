// Postal grammar shared by every layout in _build/ (and imported by logo.ts):
// palette, wavy cancellation bars, airmail chevrons and the issuer's signature.
// Plain ES module so Chromium can load it from file:// pages and Bun can import it.

export const INK = "#0C0B0B";
export const PANEL = "#181616";
export const OFF = "#EEEAE4";
export const PALE = "#C5C2EB";
export const ULTRA = "#12078F";
export const MUTED = "#A39D96";

// Five wavy strokes, from the portfolio's postal.tsx (viewBox 0 0 340 120).
const WAVE = "M-10 16 q10 -11 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0";
export const WAVE_ROWS = [16, 38, 60, 82, 104];

export function waves() {
  return `<svg class="waves" viewBox="0 0 340 120" preserveAspectRatio="none" aria-hidden="true">${WAVE_ROWS.map(
    (y) => `<path d="${WAVE}" transform="translate(0 ${y - 16})"/>`,
  ).join("")}</svg>`;
}

// Airmail chevrons: one 15×24 tile.
export const CHEVRON = "M0 16 L3.75 7 L7.5 16 L11.25 7 L15 16";
let chevId = 0;
/** dy shifts the tile vertically so thin bands centre the zigzag (it spans y 7–16). */
export function chevrons(dy = 0) {
  const id = `chev${++chevId}`;
  return `<svg class="chev" aria-hidden="true"><defs><pattern id="${id}" width="15" height="24" patternUnits="userSpaceOnUse" patternTransform="translate(0 ${dy})"><path d="${CHEVRON}"/></pattern></defs><rect width="100%" height="100%" fill="url(#${id})"/></svg>`;
}

// The owner's signature loop (issuer's mark), verbatim from the portfolio's signature.tsx.
export const SIGNATURE_VIEWBOX = "0 10 1000 275";
export const SIGNATURE_PATH =
  "M24.9 251.1L31.2 246.1L37.6 241.1L44.1 236.1L50.7 231.1L57.4 226.2L64.2 221.2L71.0 216.3L77.9 211.3L84.9 206.4L92.0 201.6L99.2 196.7L106.4 191.9L113.8 187.1L121.2 182.4L128.7 177.6L136.2 173.0L143.9 168.4L151.6 163.8L159.4 159.3L167.2 154.8L175.2 150.4L183.2 146.0L191.3 141.7L199.4 137.4L207.7 133.3L216.0 129.1L224.4 125.1L232.8 121.1L241.3 117.2L249.9 113.4L258.6 109.6L267.3 105.9L276.1 102.3L284.9 98.8L293.8 95.4L302.8 92.0L311.9 88.8L321.0 85.6L330.2 82.5L339.5 79.5L348.8 76.6L358.2 73.8L367.7 71.1L377.2 68.5L386.8 66.0L396.5 63.6L406.3 61.3L416.1 59.1L426.0 57.0L436.0 55.0L446.0 53.2L456.2 51.5L466.4 49.9L476.7 48.5L487.1 47.2L497.5 46.1L508.1 45.2L518.7 44.4L529.4 43.7L540.3 43.3L549.6 43.0L558.7 42.8L567.7 42.7L576.5 42.8L585.1 42.9L593.5 43.2L601.8 43.6L609.9 44.1L617.8 44.6L625.5 45.3L633.1 46.1L640.4 47.0L647.6 47.9L654.6 49.0L661.4 50.2L668.1 51.4L674.5 52.7L680.8 54.1L686.8 55.6L692.7 57.2L698.4 58.8L703.8 60.5L709.1 62.3L714.2 64.1L719.1 66.0L723.8 68.0L728.3 70.0L732.7 72.1L736.8 74.2L740.7 76.4L744.3 78.8L747.6 81.5L750.6 84.2L753.3 87.0L755.8 89.8L758.0 92.7L760.0 95.5L761.8 98.3L763.3 101.2L764.6 104.0L765.6 106.8L766.4 109.6L767.1 112.3L767.5 115.0L767.7 117.6L767.8 120.3L767.7 122.9L767.4 125.5L767.1 128.1L766.5 130.8L765.8 133.5L764.9 136.2L763.9 139.0L762.6 141.9L761.2 144.8L759.6 147.8L757.7 150.8L755.7 153.9L753.4 157.1L750.8 160.3L748.1 163.5L745.1 166.6L741.8 169.8L738.3 173.0L734.5 176.1L730.4 179.2L726.1 182.3L721.5 185.4L716.7 188.4L711.7 191.4L706.4 194.4L700.9 197.3L695.3 200.1L689.4 202.9L683.3 205.6L677.1 208.3L670.7 210.9L664.2 213.4L657.5 215.9L650.7 218.3L643.7 220.6L636.7 222.8L629.5 225.0L622.2 227.1L614.8 229.1L607.4 231.1L599.8 233.0L592.2 234.8L584.5 236.5L576.8 238.1L569.0 239.6L561.2 241.1L553.4 242.4L545.5 243.7L537.7 244.9L529.8 246.0L522.0 247.0L514.1 247.9L506.3 248.7L498.5 249.4L490.8 250.1L483.1 250.6L475.4 251.0L467.8 251.4L460.3 251.6L452.9 251.7L445.6 251.8L438.3 251.7L431.2 251.5L424.2 251.3L417.3 250.9L410.5 250.4L403.9 249.8L397.4 249.1L391.1 248.3L384.9 247.4L379.0 246.5L373.1 245.4L367.5 244.3L362.0 243.1L357.8 242.0L353.8 241.0L350.1 239.8L346.6 238.6L343.3 237.3L340.3 236.0L337.4 234.6L335.3 232.5L333.4 230.5L331.9 228.4L330.6 226.3L329.6 224.3L328.9 222.3L328.5 220.4L328.2 218.6L328.1 216.8L328.2 215.1L328.3 213.4L328.6 211.6L329.0 209.9L329.5 208.0L330.1 206.1L330.9 204.0L331.8 201.8L333.0 199.6L334.4 197.2L335.9 194.8L337.7 192.2L339.8 189.6L342.1 186.9L344.6 184.2L347.4 181.4L350.4 178.5L353.6 175.7L357.1 172.8L360.9 169.9L364.9 167.0L369.1 164.0L373.5 161.1L378.2 158.2L383.2 155.2L388.4 152.3L393.8 149.4L399.4 146.5L405.3 143.6L411.4 140.8L417.8 137.9L424.4 135.1L431.2 132.4L438.2 129.6L445.5 127.0L453.0 124.3L460.7 121.7L468.7 119.2L476.8 116.7L485.2 114.2L493.9 111.8L502.7 109.5L511.8 107.3L521.1 105.1L529.9 103.2L538.8 101.3L547.6 99.6L556.3 97.9L564.9 96.3L573.6 94.7L582.1 93.2L590.6 91.8L599.1 90.4L607.4 89.0L615.8 87.8L624.1 86.5L632.3 85.4L640.5 84.3L648.7 83.2L656.8 82.2L664.9 81.2L672.9 80.3L680.9 79.4L688.8 78.5L696.8 77.7L704.6 76.9L712.5 76.2L720.3 75.5L728.1 74.8L735.9 74.2L743.6 73.5L751.3 72.9L759.0 72.4L766.6 71.8L774.2 71.3L781.8 70.8L789.4 70.3L797.0 69.9L804.6 69.4L812.1 69.0L819.6 68.5L827.1 68.1L834.6 67.7L842.1 67.3L849.6 66.9L857.1 66.5L864.5 66.1L872.0 65.7L879.5 65.3L886.9 64.9L894.4 64.5L901.9 64.1L909.3 63.7L916.8 63.2L924.3 62.8L931.7 62.3L939.2 61.8L946.7 61.3L954.2 60.8L961.8 60.4L969.3 59.8L976.9 59.3L984.4 58.8L992.0 58.2L992.0 57.8L984.4 58.4L976.8 59.0L969.3 59.5L961.7 60.0L954.2 60.5L946.7 60.9L939.2 61.3L931.7 61.7L924.2 62.0L916.7 62.3L909.3 62.7L901.8 63.0L894.3 63.3L886.9 63.5L879.4 63.8L871.9 64.1L864.5 64.4L857.0 64.6L849.5 64.9L842.0 65.1L834.5 65.4L827.0 65.7L819.5 66.0L812.0 66.2L804.4 66.5L796.9 66.8L789.3 67.1L781.7 67.5L774.0 67.8L766.4 68.2L758.7 68.5L751.0 68.9L743.3 69.4L735.5 69.8L727.8 70.3L719.9 70.8L712.1 71.3L704.2 71.8L696.3 72.4L688.3 73.0L680.3 73.7L672.3 74.4L664.2 75.1L656.1 75.9L647.9 76.7L639.7 77.5L631.5 78.4L623.1 79.4L614.8 80.4L606.4 81.4L597.9 82.5L589.4 83.6L580.8 84.8L572.1 86.1L563.4 87.4L554.7 88.8L545.9 90.2L537.0 91.7L528.0 93.3L518.9 94.9L509.4 96.8L500.2 98.8L491.1 100.8L482.2 102.9L473.6 105.0L465.2 107.3L457.0 109.6L449.0 111.9L441.2 114.3L433.6 116.8L426.3 119.2L419.2 121.8L412.2 124.4L405.5 127.0L399.1 129.7L392.8 132.4L386.7 135.2L380.9 138.0L375.3 140.8L369.9 143.6L364.7 146.5L359.8 149.4L355.0 152.3L350.5 155.3L346.2 158.3L342.1 161.3L338.2 164.3L334.6 167.4L331.1 170.5L327.9 173.6L324.9 176.8L322.2 179.9L319.7 183.2L317.4 186.4L315.4 189.8L313.6 193.1L312.1 196.5L310.9 200.0L310.1 203.5L309.6 207.0L309.4 210.5L309.6 214.0L310.2 217.4L311.1 220.7L312.4 223.9L314.0 226.8L315.9 229.6L318.0 232.2L320.4 234.6L323.0 236.9L325.7 239.0L328.6 241.0L331.7 242.8L334.7 245.1L337.9 247.4L341.4 249.5L345.2 251.6L349.2 253.5L353.5 255.3L358.0 256.9L363.7 258.8L369.7 260.5L375.8 262.0L382.1 263.4L388.6 264.6L395.2 265.7L402.0 266.7L408.9 267.5L416.0 268.2L423.1 268.8L430.4 269.3L437.8 269.6L445.3 269.9L452.9 270.0L460.6 270.0L468.4 269.9L476.2 269.7L484.1 269.4L492.0 269.0L500.0 268.5L508.0 267.9L516.1 267.1L524.2 266.3L532.3 265.4L540.4 264.4L548.5 263.3L556.6 262.1L564.6 260.8L572.7 259.4L580.7 257.9L588.7 256.4L596.6 254.7L604.5 253.0L612.3 251.1L620.0 249.2L627.7 247.2L635.3 245.2L642.8 243.0L650.2 240.8L657.5 238.5L664.6 236.1L671.7 233.6L678.6 231.1L685.3 228.5L692.0 225.8L698.4 223.0L704.8 220.2L710.9 217.2L716.9 214.2L722.7 211.2L728.3 208.0L733.7 204.8L739.0 201.5L744.0 198.1L748.8 194.6L753.3 191.0L757.7 187.3L761.8 183.6L765.6 179.7L769.2 175.7L772.4 171.7L775.3 167.7L778.0 163.6L780.4 159.6L782.6 155.5L784.5 151.3L786.0 147.1L787.3 142.9L788.3 138.7L789.0 134.5L789.3 130.3L789.4 126.2L789.1 122.1L788.5 118.0L787.6 114.0L786.4 110.2L785.0 106.4L783.3 102.8L781.3 99.3L779.1 95.9L776.7 92.6L774.1 89.4L771.3 86.3L768.4 83.3L765.2 80.5L761.8 77.7L758.3 75.0L754.6 72.4L750.7 69.8L746.8 67.1L742.8 64.3L738.5 61.6L734.0 59.0L729.4 56.4L724.5 54.0L719.4 51.6L714.1 49.3L708.6 47.1L702.9 45.0L697.0 43.0L690.8 41.1L684.5 39.3L678.1 37.5L671.4 35.9L664.5 34.4L657.4 33.0L650.2 31.7L642.8 30.5L635.1 29.4L627.3 28.4L619.4 27.5L611.2 26.7L602.9 26.0L594.4 25.5L585.7 25.1L576.8 24.8L567.8 24.6L558.6 24.5L549.2 24.5L539.7 24.7L528.6 25.0L517.6 25.5L506.7 26.2L495.8 27.0L485.0 28.0L474.3 29.1L463.7 30.4L453.2 31.9L442.7 33.5L432.3 35.3L422.0 37.2L411.8 39.2L401.7 41.5L391.7 43.9L381.7 46.4L371.9 49.1L362.1 52.0L352.5 55.0L342.9 58.1L333.4 61.4L324.0 64.8L314.7 68.3L305.5 71.9L296.4 75.6L287.4 79.5L278.4 83.4L269.6 87.4L260.8 91.6L252.2 95.8L243.6 100.1L235.1 104.5L226.7 109.0L218.4 113.5L210.2 118.1L202.0 122.8L194.0 127.6L186.0 132.3L178.1 137.2L170.3 142.1L162.5 147.0L154.9 152.0L147.3 157.0L139.8 162.0L132.4 167.1L125.0 172.2L117.8 177.3L110.6 182.4L103.4 187.5L96.4 192.7L89.4 197.8L82.5 203.0L75.6 208.1L68.8 213.3L62.1 218.4L55.4 223.6L48.8 228.7L42.3 233.8L35.9 238.8L29.5 243.9L23.1 248.9Z";

export function signature() {
  return `<svg class="sig" viewBox="${SIGNATURE_VIEWBOX}" aria-hidden="true"><path d="${SIGNATURE_PATH}" fill="currentColor" stroke="currentColor" stroke-width="9.5" stroke-linejoin="round"/></svg>`;
}

// ---- the mis-addressed letter (hero metaphor) ----------------------------------
// Envelopes are drawn on a 352×200 grid; layouts zoom them. Marks that cross the
// stamp are drawn twice: ink (or ultra) on the paper, off-white on the stamp.
export const ENV_W = 352;
export const ENV_H = 200;
const STAMP = { x: ENV_W - 22 - 56, y: 26, w: 56, h: 56 };
let envId = 0;

function overStamp(id, onPaper, color) {
  const { x, y, w, h } = STAMP;
  return `<defs><clipPath id="${id}s"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><mask id="${id}p"><rect width="${ENV_W}" height="${ENV_H}" fill="#fff"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#000"/></mask></defs>
  <g mask="url(#${id}p)" color="${color}">${onPaper}</g><g clip-path="url(#${id}s)" color="${OFF}">${onPaper}</g>`;
}

function waveMarks() {
  // five bars from the paper across the stamp
  const sx = 152 / 340, sy = 56 / 120;
  return WAVE_ROWS.map(
    (r) => `<path d="${WAVE}" transform="translate(186 ${30 + (r - 16) * sy}) scale(${sx} ${sy})" fill="none" stroke="currentColor" stroke-width="2.5" vector-effect="non-scaling-stroke"/>`,
  ).join("");
}

function roundPostmark() {
  const cx = 238, cy = 60;
  return `<g fill="none" stroke="currentColor"><circle cx="${cx}" cy="${cy}" r="42" stroke-width="2.5"/><circle cx="${cx}" cy="${cy}" r="36.5" stroke-width="1"/><path d="M${cx - 36} ${cy - 10} H${cx + 36} M${cx - 36} ${cy + 12} H${cx + 36}" stroke-width="1.5"/></g>
  <g fill="currentColor" font-family="Schibsted Grotesk" font-weight="700" text-anchor="middle" letter-spacing="0.9"><text x="${cx}" y="${cy + 5}" font-size="10.5">DELIVERED</text><text x="${cx}" y="${cy - 18}" font-size="10">LINUX</text><text x="${cx}" y="${cy + 28}" font-size="10">SERVER</text></g>`;
}

/** kind: "returned" | "delivered". */
export function envelope(kind) {
  const id = `env${++envId}`;
  const bad = kind === "returned";
  const addr = bad ? `<span class="strike">C:\\</span>root\\projects` : "/root/projects";
  const stamp = bad
    ? `<div class="env__stamp stamp stamp--ultra"><i class="cut"></i></div>`
    : `<div class="env__stamp env__stamp--mark"><img src="../brand/logo-light.svg" alt=""></div>`;
  const marks = bad ? overStamp(id, waveMarks(), INK) : overStamp(id, roundPostmark(), ULTRA);
  return `<div class="env env--${kind}">
  <div class="env__air env__air--top">${chevrons(-6)}</div>
  <div class="env__from"><p class="mic">From</p><p>Windows client</p></div>
  ${stamp}
  <div class="env__to"><p class="mic">To</p><p class="env__addr">${addr}</p></div>
  <svg class="env__marks" viewBox="0 0 ${ENV_W} ${ENV_H}" aria-hidden="true">${marks}</svg>
  ${bad ? `<div class="env__returned"><span class="mic">Returned</span><span class="mic">to sender</span></div>` : ""}
  <p class="env__foot">${bad ? "Location not found: C:\\root\\projects" : "/root/projects:main"}</p>
  <div class="env__air env__air--bottom">${chevrons(-6)}</div>
</div>`;
}

// Fills every [data-postal] placeholder in a page with its SVG.
export function hydrate(root = document) {
  const make = { waves, chevrons: (a) => chevrons(Number(a ?? 0)), signature, envelope };
  for (const el of root.querySelectorAll("[data-postal]")) el.innerHTML = make[el.dataset.postal](el.dataset.arg);
}
