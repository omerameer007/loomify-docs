// Builds the Loomify documentation site: static HTML in the repo root, ready for GitHub Pages.
// Usage: node build.mjs [path to the theme's docs/merchant-guide.md]
// With a path, the guide is copied to src/guide.md first; otherwise the existing src/guide.md is used.
// No dependencies: a small Markdown reader for the subset the guide uses.
import { readFileSync, writeFileSync, copyFileSync, existsSync } from 'node:fs';

const site = JSON.parse(readFileSync('site.json', 'utf8'));
if (process.argv[2]) copyFileSync(process.argv[2], 'src/guide.md');
const guide = readFileSync('src/guide.md', 'utf8').replace(/\r\n/g, '\n');

// ---------- Markdown ----------
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const slug = (s) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '').replace(/[^a-z0-9\s.-]/g, '').trim().replace(/[\s.]+/g, '-').replace(/-+/g, '-');

function inline(text) {
  // Code spans first, so their contents stay literal
  return text.split(/(`[^`]+`)/).map((part) => {
    if (/^`[^`]+`$/.test(part)) return `<code>${esc(part.slice(1, -1))}</code>`;
    let s = esc(part);
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${u}"${/^https?:/.test(u) ? ' rel="noopener"' : ''}>${t}</a>`);
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\*)/g, '$1<em>$2</em>');
    return s;
  }).join('');
}

function blocks(lines) {
  const out = [];
  let i = 0;
  const isTable = (k) => /^\s*\|/.test(lines[k] || '') && /^\s*\|[\s:|-]+\|\s*$/.test(lines[k + 1] || '');
  const listRe = /^(\s*)([-*]|\d+\.)\s+(.*)$/;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    if (/^\s*```/.test(line)) {
      const indent = line.match(/^\s*/)[0].length; const body = []; i++;
      while (i < lines.length && !/^\s*```/.test(lines[i])) body.push(lines[i++].slice(indent));
      i++; out.push(`<pre><code>${esc(body.join('\n'))}</code></pre>`); continue;
    }
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) { const lvl = h[1].length; const html = inline(h[2]); out.push({ h: lvl, html, id: slug(h[2]) }); i++; continue; }
    if (/^-{3,}\s*$/.test(line)) { i++; continue; }
    if (isTable(i)) {
      const row = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => inline(c.trim()));
      const head = row(lines[i]); i += 2; const rows = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(row(lines[i++]));
      out.push(`<div class="table"><table><thead><tr>${head.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    const li = line.match(listRe);
    if (li) {
      const ordered = /\d/.test(li[2]); const base = li[1].length; const items = [];
      while (i < lines.length) {
        const m = lines[i].match(listRe);
        if (m && m[1].length === base && /\d/.test(m[2]) === ordered) {
          const item = [m[3]]; i++;
          // Continuation: indented lines, or blank lines followed by indented lines
          while (i < lines.length) {
            if (!lines[i].trim()) { if (lines[i + 1] && /^\s{2,}\S/.test(lines[i + 1]) && !(lines[i + 1].match(listRe)?.[1].length === base)) { item.push(''); i++; continue; } break; }
            if (/^\s{2,}/.test(lines[i]) && !(lines[i].match(listRe) && lines[i].match(listRe)[1].length === base)) { item.push(lines[i].replace(/^\s{2,3}/, '')); i++; continue; }
            if (lines[i].match(listRe) || /^\s*\|/.test(lines[i]) || /^#/.test(lines[i])) break;
            item.push(lines[i]); i++; // lazy continuation
          }
          items.push(item);
        } else break;
        while (i < lines.length && !lines[i].trim() && lines[i + 1]?.match(listRe)?.[1].length === base) i++;
      }
      const tag = ordered ? 'ol' : 'ul';
      out.push(`<${tag}>${items.map((it) => {
        const inner = blocks(it).map(render).join('');
        return `<li>${it.length === 1 ? inline(it[0]) : inner.replace(/^<p>([\s\S]*?)<\/p>/, '$1')}</li>`;
      }).join('')}</${tag}>`);
      continue;
    }
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|\s*```|-{3,}\s*$|\s*\|)/.test(lines[i]) && !lines[i].match(listRe)) para.push(lines[i++].trim());
    out.push(`<p>${inline(para.join(' '))}</p>`);
  }
  return out;
}
const render = (b) => (typeof b === 'string' ? b : `<h${b.h} id="${b.id}">${b.html}</h${b.h}>`);

// ---------- Pages ----------
// Split the guide at its numbered chapters ("## 1. Getting started")
const PAGES = [
  { n: 1, file: 'index.html', nav: 'Getting started' },
  { n: 2, file: 'theme-settings.html', nav: 'Theme settings' },
  { n: 3, file: 'header-menus-footer.html', nav: 'Header, menus and footer' },
  { n: 4, file: 'sections.html', nav: 'Homepage and page sections' },
  { n: 5, file: 'product-page.html', nav: 'Product page' },
  { n: 6, file: 'product-data.html', nav: 'Product data' },
  { n: 7, file: 'collection-search-journal.html', nav: 'Collection, search and Journal' },
  { n: 8, file: 'bag-and-cart.html', nav: 'Bag and cart' },
  { n: 9, file: 'customer-accounts.html', nav: 'Customer accounts' },
  { n: 10, file: 'page-templates.html', nav: 'Page templates' },
  { n: 11, file: 'troubleshooting.html', nav: 'Troubleshooting and FAQ' },
];
const EXTRA = [
  { file: 'support.html', nav: 'Support', src: 'src/support.md' },
  { file: 'changelog.html', nav: 'Changelog', src: 'src/changelog.md' },
];

const chapters = {}; let intro = []; let cur = null;
for (const line of guide.split('\n')) {
  const m = line.match(/^##\s+(\d+)\.\s+(.*)$/);
  if (m) { cur = +m[1]; chapters[cur] = { title: m[2], lines: [] }; continue; }
  if (cur) chapters[cur].lines.push(line); else intro.push(line);
}
// Intro: keep the opening paragraph, drop the title and the plain contents list
intro = intro.filter((l) => !/^#\s/.test(l));
const introText = intro.join('\n').split(/\nContents\n/)[0];

// Subsection anchors for cross-references ("section 6.9" -> product-data.html#6-9-...)
const anchors = {};
for (const p of PAGES) for (const l of chapters[p.n].lines) {
  const m = l.match(/^###\s+(\d+\.\d+)\s+(.*)$/);
  if (m) anchors[m[1]] = `${p.file}#${slug(`${m[1]} ${m[2]}`)}`;
}
const pageOf = (n) => PAGES.find((p) => p.n === +n)?.file;
function crossLink(html) {
  return html.replace(/\b(sections?) (\d+(?:\.\d+)?)((?:,? and | or )(\d+(?:\.\d+)?))?/g, (all, word, a, rest, b) => {
    const href = (x) => anchors[x] || pageOf(x.split('.')[0]);
    const link = (x) => (href(x) ? `<a href="${href(x)}">${x}</a>` : x);
    return `${word} ${link(a)}${rest ? rest.replace(b, link(b)) : ''}`;
  });
}

const css = readFileSync('src/style.css', 'utf8');
const nav = (active) => `<details class="contents"><summary>Contents</summary>${navList(active, 'Documentation, phone')}</details><div class="rail">${navList(active, 'Documentation')}</div>`;
const navList = (active, label) => `<nav aria-label="${label}">
  <ol class="rail__list">${PAGES.map((p) => `<li><a href="${p.file}"${p.file === active ? ' aria-current="page"' : ''}><span class="rail__no">${String(p.n).padStart(2, '0')}</span>${p.nav}</a></li>`).join('')}</ol>
  <ul class="rail__extra">${EXTRA.map((p) => `<li><a href="${p.file}"${p.file === active ? ' aria-current="page"' : ''}>${p.nav}</a></li>`).join('')}</ul>
</nav>`;

function page({ file, title, no, body, prev, next }) {
  const pager = (prev || next) ? `<nav class="pager" aria-label="Previous and next">${prev ? `<a class="pager__prev" href="${prev.file}"><span>Previous</span>${prev.nav}</a>` : '<span></span>'}${next ? `<a class="pager__next" href="${next.file}"><span>Next</span>${next.nav}</a>` : ''}</nav>` : '';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} · ${site.title}</title>
<meta name="description" content="How to set up and use the ${site.theme} Shopify theme by ${site.author}.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400&family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400&family=Work+Sans:wght@400;500&display=swap" rel="stylesheet">
<style>${css}</style>
</head>
<body>
<a class="skip" href="#content">Skip to content</a>
<header class="masthead">
  <a class="masthead__name" href="index.html">${site.theme}</a>
  <span class="masthead__meta">Documentation · v${site.version}</span>
  <a class="masthead__support" href="support.html">Support</a>
</header>
<div class="layout">
  ${nav(file)}
  <main id="content" class="content">
    ${no ? `<p class="running-head">${no} — ${title}</p>` : ''}
    ${body}
    ${pager}
  </main>
</div>
<footer class="colophon"><span>${site.theme} · a Shopify theme by ${site.author}</span><a href="support.html">Support</a></footer>
</body>
</html>
`;
}

const written = [];
PAGES.forEach((p, idx) => {
  const ch = chapters[p.n];
  let body = blocks(ch.lines).map(render).join('\n');
  if (p.n === 1) body = `<h1>${site.title}</h1>\n${blocks(introText.split('\n')).map(render).join('\n')}\n<h2 id="getting-started">${ch.title}</h2>\n${body}`;
  else body = `<h1>${inline(ch.title)}</h1>\n${body}`;
  body = crossLink(body);
  const html = page({ file: p.file, title: p.n === 1 ? ch.title : ch.title, no: String(p.n).padStart(2, '0'), body, prev: PAGES[idx - 1], next: PAGES[idx + 1] || EXTRA[0] });
  writeFileSync(p.file, html); written.push(p.file);
});

for (const p of EXTRA) {
  let md = readFileSync(p.src, 'utf8').replace(/\r\n/g, '\n');
  const contact = [];
  if (site.supportForm) contact.push(`[Open the support form](${site.supportForm})`);
  if (site.supportEmail) contact.push(`Or email [${site.supportEmail}](mailto:${site.supportEmail}).`);
  if (!contact.length && p.file === 'support.html') console.warn('WARNING: site.json has no supportForm or supportEmail; the Support page has no way to contact you.');
  md = md.replace('{{CONTACT}}', contact.join('\n\n') || '**Contact details coming soon.**').replace('{{REPLY_TIME}}', site.replyTime);
  let body = blocks(md.split('\n')).map(render).join('\n');
  body = body.replace('<a href="' + site.supportForm + '" rel="noopener">Open the support form</a>', `<a class="button" href="${site.supportForm}" rel="noopener">Open the support form</a>`);
  const title = md.match(/^#\s+(.*)$/m)[1];
  writeFileSync(p.file, page({ file: p.file, title, body })); written.push(p.file);
}
writeFileSync('.nojekyll', '');
console.log(`built ${written.length} pages: ${written.join(', ')}`);
