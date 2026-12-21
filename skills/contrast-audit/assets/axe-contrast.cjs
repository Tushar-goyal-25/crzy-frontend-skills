const { chromium } = require('playwright');
// npm i -D axe-core ; usage: node axe-contrast.cjs [url]
const axePath = require.resolve('axe-core/axe.min.js', { paths: [process.cwd(), __dirname] });
const URL = process.argv[2] || 'http://127.0.0.1:4173/';
(async () => {
  const b = await chromium.launch();
  for (const theme of ['light', 'dark']) {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    await ctx.addInitScript((t) => { localStorage.setItem('theme', t); sessionStorage.setItem('tg-intro', '1'); }, theme);
    const pg = await ctx.newPage();
    await pg.goto(URL); await pg.waitForTimeout(1500);
    // reveal everything: scroll through the page so in-view animations settle
    const h = await pg.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < h; y += 700) { await pg.evaluate((y) => window.scrollTo(0, y), y); await pg.waitForTimeout(120); }
    await pg.evaluate(() => window.scrollTo(0, 0)); await pg.waitForTimeout(800);
    await pg.addScriptTag({ path: axePath });
    const r = await pg.evaluate(() => axe.run(document, { runOnly: ['color-contrast'] }));
    const v = r.violations.flatMap(x => x.nodes.map(n => `${n.target.join(' ')} :: ${n.any[0]?.message?.slice(0, 110)}`));
    console.log(theme, 'violations:', v.length); v.slice(0, 40).forEach(l => console.log('  ', l));
    await ctx.close();
  }
  await b.close();
})();
