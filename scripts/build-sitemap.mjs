import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const origin = 'https://orkestic.com';
const paths = ['/', '/en/', '/comparar/', '/en/compare/'];
for (const folder of ['comparar', 'en/compare']) {
  for (const entry of readdirSync(join(root, folder), { withFileTypes: true })) {
    if (entry.isDirectory() && /^[a-z0-9-]+$/.test(entry.name) &&
        existsSync(join(root, folder, entry.name, 'index.html'))) {
      paths.push('/' + folder + '/' + entry.name + '/');
    }
  }
}
for (const path of paths) {
  if (!existsSync(join(root, path, 'index.html'))) throw new Error('Missing page: ' + path);
}
const urls = [...new Set(paths)].sort().map(path => origin + path);
const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map(url => '  <url><loc>' + url + '</loc></url>\n').join('') + '</urlset>\n';
const file = join(root, 'sitemap.xml');
if (process.argv.includes('--check')) {
  const existing = readFileSync(file, 'utf8');
  const actual = [...existing.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]).sort();
  if (JSON.stringify(actual) !== JSON.stringify(urls)) {
    console.error('Sitemap desactualizado. Ejecuta node scripts/build-sitemap.mjs');
    process.exit(1);
  }
  console.log('Sitemap correcto: ' + urls.length + ' URLs');
} else {
  writeFileSync(file, xml);
  console.log('Sitemap generado: ' + urls.length + ' URLs');
}
