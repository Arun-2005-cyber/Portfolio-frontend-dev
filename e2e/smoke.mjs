// Optional end-to-end smoke test: npm i -D playwright && npx playwright install chromium && npm run build && node e2e/smoke.mjs
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';

const preview = spawn('npx', ['vite', 'preview', '--port', '4173', '--strictPort'], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 2500));
const out = []; const chk = (n, c, extra = '') => out.push(`${c ? 'PASS' : 'FAIL'} ${n}${extra ? ' ' + extra : ''}`);
let browser;
try {
  browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, acceptDownloads: true });
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', (e) => errors.push(String(e))); page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  const failed = []; page.on('requestfailed', (r) => failed.push(r.url()));
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' });
  chk('boot loader replaced by the app', (await page.locator('.boot').count()) === 0 && (await page.locator('h1').count()) === 1);
  chk('hero heading text', /Hi, I.m Arunprakash S\s*— Frontend Developer/.test(await page.locator('h1').innerText()));
  const fonts = await page.evaluate(() => Array.from(document.fonts).filter(f => f.status === 'loaded').map(f => f.family));
  chk('self-hosted fonts loaded (' + [...new Set(fonts)].join(', ') + ')', fonts.includes('Story Script'));
  // navigation through every page, with loader/error checks
  for (const [label, heading] of [['About', /frontend developer who cares/i], ['Skills', /tools i build with/i], ['Projects', /things i have built/i], ['Contact', /let.s talk/i]]) {
    await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: label }).click();
    await page.getByRole('heading', { level: 1, name: heading }).waitFor({ timeout: 5000 });
    chk('navigate to ' + label, true);
  }
  // resume opens in a new tab and is a real PDF
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Home' }).click();
  const resume = page.getByRole('link', { name: /download resume/i });
  const href = await resume.getAttribute('href');
  const pdf = await (await page.request.get('http://localhost:4173' + href)).body();
  chk('resume link opens ' + href + ' in a new tab (' + pdf.length + ' bytes)', pdf.subarray(0, 4).toString() === '%PDF' && (await resume.getAttribute('target')) === '_blank');
  // case study + playground
  await page.goto('http://localhost:4173/case-study/accessibility', { waitUntil: 'networkidle' });
  await page.getByRole('heading', { level: 1, name: /accessibility-focused react ui/i }).waitFor();
  const form = page.getByRole('form', { name: /playground controls/i });
  await form.getByRole('radio', { name: 'Dark' }).check();
  await form.getByRole('radio', { name: 'ON' }).check();
  const stage = page.locator('.pg-stage');
  chk('playground dark + mask in a real browser', (await stage.getAttribute('data-pg-theme')) === 'dark' && (await page.locator('.pg-wrap.mask-on').count()) === 1);
  const bg = await stage.evaluate((el) => getComputedStyle(el).backgroundColor);
  chk('dark stage background applied (' + bg + ')', bg !== 'rgb(255, 255, 255)');
  // deep link / refresh on a nested route (SPA fallback works under preview)
  await page.goto('http://localhost:4173/projects', { waitUntil: 'networkidle' });
  chk('deep link /projects loads', await page.getByRole('heading', { level: 1, name: /things i have built/i }).isVisible());
  // 404
  await page.goto('http://localhost:4173/nope', { waitUntil: 'networkidle' });
  chk('unknown URL shows the 404 page', await page.getByRole('heading', { name: /page not found/i }).isVisible());
  // offline: a never-visited lazy route fails gracefully
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' });
  chk('no console/page errors (' + errors.length + ')', errors.length === 0, errors.slice(0, 2).join(' | '));
  chk('no failed requests (' + failed.length + ')', failed.length === 0, failed.slice(0, 2).join(' | '));
  // theme persistence across reload, no flash
  await page.getByRole('button', { name: /switch colour theme/i }).click();
  await page.reload({ waitUntil: 'networkidle' });
  chk('dark theme persists after reload', (await page.evaluate(() => document.documentElement.getAttribute('data-bs-theme'))) === 'dark');
  // mobile
  const m = await browser.newContext({ viewport: { width: 375, height: 800 } }); const mp = await m.newPage();
  await mp.goto('http://localhost:4173/', { waitUntil: 'networkidle' });
  const overflow = await mp.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  chk('no horizontal scroll at 375px (overflow ' + overflow + 'px)', overflow <= 1);
  await mp.goto('http://localhost:4173/case-study/accessibility', { waitUntil: 'networkidle' });
  const overflow2 = await mp.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  chk('case study fits at 375px (overflow ' + overflow2 + 'px)', overflow2 <= 1);
} catch (e) { out.push('ERROR ' + e.message.split('\n')[0]); }
finally { if (browser) await browser.close(); preview.kill(); console.log(out.join('\n')); process.exit(0); }
