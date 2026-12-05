// Derleme sonrası çalışır: her sayfayı tam HTML olarak dist/ içine yazar ve sitemap.xml üretir.
// Böylece Google, Bing ve JavaScript çalıştırmayan yapay zekâ botları içeriği doğrudan okuyabilir.
import { execSync } from 'node:child_process';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const SITE = 'https://www.ridvankarsli.com';
const PAGES = ['/', '/about', '/projects', '/contact']; // yeni sayfa eklerken buraya da ekleyin
const LANGUAGES = ['tr', 'en'];
const DEFAULT_LANGUAGE = 'tr';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const localize = (p, lang) => (lang === DEFAULT_LANGUAGE ? p : p === '/' ? `/${lang}` : `/${lang}${p}`);
const fileFor = (url) => (url === '/' ? 'index.html' : `${url.slice(1)}.html`); // /en/about -> en/about.html

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const template = await readFile(path.join(dist, 'index.html'), 'utf8');

function renderPage(url) {
  const { html, head, htmlAttributes } = render(url);
  return template
    .replace(/<html[^>]*>/, `<html ${htmlAttributes}>`)
    .replace('<!--app-head-->', head)
    .replace('<div id="root"></div>', `<div id="root" data-path="${url}">${html}</div>`);
}

async function write(file, contents) {
  const target = path.join(dist, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, contents);
}

for (const lang of LANGUAGES) {
  for (const page of PAGES) {
    const url = localize(page, lang);
    await write(fileFor(url), renderPage(url));
    console.log(`prerender: ${url}`);
  }
}

// Vercel bulunamayan her adres için 404.html dosyasını gerçek 404 durum koduyla sunar.
await write('404.html', renderPage('/__sayfa-bulunamadi__'));
console.log('prerender: 404.html');

// Site haritası: her sayfa, iki dildeki karşılıklarıyla birlikte.
// lastmod, kaynak kodundaki son değişikliğin tarihidir (git yoksa yazılmaz).
let lastmod = '';
try {
  lastmod = execSync('git log -1 --format=%cs -- src public', { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] })
    .toString()
    .trim();
} catch {
  // git bulunamadı
}

const urls = LANGUAGES.flatMap((lang) =>
  PAGES.map((page) => {
    const alternates = LANGUAGES.map(
      (l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${localize(page, l)}"/>`,
    );
    alternates.push(
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${localize(page, DEFAULT_LANGUAGE)}"/>`,
    );
    return [
      '  <url>',
      `    <loc>${SITE}${localize(page, lang)}</loc>`,
      ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
      ...alternates,
      '  </url>',
    ].join('\n');
  }),
);

await write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`,
);
console.log('sitemap.xml yazıldı');

await rm(ssrDir, { recursive: true, force: true });
