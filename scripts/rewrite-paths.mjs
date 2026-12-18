import { readdir, readFile, stat, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

// GitHub Pages project sites live under /<repo>/. Astro's `base` covers its own
// assets, but the site also uses hand-written root-relative URLs. This rewrites
// those in the built HTML/CSS so the same build works at a subpath.
// The env var is deliberately not called BASE_URL: Vite promotes that name into
// import.meta.env.BASE_URL and it would shadow the real base path.
const baseUrl = process.env.SITE_BASE_URL;
const rawBase = baseUrl ? new URL(baseUrl).pathname : process.env.BASE_PATH || '/';
const base =
  rawBase === '/' ? '/' : `/${rawBase.replace(/^\/+|\/+$/g, '')}/`;

if (base !== '/') {
  const dist = 'dist';

  const prefix = (value) => {
    if (!value.startsWith('/') || value.startsWith('//')) return value;
    if (value === base.slice(0, -1) || value.startsWith(base)) return value;
    return `${base.slice(0, -1)}${value}`;
  };

  const rewriteSrcset = (value) =>
    value
      .split(',')
      .map((part) => {
        const bits = part.trim().split(/\s+/);
        bits[0] = prefix(bits[0]);
        return bits.join(' ');
      })
      .join(', ');

  const rewriteCss = (css) =>
    css.replace(/url\((['"]?)(\/[^)'"]*)/g, (_, quote, path) => `url(${quote}${prefix(path)}`);

  const rewriteHtml = (html) => {
    let out = html.replace(
      /\b(href|src|poster|action)="(\/[^"]*)"/g,
      (_, attr, path) => `${attr}="${prefix(path)}"`
    );
    out = out.replace(/\bsrcset="([^"]*)"/g, (_, value) => `srcset="${rewriteSrcset(value)}"`);
    out = out.replace(/url\((['"]?)(\/[^)'"]*)/g, (_, quote, path) => `url(${quote}${prefix(path)}`);
    return out;
  };

  const walk = async (dir) => {
    for (const entry of await readdir(dir)) {
      const full = join(dir, entry);
      const info = await stat(full);
      if (info.isDirectory()) {
        await walk(full);
      } else if (full.endsWith('.html')) {
        await writeFile(full, rewriteHtml(await readFile(full, 'utf8')));
      } else if (full.endsWith('.css')) {
        await writeFile(full, rewriteCss(await readFile(full, 'utf8')));
      }
    }
  };

  await walk(dist);
  console.log(`Rewrote root-relative URLs for base ${base}`);
}
