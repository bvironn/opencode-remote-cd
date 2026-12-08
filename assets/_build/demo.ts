// Records demo.html into ../demo/demo.gif and ../demo/storyboard.png.
// Usage: bun demo.ts
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { Browser } from "./cdp.ts";

const out = join(import.meta.dir, "..", "demo");
const browser = await Browser.launch();
try {
  const page = await browser.page(1100, 700);
  await page.goto(`file://${join(import.meta.dir, "demo.html")}?record`);
  await page.eval(
    "new Promise((ok, fail) => { const t = Date.now(); (function wait() { if (window.ready) ok(true); else if (Date.now() - t > 10000) fail(new Error('demo.html never got ready')); else requestAnimationFrame(wait); })() })",
  );
  if (page.errors.length) throw new Error(page.errors.join("\n"));
  const gif = await page.eval<{ b64: string; colors: number; frames: number; ms: number }>("window.buildGif()");
  writeFileSync(join(out, "demo.gif"), Buffer.from(gif.b64, "base64"));
  writeFileSync(join(out, "storyboard.png"), Buffer.from(await page.eval<string>("window.buildStoryboard()"), "base64"));
  const kb = Math.round((gif.b64.length * 3) / 4 / 1024);
  console.log(`demo: demo.gif ${gif.frames} frames, ${(gif.ms / 1000).toFixed(1)} s, ${gif.colors} colours, ${kb} KB + storyboard.png`);
} finally {
  await browser.close();
}
