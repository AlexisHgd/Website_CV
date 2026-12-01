// Contrôle qualité du site statique : node .claude/skills/web-qa/qa.js [outDir]
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '../../..');
const outDir = path.resolve(process.argv[2] || '/tmp/web-qa');
fs.mkdirSync(outDir, { recursive: true });

const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp' };
const server = http.createServer((req, res) => {
  const p = path.join(root, decodeURIComponent(req.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!p.startsWith(root) || !fs.existsSync(p)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});

const pages = ['index.html', 'computer-vision.html'];
const viewports = [['mobile', 375, 812], ['tablet', 768, 1024], ['desktop', 1280, 800]];

server.listen(0, async () => {
  const url = `http://localhost:${server.address().port}/`;
  const browser = await chromium.launch();
  const issues = [];
  for (const pg of pages) for (const scheme of ['light', 'dark']) {
    for (const [vp, width, height] of viewports) {
      const name = `${pg.replace('.html', '')}/${vp}`;
      const page = await browser.newPage({ viewport: { width, height }, colorScheme: scheme });
      // Erreurs réseau/JS : identiques sur chaque viewport, on ne les note qu'une fois.
      page.on('console', m => m.type() === 'error' && !m.text().startsWith('Failed to load resource') && issues.push(`console : ${m.text()}`));
      page.on('pageerror', e => issues.push(`JS : ${e.message}`));
      page.on('response', r => r.status() >= 400 && issues.push(`${r.status()} ${r.url().replace(url, '/')}`));
      await page.goto(url + pg, { waitUntil: 'load' });
      await page.waitForTimeout(300);
      const r = await page.evaluate(() => {
        const out = {};
        out.overflow = document.documentElement.scrollWidth > innerWidth;
        out.wide = [...document.querySelectorAll('body *')]
          .filter(e => e.getBoundingClientRect().right > innerWidth + 1)
          .slice(0, 5).map(e => e.tagName.toLowerCase() + (e.className ? '.' + String(e.className).split(' ')[0] : ''));
        out.noAlt = [...document.images].filter(i => !i.hasAttribute('alt')).map(i => i.src);
        out.badAnchors = [...document.querySelectorAll('a[href^="#"]')]
          .map(a => a.getAttribute('href')).filter(h => h.length > 1 && !document.querySelector(h));
        out.emptyLinks = [...document.querySelectorAll('a, button')]
          .filter(e => !e.textContent.trim() && !e.getAttribute('aria-label')).length;
        out.h1 = document.querySelectorAll('h1').length;
        const count = l => document.querySelectorAll(`body [lang="${l}"]`).length;
        out.langEn = count('en'); out.langFr = count('fr');
        return out;
      });
      const tag = `[${name}/${scheme}]`;
      if (r.overflow) issues.push(`${tag} scroll horizontal (éléments : ${r.wide.join(', ')})`);
      if (scheme === 'light' && vp === 'desktop') {
        if (r.langEn !== r.langFr) issues.push(`${pg} : ${r.langEn} blocs EN vs ${r.langFr} blocs FR (traduction manquante ?)`);
        r.noAlt.forEach(s => issues.push(`${pg} : image sans alt : ${s}`));
        r.badAnchors.forEach(h => issues.push(`${pg} : ancre cassée : ${h}`));
        if (r.emptyLinks) issues.push(`${pg} : ${r.emptyLinks} lien(s)/bouton(s) sans texte ni aria-label`);
        if (r.h1 !== 1) issues.push(`${pg} : ${r.h1} balise(s) h1 (attendu : 1)`);
      }
      await page.screenshot({ path: path.join(outDir, `${name.replace('/', '-')}-${scheme}.png`), fullPage: true });
      await page.close();
    }
  }
  await browser.close();
  server.close();
  const uniq = [...new Set(issues)];
  console.log(uniq.length ? `${uniq.length} problème(s) :\n- ` + uniq.join('\n- ') : 'OK : aucun problème détecté');
  console.log(`Captures : ${outDir}`);
});
