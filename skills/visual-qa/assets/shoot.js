const { chromium, devices } = require('playwright');
const [,, outDir, mode = 'check', themesArg = 'dark', viewArg = 'desktop', secArg] = process.argv;
const sections = (secArg || 'top,about,work,projects,products,skills,moments,awards,contact').split(',');
(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const theme of themesArg.split(',')) for (const view of viewArg.split(',')) {
    const ctxOpts = view === 'mobile' ? { ...devices['iPhone 14 Pro'] } : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: mode === 'final' ? 2 : 1 };
    const ctx = await browser.newContext(ctxOpts);
    await ctx.addInitScript((t) => { localStorage.setItem('theme', t); sessionStorage.setItem('tg-intro', '1'); }, theme);
    const page = await ctx.newPage();
    const errors = [];
    page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.type() + ': ' + m.text().slice(0, 200)); });
    page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
    await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(3500);
    for (const s of sections) {
      if (s !== 'top') {
        await page.evaluate((id) => {
          const el = document.getElementById(id);
          let y = el.getBoundingClientRect().top + window.scrollY;
          if (id === 'products' && window.innerWidth >= 1024) y += el.offsetHeight * 0.42;
          if (id === 'skills') y += window.innerHeight * 0.75;
          window.scrollTo(0, y);
        }, s);
        await page.waitForTimeout(400);
        await page.mouse.wheel(0, 60);
        await page.waitForTimeout(2200);
      } else {
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(800);
      }
      await page.screenshot({ path: `${outDir}/${view}-${theme}-${s}.png` });
    }
    console.log(view, theme, 'errors:', errors.length ? errors.join('\n') : 'none');
    await ctx.close();
  }
  await browser.close();
})();
