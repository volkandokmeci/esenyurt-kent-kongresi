// Her sayfayı hazır HTML olarak yazar: arama motorları içeriği görür, sunucuda yönlendirme ayarı gerekmez.
import { mkdirSync, readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { render, ROUTES, metaFor, SITE } from '../.ssr/entry-server.js';

const tpl = readFileSync('dist/index.html', 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const url = SITE.url.replace(/\/+$/, '');
const page = (path) => {
  const m = metaFor(path);
  const loc = url + (path === '/' ? '/' : path + '/');
  const head = [
    m.desc && `<meta name="description" content="${esc(m.desc)}" />`,
    (!m.found || !SITE.index) && '<meta name="robots" content="noindex" />',
    `<meta property="og:title" content="${esc(m.title)}" />`, m.desc && `<meta property="og:description" content="${esc(m.desc)}" />`,
    '<meta property="og:type" content="website" />', '<meta property="og:locale" content="tr_TR" />', `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
    url && m.found && `<link rel="canonical" href="${loc}" />`, url && m.found && `<meta property="og:url" content="${loc}" />`,
    url && `<meta property="og:image" content="${url}/og.png" />`, url && '<meta name="twitter:card" content="summary_large_image" />',
  ].filter(Boolean).join('\n    ');
  return tpl.replace(/<title>.*?<\/title>/, `<title>${esc(m.title)}</title>`).replace('<!--head-->', () => head).replace('<!--app-->', () => render(path));
};
for (const r of ROUTES) { const d = 'dist' + (r === '/' ? '' : r); mkdirSync(d, { recursive: true }); writeFileSync(`${d}/index.html`, page(r)); }
writeFileSync('dist/404.html', page('/404'));
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n${url ? `Sitemap: ${url}/sitemap.xml\n` : ''}`);
if (url) writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${ROUTES.map((r) => `<url><loc>${url}${r === '/' ? '/' : r + '/'}</loc></url>`).join('\n')}\n</urlset>\n`);
if (existsSync('.ssr')) rmSync('.ssr', { recursive: true });
console.log(`${ROUTES.length} sayfa hazır.${url ? '' : ' UYARI: src/site.config.ts içinde url boş; site haritası ve paylaşım görseli üretilmedi.'}`);
