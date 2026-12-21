// Field for a projected paper envelope, authored on a 352 x 200 CSS-px grid.
// Pure deterministic JS: returns grey for ordered dithering, no I/O.
const W = 1.0, H = 0.64, HT = 0.012, R = 0.028;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const fract = (v) => v - Math.floor(v);
const hash = (x, y) => fract(Math.sin(x * 127.1 + y * 311.7 + 13.73) * 43758.5453123);
const bump = (d, w) => Math.exp(-((d / w) ** 2));
const LIGHT = (() => { const l = Math.hypot(-0.55, 0.72, 0.42); return [-0.55 / l, 0.72 / l, 0.42 / l]; })();

function rot(v, rx, ry, rz) {
  let [x, y, z] = v;
  let c = Math.cos(ry), s = Math.sin(ry);
  [x, z] = [x * c + z * s, -x * s + z * c];
  c = Math.cos(rx); s = Math.sin(rx);
  [y, z] = [y * c - z * s, y * s + z * c];
  c = Math.cos(rz); s = Math.sin(rz);
  [x, y] = [x * c - y * s, x * s + y * c];
  return [x, y, z];
}

function scene(kind) {
  const bad = kind === "returned";
  const rx = bad ? -0.30 : -0.24, ry = bad ? -0.20 : -0.34, rz = bad ? 0.18 : -0.12;
  const U = rot([1, 0, 0], rx, ry, rz);
  const V = rot([0, 1, 0], rx, ry, rz);
  const N = rot([0, 0, 1], rx, ry, rz);
  return { bad, U, V, N, cx: 176, cy: bad ? 92 : 95, scale: bad ? 89 : 99 };
}
function dot3(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function norm3(v) { const l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; }

function invert(U, V, px, py) {
  const det = U[0] * V[1] - V[0] * U[1];
  return [(px * V[1] - V[0] * py) / det, (U[0] * py - px * U[1]) / det];
}
function sdfRR(u, v, hw, hh, r) {
  const qx = Math.abs(u) - hw + r, qy = Math.abs(v) - hh + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
}
function segDist(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  const t = clamp(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy), 0, 1);
  return Math.hypot(px - (ax + dx * t), py - (ay + dy * t));
}
function lineInk(px, py, ax, ay, bx, by, half) {
  return clamp(0.5 - (segDist(px, py, ax, ay, bx, by) - half) * 130, 0, 1);
}
function rectInk(u, v, cu, cv, hu, hv, r = 0.015) {
  return clamp(0.5 - sdfRR(u - cu, v - cv, hu, hv, r) * 130, 0, 1);
}
function ringInk(cx, cy, r, w, u, v) {
  return clamp(0.5 - (Math.abs(Math.hypot(u - cx, v - cy) - r) - w) * 135, 0, 1);
}
function discInk(cx, cy, r, u, v) {
  return clamp(0.5 - (Math.hypot(u - cx, v - cy) - r) * 130, 0, 1);
}

function height(u, v, bad) {
  let h = 0.036 * (1 - (u / W) ** 2) * (1 - (v / H) ** 2);
  if (bad) {
    h += 0.019 * bump(segDist(u, v, -0.85, -0.2, 0.2, 0.55), 0.055);
    h -= 0.011 * bump(segDist(u, v, 0.1, 0.6, 0.7, -0.1), 0.050);
    h += 0.015 * bump(segDist(u, v, -0.45, 0.6, -0.25, -0.6), 0.045);
    h += 0.011 * bump(segDist(u, v, -0.7, -0.45, -0.1, -0.6), 0.04);
  }
  return h;
}

// Stamp sits in the upper-right corner of the envelope face, with scalloped perforations.
const STAMP = { u: 0.800, v: 0.420, hu: 0.094, hv: 0.132 };
function stampMask(u, v) {
  const { u: cu, v: cv, hu, hv } = STAMP;
  const dx = u - cu, dy = v - cv;
  if (Math.abs(dx) > hu || Math.abs(dy) > hv) return 0;
  const edge = 0.022, rad = 0.010, pitch = 0.032;
  if (Math.abs(dy) > hv - edge) {
    const fx = Math.abs(fract((dx + hu) / pitch + 0.5) - 0.5) * pitch;
    if (fx < rad) return 0;
  }
  if (Math.abs(dx) > hu - edge) {
    const fy = Math.abs(fract((dy + hv) / pitch + 0.5) - 0.5) * pitch;
    if (fy < rad) return 0;
  }
  return 1;
}
function foldMask(u, v) {
  // bottom-right dog-ear triangle, returned only
  return u > W - 0.30 && v < -H + 0.30 && (u - W) - (v + H) + 0.30 > 0;
}

function printInk(u, v, bad) {
  let ink = 0;
  const bars = (x0, x1, y, th, n) => {
    for (let i = 0; i < n; i++) {
      const yy = y - i * 0.074;
      const xx1 = x1 - (i === n - 1 ? 0.20 : i === n - 2 ? 0.07 : 0);
      const skew = bad ? 0.012 * Math.sin(i * 1.7 + 0.4) : 0;
      ink = Math.max(ink, rectInk(u, v + skew, (x0 + xx1) / 2, yy, (xx1 - x0) / 2, th / 2, 0.008));
    }
  };
  // Return address (top-left) and addressee block (lower-left).
  bars(-0.84, -0.50, 0.43, 0.028, 3);
  bars(-0.84, -0.26, -0.01, 0.036, 4);
  // Sorting barcode at the foot of the envelope.
  for (let k = 0; k < 8; k++) {
    ink = Math.max(ink, rectInk(u, v, -0.87 + k * 0.036, -0.515, 0.006 + (k % 3) * 0.0035, 0.034, 0.003));
  }
  // Stamp paper: light tone, fine inner frame, and the /cd glyph.
  if (Math.abs(u - STAMP.u) < STAMP.hu - 0.004 && Math.abs(v - STAMP.v) < STAMP.hv - 0.004) {
    const d = sdfRR(u - STAMP.u, v - STAMP.v, STAMP.hu, STAMP.hv, 0.004);
    const border = clamp(0.5 - (Math.abs(d + 0.010) - 0.007) * 130, 0, 1);
    const slash = lineInk(u, v, 0.756, 0.474, 0.788, 0.372, 0.014);
    const c = ringInk(0.816, 0.417, 0.030, 0.008, u, v);
    const dbar = rectInk(u, v, 0.861, 0.418, 0.009, 0.048, 0.006);
    ink = Math.max(ink, border * 0.95, slash * 0.95, c * 0.95, dbar * 0.95);
  }
  // Stamp edge shadow on the paper (lower-right).
  const sx = u - STAMP.u - 0.022, sy = v - STAMP.v + 0.022;
  if (Math.abs(sx) < STAMP.hu + 0.032 && Math.abs(sy) < STAMP.hv + 0.032) {
    const outer = sdfRR(sx, sy, STAMP.hu + 0.016, STAMP.hv + 0.016, 0.014);
    const inner = sdfRR(sx, sy, STAMP.hu - 0.001, STAMP.hv - 0.001, 0.006);
    if (outer < 0 && inner > 0) ink = Math.max(ink, 0.28);
  }
  if (!bad) {
    // Delivered: clean round postmark over the stamp's left edge.
    const cx = 0.545, cy = 0.405;
    ink = Math.max(ink, ringInk(cx, cy, 0.166, 0.008, u, v), ringInk(cx, cy, 0.126, 0.007, u, v));
    ink = Math.max(ink,
      rectInk(u, v, cx, cy + 0.043, 0.082, 0.008, 0.003),
      rectInk(u, v, cx, cy - 0.007, 0.082, 0.008, 0.003),
      rectInk(u, v, cx, cy - 0.057, 0.060, 0.008, 0.003));
  } else {
    // Returned: four cancellation waves across the stamp, then a boxed notice.
    for (let i = 0; i < 3; i++) {
      const yy = 0.325 + i * 0.080;
      const wave = yy + 0.020 * Math.sin((u - 0.40) * 52 + i * 1.2);
      if (u > 0.39 && u < 1.05) ink = Math.max(ink, sstep(0.015, 0.005, Math.abs(v - wave)) * 0.85);
    }
    const cu = 0.44, cv = -0.255, hu = 0.235, hv = 0.105;
    const frame = rectInk(u, v, cu, cv, hu, hv, 0.012) - rectInk(u, v, cu, cv, hu - 0.022, hv - 0.022, 0.004);
    ink = Math.max(ink, clamp(frame, 0, 1),
      rectInk(u, v, cu, cv + 0.046, 0.135, 0.017, 0.005),
      rectInk(u, v, cu, cv - 0.006, 0.180, 0.016, 0.005),
      rectInk(u, v, cu, cv - 0.052, 0.150, 0.016, 0.005));
  }
  return clamp(ink, 0, 1);
}

function luminance(u, v, S, bad) {
  if (bad && foldMask(u, v)) {
    const t = clamp((-v - (H - 0.30)) / 0.30, 0, 1);
    const s = clamp((u - (W - 0.30)) / 0.30, 0, 1);
    const Y = 0.63 + 0.12 * t + 0.06 * s + 0.035 * (hash(u * 44, v * 51) - 0.5);
    // shadow along the fold line, light lip below it
    const edge = (u - (W - 0.30)) + (-v - (H - 0.30)) - 0.30;
    return { Y: clamp(Y - 0.22 * bump(edge, 0.022) + 0.08 * bump(edge - 0.035, 0.028), 0.08, 1) };
  }
  const e = 0.008;
  const dhdu = (height(u + e, v, bad) - height(u - e, v, bad)) / (2 * e);
  const dhdv = (height(u, v + e, bad) - height(u, v - e, bad)) / (2 * e);
  const nl = norm3([-dhdu, -dhdv, 1]);
  const nw = [
    S.U[0] * nl[0] + S.V[0] * nl[1] + S.N[0] * nl[2],
    S.U[1] * nl[0] + S.V[1] * nl[1] + S.N[1] * nl[2],
    S.U[2] * nl[0] + S.V[2] * nl[1] + S.N[2] * nl[2],
  ];
  const diff = Math.max(0, dot3(nw, LIGHT));
  const de = Math.min(W - Math.abs(u), H - Math.abs(v));
  const ao = 0.84 + 0.16 * sstep(0, 0.12, de);
  let Y = (0.45 + 0.48 * diff) * ao;
  Y += 0.045 * (v / H) * 0.5 - 0.045 * (u / W) * 0.7;
  Y += 0.020 * (hash(Math.floor(u * 520), Math.floor(v * 520)) - 0.5);
  if (bad) {
    const foldD = Math.abs((u - W) - (v + H) + 0.30) / Math.SQRT2;
    if (u > W - 0.34 && v < -H + 0.34) {
      Y -= 0.22 * bump(foldD, 0.026);
      Y += 0.07 * bump(foldD - 0.048, 0.038);
    }
    Y -= 0.06 * Math.max(0, hash(u * 91.7, v * 83.3) - 0.87) * 16;
  } else {
    // a lifted corner catches the key light
    Y += 0.045 * sstep(0.38, 0.0, Math.hypot(u - W, v + H));
  }
  if (stampMask(u, v)) Y = lerp(Y, 0.93, 0.62);
  Y = clamp(Y, 0.06, 0.985);
  const ink = printInk(u, v, bad);
  if (ink > 0) Y = lerp(Y, 0.045, ink);
  return { Y };
}

function sideFace(S, x, y, axis, sign) {
  const { U, V, N, scale, cx, cy } = S;
  const px = (x - cx) / scale, py = -(y - cy) / scale;
  let u0, v0, normal, a, b, baseX, baseY, half;
  if (axis === 0) {
    u0 = sign * W; v0 = 0; baseX = u0 * U[0]; baseY = u0 * U[1];
    a = V; b = N; normal = sign > 0 ? U : [-U[0], -U[1], -U[2]]; half = H;
  } else {
    u0 = 0; v0 = sign * H; baseX = v0 * V[0]; baseY = v0 * V[1];
    a = U; b = N; normal = sign > 0 ? V : [-V[0], -V[1], -V[2]]; half = W;
  }
  const bx = px - baseX, by = py - baseY;
  const det = a[0] * b[1] - b[0] * a[1];
  if (Math.abs(det) < 1e-7) return null;
  const p = (bx * b[1] - b[0] * by) / det;
  const w = (a[0] * by - bx * a[1]) / det;
  if (Math.abs(p) > half || Math.abs(w) > HT) return null;
  const cov = Math.max(clamp((half - Math.abs(p)) * scale * 0.65 + 0.5, 0, 1), 0) *
    Math.max(clamp((HT - Math.abs(w)) * scale * 0.8 + 0.5, 0, 1), 0);
  if (cov <= 0) return null;
  const t = w / HT;
  const strata = 0.05 * Math.sin(w * 190 + p * 19);
  const diffuse = Math.max(0, dot3(normal, LIGHT));
  const Y = clamp(0.30 + 0.33 * diffuse + 0.10 * t + strata + 0.025 * (hash(p * 77, w * 210) - 0.5), 0.06, 0.88);
  return { cov: cov * 0.999, Y };
}

function shadowDensity(x, y, S) {
  const { U, V, cx, cy, scale } = S;
  const at = (dx, dy, softPx, strength) => {
    const px = (x - cx - dx) / scale, py = -(y - cy - dy) / scale;
    const [u, v] = invert(U, V, px, py);
    const d = sdfRR(u, v, W + 0.06, H + 0.06, R);
    if (d >= softPx / scale) return 0;
    return strength * (1 - sstep(0, softPx, Math.max(0, d * scale)));
  };
  return clamp(at(8, 11, 14, 0.25) + at(4, 6, 7, 0.10) + at(1.5, 2.2, 3.2, 0.36), 0, 0.58);
}

function particles(x, y, S) {
  const { U, V, N, cx, cy, scale, bad } = S;
  let m = 0;
  const su = bad ? W - 0.08 : -W + 0.09;
  const sv = bad ? -H + 0.08 : H - 0.09;
  const bx = cx + scale * (su * U[0] + sv * V[0] + HT * N[0]);
  const by = cy - scale * (su * U[1] + sv * V[1] + HT * N[1]);
  for (let i = 0; i < 22; i++) {
    const a = hash(i * 2.3 + 1, 5.6), b = hash(i * 4.9 + 3, 8.1), c = hash(i * 7.1 + 9, 1.2);
    const t = Math.pow(a, 1.7);
    const ang = (bad ? 0.55 : -2.40) + (b - 0.5) * 0.95;
    const dist = 4 + 38 * t;
    const px = bx + Math.cos(ang) * dist;
    const py = by + Math.sin(ang) * dist;
    const r = 0.55 + 1.25 * (1 - t) * (0.4 + 0.6 * c);
    const d = Math.hypot(x - px, y - py);
    if (d < r + 0.8) m = Math.max(m, clamp(r + 0.5 - d, 0, 1));
  }
  return m;
}

function inkGrey(Y, dark) {
  return dark ? 1 - clamp(0.62 * Y ** 1.2, 0, 0.9) : 1 - clamp(0.95 * (1.02 - Y) ** 1.55, 0, 1);
}

export function sample(kind, x, y, dark) {
  const S = scene(kind);
  const px = x + 0.5, py = y + 0.5;
  const { U, V, N, scale, cx, cy, bad } = S;
  let g = 1;
  const sh = shadowDensity(px, py, S);
  if (sh > 0.004) g = 1 - sh;
  // side faces, behind the front face
  for (const [axis, sign] of [[0, 1], [0, -1], [1, 1], [1, -1]]) {
    const normal = axis === 0 ? (sign > 0 ? U : [-U[0], -U[1], -U[2]]) : (sign > 0 ? V : [-V[0], -V[1], -V[2]]);
    if (normal[2] <= 0.015) continue;
    const h = sideFace(S, px, py, axis, sign);
    if (h) g = lerp(g, inkGrey(h.Y, dark), h.cov);
  }
  // front face
  const rxw = (px - cx) / scale - HT * N[0];
  const ryw = -(py - cy) / scale - HT * N[1];
  const [u, v] = invert(U, V, rxw, ryw);
  const d = sdfRR(u, v, W, H, R);
  if (d < 0.02) {
    const cov = clamp(0.5 - d * scale, 0, 1);
    if (cov > 0) {
      const { Y } = luminance(u, v, S, bad);
      g = lerp(g, inkGrey(Y, dark), cov);
    }
  }
  const pm = particles(px, py, S);
  if (pm > 0) g = lerp(g, inkGrey(0.52, dark), pm * 0.9);
  return clamp(g, 0, 1);
}

export function makeField(kind) {
  return (x, y, dark) => sample(kind, x, y, dark);
}
