// Renders scripts/promo/promo.html into seamless 8s MP4 loops + posters in public/videos.
// Usage: node scripts/promo/render.cjs [reel|store|prompter ...]
const { chromium } = require("playwright");
const { execFileSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const FPS = 30, SECONDS = 8;
const root = path.resolve(__dirname, "../..");
const out = path.join(root, "public/videos");
const names = { reel: "reel-rhythm", store: "creatorstore", prompter: "prompter" };
const sizes = { landscape: { width: 1600, height: 1000 }, portrait: { width: 900, height: 1400 } };
const picked = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(names);

(async () => {
  const browser = await chromium.launch();
  for (const p of picked) {
    for (const [orient, viewport] of Object.entries(sizes)) {
      const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
      await page.goto(`file://${__dirname}/promo.html?p=${p}&capture=1`);
      await page.evaluate(() => window.__ready);
      await page.waitForTimeout(300);
      const dir = fs.mkdtempSync(path.join(os.tmpdir(), `promo-${p}-${orient}-`));
      for (let i = 0; i < FPS * SECONDS; i++) {
        await page.evaluate((t) => window.__render(t), i / FPS);
        await page.screenshot({ path: path.join(dir, `${String(i).padStart(4, "0")}.jpg`), type: "jpeg", quality: 92 });
      }
      const base = path.join(out, `${names[p]}-${orient}`);
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", path.join(dir, "%04d.jpg"),
        "-c:v", "libx264", "-preset", "slow", "-crf", "25", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", `${base}.mp4`]);
      // poster: the fully built state (~5.6s)
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", path.join(dir, "0168.jpg"), "-q:v", "4", `${base}.jpg`]);
      fs.rmSync(dir, { recursive: true, force: true });
      await page.close();
      console.log("done", base);
    }
  }
  await browser.close();
})();
