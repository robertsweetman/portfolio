// Non-blocking accessibility check for the built mdBook site.
// Scans every page with axe-core against WCAG 2.2 AA, writes a summary
// for the GitHub Actions job and a JSON report, and always exits 0.
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.argv[2] || 'mdbook/book');
const reportFile = process.argv[3] || 'a11y-report.json';
const skip = new Set(['404.html', 'print.html', 'toc.html']);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.woff': 'font/woff', '.json': 'application/json' };

function serve() {
  const server = http.createServer((req, res) => {
    const file = path.join(root, decodeURIComponent(req.url.split('?')[0]));
    if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise(r => server.listen(0, () => r(server)));
}

async function main() {
  const pages = fs.readdirSync(root).filter(f => f.endsWith('.html') && !skip.has(f)).sort();
  const server = await serve();
  const base = `http://localhost:${server.address().port}`;
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const results = {};
  for (const p of pages) {
    const page = await context.newPage();
    await page.goto(`${base}/${p}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1500); // let Mermaid diagrams render
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    results[p] = r.violations.map(v => ({ id: v.id, impact: v.impact, help: v.help, helpUrl: v.helpUrl, count: v.nodes.length,
      examples: v.nodes.slice(0, 5).map(n => ({ target: n.target.join(' '), html: n.html.slice(0, 200) })) }));
    await page.close();
  }
  await browser.close();
  server.close();
  fs.writeFileSync(reportFile, JSON.stringify(results, null, 2));

  const rules = {};
  for (const [p, vs] of Object.entries(results)) for (const v of vs) {
    rules[v.id] ??= { impact: v.impact, help: v.help, helpUrl: v.helpUrl, count: 0, pages: [] };
    rules[v.id].count += v.count;
    rules[v.id].pages.push(p);
  }
  const lines = ['## Accessibility check (WCAG 2.2 AA, non-blocking)', '',
    `Scanned ${pages.length} pages with axe-core.`, ''];
  if (!Object.keys(rules).length) lines.push('No violations found.');
  else {
    lines.push('| Rule | Impact | Occurrences | Pages |', '|:-----|:-------|:------------|:------|');
    for (const [id, r] of Object.entries(rules).sort((a, b) => b[1].count - a[1].count)) {
      lines.push(`| [${id}](${r.helpUrl}): ${r.help} | ${r.impact} | ${r.count} | ${r.pages.length} |`);
      console.log(`::warning title=Accessibility (${id})::${r.help}: ${r.count} occurrences on ${r.pages.length} pages`);
    }
    lines.push('', `Full details are in the \`${path.basename(reportFile)}\` artifact.`);
  }
  const summary = lines.join('\n') + '\n';
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
  console.log(summary);
}

main().catch(e => {
  console.log(`::warning title=Accessibility check::Check could not run: ${e.message}`);
}).finally(() => process.exit(0));
