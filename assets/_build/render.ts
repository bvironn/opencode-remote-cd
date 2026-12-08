// Renders HTML or SVG files to PNG with headless Chromium over CDP.
// Usage: bun render.ts <in.(svg|html)> <out.png> <width> <height> [scale] [theme]
//    or: bun render.ts --batch <jobs.json>   (array of [in, out, w, h, scale?, theme?])
// SVGs are resized to fill width×height. HTML gets ?theme=<theme> appended.
// Output pixels = width×scale by height×scale, transparent where nothing is painted.
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { Browser } from "./cdp.ts";

type Job = [string, string, number, number, number?, string?];

const args = process.argv.slice(2);
const jobs: Job[] =
  args[0] === "--batch"
    ? await Bun.file(args[1]).json()
    : [[args[0], args[1], +args[2], +args[3], +(args[4] ?? 1), args[5] ?? "dark"]];
if (!jobs.length || jobs.some((j) => !j[0] || !j[1] || !(j[2] > 0) || !(j[3] > 0))) {
  console.error("usage: bun render.ts <in.(svg|html)> <out.png> <width> <height> [scale] [theme]");
  process.exit(2);
}

const browser = await Browser.launch();
try {
  const page = await browser.page();
  for (const [input, out, w, h, scale = 1, theme = "dark"] of jobs) {
    await page.viewport(w, h, scale);
    const url = `file://${resolve(input)}`;
    if (input.endsWith(".svg")) {
      await page.goto(url);
      await page.eval(
        `(() => { const r = document.documentElement; r.setAttribute('width', ${w}); r.setAttribute('height', ${h}); return true })()`,
      );
    } else {
      await page.goto(`${url}?theme=${theme}`);
      await page.eval("window.ready ?? true");
    }
    if (page.errors.length) throw new Error(`${input}: ${page.errors.join("\n")}`);
    writeFileSync(out, await page.screenshot({ x: 0, y: 0, width: w, height: h }));
    console.log(`render: ${out} ${w * scale}×${h * scale}`);
  }
} finally {
  await browser.close();
}
