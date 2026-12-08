// Minimal Chrome DevTools Protocol driver: launches the system Chromium
// headless and talks to it over Bun's built-in WebSocket. No dependencies.
// CHROME_BIN overrides the browser binary (default /usr/bin/chromium).
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

type Pending = { resolve: (v: any) => void; reject: (e: Error) => void };

export type Clip = { x: number; y: number; width: number; height: number };

export class Page {
  constructor(
    private send: (method: string, params?: object) => Promise<any>,
    private waitEvent: (method: string) => Promise<any>,
    readonly errors: string[],
  ) {}

  /** Navigates and resolves once the load event fired. */
  async goto(url: string) {
    const loaded = this.waitEvent("Page.loadEventFired");
    const { errorText } = await this.send("Page.navigate", { url });
    if (errorText) throw new Error(`navigate ${url}: ${errorText}`);
    await loaded;
    await this.eval("document.fonts.ready.then(() => true)");
  }

  /** Evaluates an expression, awaiting promises, and returns its value. */
  async eval<T = unknown>(expression: string): Promise<T> {
    const r = await this.send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
    return r.result.value as T;
  }

  async viewport(width: number, height: number, scale = 1) {
    await this.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: scale, mobile: false });
  }

  /** PNG bytes of the clip (CSS px); the device scale factor multiplies the output size. */
  async screenshot(clip: Clip): Promise<Uint8Array> {
    const { data } = await this.send("Page.captureScreenshot", {
      format: "png",
      clip: { ...clip, scale: 1 },
      captureBeyondViewport: false,
    });
    return Buffer.from(data, "base64");
  }
}

export class Browser {
  private id = 0;
  private pending = new Map<number, Pending>();
  private listeners = new Map<string, ((p: any) => void)[]>();

  private constructor(
    private proc: ReturnType<typeof Bun.spawn>,
    private ws: WebSocket,
    private dir: string,
  ) {
    ws.onmessage = (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id !== undefined) {
        const p = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) p?.reject(new Error(`${msg.error.message} (${msg.error.code})`));
        else p?.resolve(msg.result);
        return;
      }
      const key = `${msg.sessionId ?? ""}:${msg.method}`;
      const fns = this.listeners.get(key) ?? [];
      this.listeners.delete(key);
      for (const fn of fns) fn(msg.params);
      for (const fn of this.listeners.get(`*${key}`) ?? []) fn(msg.params);
    };
  }

  static async launch(): Promise<Browser> {
    const bin = process.env.CHROME_BIN || "/usr/bin/chromium";
    const dir = mkdtempSync(join(tmpdir(), "cdp-"));
    const proc = Bun.spawn(
      [
        bin,
        "--headless=new",
        "--remote-debugging-port=0",
        "--allow-file-access-from-files",
        `--user-data-dir=${dir}`,
        "--no-first-run",
        "--no-default-browser-check",
        "--hide-scrollbars",
        "--font-render-hinting=none",
        "about:blank",
      ],
      { stdout: "ignore", stderr: "ignore" },
    );
    let lines: string[] = [];
    for (let i = 0; i < 200 && lines.length < 2; i++) {
      try {
        lines = readFileSync(join(dir, "DevToolsActivePort"), "utf8").trim().split("\n");
      } catch {}
      if (lines.length < 2) await Bun.sleep(50);
    }
    if (lines.length < 2) {
      proc.kill();
      throw new Error(`${bin} did not expose DevToolsActivePort`);
    }
    const ws = new WebSocket(`ws://127.0.0.1:${lines[0]}${lines[1]}`);
    await new Promise<void>((ok, fail) => {
      ws.onopen = () => ok();
      ws.onerror = () => fail(new Error("CDP websocket failed"));
    });
    return new Browser(proc, ws, dir);
  }

  private call(method: string, params: object = {}, sessionId?: string): Promise<any> {
    const id = ++this.id;
    this.ws.send(JSON.stringify({ id, method, params, sessionId }));
    return new Promise((resolve, reject) => this.pending.set(id, { resolve, reject }));
  }

  private once(method: string, sessionId: string): Promise<any> {
    const key = `${sessionId}:${method}`;
    return new Promise((ok) => this.listeners.set(key, [...(this.listeners.get(key) ?? []), ok]));
  }

  private on(method: string, sessionId: string, fn: (p: any) => void) {
    this.listeners.set(`*${sessionId}:${method}`, [fn]);
  }

  /** Opens a fresh tab with a transparent default background. */
  async page(width = 800, height = 600, scale = 1): Promise<Page> {
    const { targetId } = await this.call("Target.createTarget", { url: "about:blank" });
    const { sessionId } = await this.call("Target.attachToTarget", { targetId, flatten: true });
    const send = (m: string, p?: object) => this.call(m, p, sessionId);
    const errors: string[] = [];
    this.on("Runtime.exceptionThrown", sessionId, (p) =>
      errors.push(p.exceptionDetails?.exception?.description ?? p.exceptionDetails?.text),
    );
    await send("Page.enable");
    await send("Runtime.enable");
    await send("Emulation.setDefaultBackgroundColorOverride", { color: { r: 0, g: 0, b: 0, a: 0 } });
    const page = new Page(send, (m) => this.once(m, sessionId), errors);
    await page.viewport(width, height, scale);
    return page;
  }

  async close() {
    try {
      await this.call("Browser.close");
    } catch {}
    this.ws.close();
    await Promise.race([this.proc.exited, Bun.sleep(2000)]);
    this.proc.kill();
    rmSync(this.dir, { recursive: true, force: true });
  }
}
