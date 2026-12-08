// The opencode-remote-cd mark: a perforated postage stamp bearing `/cd`.
// Single source of truth for the mark geometry. Glyphs are drawn as geometric
// strokes, so the mark has no font dependency.
// Usage: bun logo.ts [scratchDir]
//   writes every SVG in ../brand, plus the raster-only grids (favicon-16,
//   favicon-48, apple-touch) into scratchDir for render.ts.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { INK, OFF, ULTRA } from "./postal.js";

const brand = join(import.meta.dir, "..", "brand");
const TITLE = "<title>opencode-remote-cd</title>";
const f = (n: number) => +n.toFixed(2);

// ---- 512 grid -----------------------------------------------------------------
const S = 512;
const EDGE = 18; // paper edge inset from the viewBox
const HOLES = 12; // per side
const HOLE_R = 12.5;
const PITCH = (S - 2 * EDGE) / HOLES;

/** Punched holes: circles centred on the paper edge, corners left solid. */
function holes(fill: string) {
  const c: string[] = [];
  for (let i = 0; i < HOLES; i++) {
    const t = f(EDGE + PITCH * (i + 0.5));
    for (const [x, y] of [[t, EDGE], [t, S - EDGE], [EDGE, t], [S - EDGE, t]]) {
      c.push(`<circle cx="${x}" cy="${y}" r="${HOLE_R}" fill="${fill}"/>`);
    }
  }
  return c.join("");
}

// Glyph metrics. The slash is the hero glyph: heavier and taller than `cd`.
const BASE = 360; // baseline
const ASC = 152; // slash top and d ascender
const SW = 30; // stroke of c and d
const R = 54; // outer radius of the c and d bowls
const SLASH_W = 54; // horizontal thickness of the slash
const SLASH_DX = 104; // horizontal run of the slash
const X0 = 98; // slash bottom-left

/** `/cd` as filled/stroked paths in one colour. */
function glyphs(color: string) {
  const r = R - SW / 2;
  const cy = BASE - R;
  const slash = `M${X0} ${BASE} L${X0 + SLASH_W} ${BASE} L${X0 + SLASH_DX + SLASH_W} ${ASC} L${X0 + SLASH_DX} ${ASC}Z`;
  // c: clear of the slash by GAP at the bowl's centre line, opened to the right (±42°).
  const cx = C_X;
  const a = (42 * Math.PI) / 180;
  const ex = f(cx + r * Math.cos(a));
  const c = `M${ex} ${f(cy - r * Math.sin(a))} A${r} ${r} 0 1 0 ${ex} ${f(cy + r * Math.sin(a))}`;
  // d: bowl + stem flush with the bowl's right side.
  const dx = cx + 2 * R + 12;
  const stem = dx + r;
  return `<g fill="none" stroke="${color}" stroke-width="${SW}">
    <path d="${c}"/>
    <circle cx="${f(dx)}" cy="${cy}" r="${r}"/>
    <path d="M${f(stem)} ${ASC} V${BASE}"/>
  </g>
  <path d="${slash}" fill="${color}"/>`;
}

const GAP = 16;
const C_X = X0 + SLASH_W + (SLASH_DX * R) / (BASE - ASC) + GAP + R;

// Optical centring: measure the glyph bounds and centre them on the stamp.
function glyphBox() {
  const cx = C_X;
  const right = cx + 2 * R + 12 + (R - SW / 2) + SW / 2;
  return { left: X0, right, top: ASC, bottom: BASE };
}
const box = glyphBox();
const SCALE = 1.06;
const tx = f(S / 2 - ((box.left + box.right) / 2) * SCALE);
const ty = f(S / 2 - ((box.top + box.bottom) / 2) * SCALE);
const place = (inner: string) => `<g transform="translate(${tx} ${ty}) scale(${SCALE})">${inner}</g>`;

const svgOpen = (extra = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" width="${S}" height="${S}" role="img" aria-label="opencode-remote-cd"${extra}>\n  ${TITLE}\n`;

/** Coloured stamp: paper with real (masked) holes, glyphs printed on top. */
function stamp(paper: string, ink: string) {
  return `${svgOpen()}  <mask id="perf"><rect width="${S}" height="${S}" fill="#000"/><rect x="${EDGE}" y="${EDGE}" width="${S - 2 * EDGE}" height="${S - 2 * EDGE}" fill="#fff"/>${holes("#000")}</mask>
  <rect width="${S}" height="${S}" fill="${paper}" mask="url(#perf)"/>
  ${place(glyphs(ink))}
</svg>
`;
}

/** One colour: the stamp in `color`, `/cd` and the holes knocked out. */
function mono(color: string, extra = "") {
  return `${svgOpen(extra)}  <mask id="knock"><rect width="${S}" height="${S}" fill="#000"/><rect x="${EDGE}" y="${EDGE}" width="${S - 2 * EDGE}" height="${S - 2 * EDGE}" fill="#fff"/>${holes("#000")}${place(glyphs("#000"))}</mask>
  <rect width="${S}" height="${S}" fill="${color}" mask="url(#knock)"/>
</svg>
`;
}

// ---- favicon grids: hand-tuned per pixel size ------------------------------------
// A square with 1 px bites at a 2 px pitch along every edge, and one heavy slash
// built from whole pixels. `cd` is dropped at 16 and 32.

/** Edge bites on an n-px grid: every other edge pixel is punched, corners kept. */
function bites(n: number) {
  const r: string[] = [];
  for (let i = 1; i < n - 1; i += 2) r.push(`M${i} 0h1v1h-1z M${i} ${n - 1}h1v1h-1z M0 ${i}h1v1h-1z M${n - 1} ${i}h1v1h-1z`);
  return r.join(" ");
}

/** Pixel slash: rows from bottom to top, each `w` px wide, stepping right every `step` rows. */
function pixelSlash(x: number, yBottom: number, yTop: number, w: number, step: number) {
  const r: string[] = [];
  for (let y = yBottom, i = 0; y >= yTop; y--, i++) r.push(`M${x + Math.floor(i / step)} ${y}h${w}v1h-${w}z`);
  return r.join(" ");
}

const FAV: Record<16 | 32, { slash: string }> = {
  16: { slash: pixelSlash(4, 12, 3, 3, 2) },
  32: { slash: pixelSlash(10, 25, 6, 6, 3) },
};

function faviconBody(n: 16 | 32, paper: string, ink: string, cls = false) {
  const p = cls ? 'class="p"' : `fill="${paper}"`;
  const i = cls ? 'class="i"' : `fill="${ink}"`;
  return `<path ${p} fill-rule="evenodd" d="M0 0h${n}v${n}h-${n}z ${bites(n)}"/>
  <path ${i} d="${FAV[n].slash}"/>`;
}

function favicon(n: 16 | 32, paper: string, ink: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}" width="${n}" height="${n}" shape-rendering="crispEdges">
  ${TITLE}
  ${faviconBody(n, paper, ink)}
</svg>
`;
}

/** Follows the tab: off stamp on dark tabs, ultra stamp on light tabs. */
function faviconAdaptive() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" shape-rendering="crispEdges">
  ${TITLE}
  <style>
    .p{fill:${ULTRA}} .i{fill:${OFF}}
    @media (prefers-color-scheme: dark){ .p{fill:${OFF}} .i{fill:${ULTRA}} }
  </style>
  ${faviconBody(32, "", "", true)}
</svg>
`;
}

/** 48 px: `cd` returns. A 48 grid with 2 px bites at a 4 px pitch. */
function favicon48(paper: string, ink: string) {
  const n = 48;
  const b: string[] = [];
  for (let i = 2; i < n - 2; i += 4) b.push(`M${i} 0h2v2h-2z M${i} ${n - 2}h2v2h-2z M0 ${i}h2v2h-2z M${n - 2} ${i}h2v2h-2z`);
  // slash 5 px wide, cd strokes 3 px
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}" width="${n}" height="${n}">
  ${TITLE}
  <path fill="${paper}" fill-rule="evenodd" shape-rendering="crispEdges" d="M0 0h${n}v${n}h-${n}z ${b.join(" ")}"/>
  <path fill="${ink}" shape-rendering="crispEdges" d="${pixelSlash(8, 36, 11, 5, 3)}"/>
  <g fill="none" stroke="${ink}" stroke-width="3.2">
    <path d="M25.6 26.9 A5.4 5.4 0 1 0 25.6 33.1"/>
    <circle cx="33.6" cy="30" r="5.4"/>
    <path d="M39 13 V36"/>
  </g>
</svg>
`;
}

/** Apple touch icon: opaque ink ground (iOS fills transparency) with the dark stamp inside. */
function appleTouch() {
  const inner = stamp(OFF, ULTRA).replace(/^<svg[^>]*>\n\s*<title>[^<]*<\/title>\n/, "").replace(/<\/svg>\n$/, "");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" width="${S}" height="${S}">
  <rect width="${S}" height="${S}" fill="${INK}"/>
  <g transform="translate(40 40) scale(${f((S - 80) / S)})">${inner}</g>
</svg>
`;
}

const files: Record<string, string> = {
  "logo.svg": stamp(OFF, ULTRA),
  "logo-dark.svg": stamp(OFF, ULTRA),
  "logo-light.svg": stamp(ULTRA, OFF),
  "logo-mono.svg": mono("currentColor", ' color="#000"'),
  "logo-mono-white.svg": mono("#fff"),
  "favicon.svg": faviconAdaptive(),
  "favicon-dark.svg": favicon(32, OFF, ULTRA),
  "favicon-light.svg": favicon(32, ULTRA, OFF),
};
for (const [name, svg] of Object.entries(files)) writeFileSync(join(brand, name), svg);

const scratch = process.argv[2];
if (scratch) {
  mkdirSync(scratch, { recursive: true });
  writeFileSync(join(scratch, "favicon-16.svg"), favicon(16, OFF, ULTRA));
  writeFileSync(join(scratch, "favicon-48.svg"), favicon48(OFF, ULTRA));
  writeFileSync(join(scratch, "apple-touch.svg"), appleTouch());
}
console.log(`logo: ${Object.keys(files).length} svgs written${scratch ? " (+3 raster grids)" : ""}`);
