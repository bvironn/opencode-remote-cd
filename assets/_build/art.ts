// Renders the letter illustrations with a 4x4 ordered dither and nearest 2x upscale.
// Each PNG has two entries: transparent ground and one family ink.
//   bun art.ts             write ../art/letter-{returned,delivered}-{pale,offwhite,ultra}[-narrow].png
//   bun art.ts --check     fail if the files on disk differ from a fresh render
import { deflateSync } from "node:zlib";
import { join } from "node:path";
import { makeField } from "./envelopes.js";

// The field is authored on a 352 x 200 grid. Narrow plates sample the same view at 306 x 174.
const VIEW_W = 352, VIEW_H = 200, SCALE = 2;
const SIZES = [[352, 200, ""], [306, 174, "-narrow"]] as const;
const DIR = join(import.meta.dir, "..", "art");
const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
const INKS = { pale: "#C5C2EB", offwhite: "#EEEAE4", ultra: "#12078F" };
const VARIANTS = [
  ["returned", "pale", true],
  ["returned", "offwhite", true],
  ["returned", "ultra", false],
  ["delivered", "pale", true],
  ["delivered", "offwhite", true],
  ["delivered", "ultra", false],
] as const;

const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  crcTable[n] = c >>> 0;
}
function crc32(bytes: Uint8Array) {
  let c = 0xffffffff;
  for (const b of bytes) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type: string, data: Uint8Array) {
  const head = Buffer.alloc(8);
  head.writeUInt32BE(data.length, 0);
  head.write(type, 4, 4, "ascii");
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([head.subarray(4), data])));
  return Buffer.concat([head, data, crc]);
}
/** 1-bit indexed PNG with transparent empty pixels and one ink. */
function png(ink: string, bits: Uint8Array, W: number, H: number) {
  const outW = W * SCALE, outH = H * SCALE;
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(outW, 0);
  ihdr.writeUInt32BE(outH, 4);
  ihdr[8] = 1; // bit depth
  ihdr[9] = 3; // indexed colour
  ihdr[12] = 0; // non-interlaced
  const rgb = ink.slice(1).match(/../g)!.map((h) => parseInt(h, 16));
  const plte = Buffer.from([0, 0, 0, ...rgb]);
  const trns = Buffer.from([0, 255]);
  // One bit per pixel; index 1 = ink, index 0 = transparent.
  const stride = Math.ceil(outW / 8);
  const raw = Buffer.alloc((stride + 1) * outH);
  for (let y = 0; y < outH; y++) {
    const row = y * (stride + 1);
    raw[row] = 0;
    for (let x = 0; x < outW; x++) {
      const bx = Math.floor(x / SCALE), by = Math.floor(y / SCALE);
      if (bits[by * W + bx]) raw[row + 1 + (x >> 3)] |= 0x80 >> (x & 7);
    }
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("PLTE", plte),
    chunk("tRNS", trns),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", new Uint8Array()),
  ]);
}

const fields = new Map<string, ReturnType<typeof makeField>>();
const masks = new Map<string, Uint8Array>();
function bitsFor(kind: string, dark: boolean, W: number, H: number) {
  const key = `${kind}:${dark}:${W}x${H}`;
  const cached = masks.get(key);
  if (cached) return cached;
  let field = fields.get(kind);
  if (!field) fields.set(kind, (field = makeField(kind)));
  const grey = new Float32Array(W * H);
  let lo = 1, hi = 0;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const g = field((x + 0.5) * VIEW_W / W - 0.5, (y + 0.5) * VIEW_H / H - 0.5, dark);
      if (!Number.isFinite(g) || g < 0 || g > 1) throw new Error(`${key}: grey ${g} at ${x},${y}`);
      const i = y * W + x;
      grey[i] = g;
      if (g < lo) lo = g;
      if (g > hi) hi = g;
    }
  }
  const range = hi > lo ? hi - lo : 1;
  const bits = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      // Auto-level, ordered 4x4 dither, then each cell prints at 2x.
      const g = (grey[y * W + x]! - lo) / range;
      bits[y * W + x] = g * 16 < (BAYER[y & 3][x & 3] + 0.5) ? 1 : 0;
    }
  }
  masks.set(key, bits);
  return bits;
}

const check = process.argv.includes("--check");
for (const [W, H, suffix] of SIZES) {
  for (const [kind, tone, dark] of VARIANTS) {
    const name = `letter-${kind}-${tone}${suffix}.png`;
    const bytes = png(INKS[tone]!, bitsFor(kind, dark, W, H), W, H);
    const file = join(DIR, name);
    if (check) {
      const old = await Bun.file(file).bytes().catch(() => null);
      if (!old || !Buffer.from(old).equals(bytes)) throw new Error(`${name} is stale; run bun art.ts`);
    } else {
      await Bun.write(file, bytes);
    }
    console.log(`${check ? "ok" : "wrote"}  ${name}  ${bytes.length} bytes`);
  }
}
