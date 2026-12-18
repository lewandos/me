import { createServer } from 'node:http';
import { copyFile, readFile, stat, writeFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright-core';
import { PDFDocument } from 'pdf-lib';

const dist = 'dist';
const covers = {
  '/cover/': await readFile('scripts/cover.html', 'utf8'),
  '/cover-de/': await readFile('scripts/cover-de.html', 'utf8'),
};

const jobs = [
  {
    label: 'CV',
    coverRoute: '/cover/',
    bodyRoute: '/cv/',
    coverOut: 'public/downloads/sascha-lewandowski-introduction.pdf',
    bodyOut: '/tmp/sascha-lewandowski-cv-body.pdf',
    out: 'public/downloads/sascha-lewandowski-cv.pdf',
  },
  {
    label: 'Lebenslauf',
    coverRoute: '/cover-de/',
    bodyRoute: '/de/lebenslauf/',
    coverOut: 'public/downloads/sascha-lewandowski-vorstellung.pdf',
    bodyOut: '/tmp/sascha-lewandowski-lebenslauf-body.pdf',
    out: 'public/downloads/sascha-lewandowski-lebenslauf.pdf',
  },
];

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.pdf': 'application/pdf',
};

const server = createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const cover = covers[path] ?? covers[path.replace(/\.html$/, '')];
  if (cover) {
    res.writeHead(200, { 'Content-Type': mime['.html'] });
    res.end(cover);
    return;
  }
  let filePath = path;
  if (filePath.endsWith('/')) filePath += 'index.html';
  const file = normalize(join(dist, filePath));
  try {
    const info = await stat(file);
    if (!info.isFile()) throw new Error('not a file');
    res.writeHead(200, { 'Content-Type': mime[extname(file)] ?? 'application/octet-stream' });
    res.end(await readFile(file));
  } catch {
    res.writeHead(404);
    res.end('Not found');
  }
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage();

for (const job of jobs) {
  await page.goto(`http://127.0.0.1:${port}${job.coverRoute}`, { waitUntil: 'networkidle' });
  await page.emulateMedia({ media: 'print' });
  await page.pdf({ path: job.coverOut, format: 'A4', printBackground: true });

  await page.goto(`http://127.0.0.1:${port}${job.bodyRoute}`, { waitUntil: 'networkidle' });
  await page.emulateMedia({ media: 'print' });
  await page.pdf({ path: job.bodyOut, format: 'A4', printBackground: true });
}

await browser.close();
server.close();

for (const job of jobs) {
  const merged = await PDFDocument.create();
  const cover = await PDFDocument.load(await readFile(job.coverOut));
  const body = await PDFDocument.load(await readFile(job.bodyOut));
  const coverPages = cover.getPageCount();
  for (const p of await merged.copyPages(cover, cover.getPageIndices())) merged.addPage(p);
  for (const p of await merged.copyPages(body, body.getPageIndices())) merged.addPage(p);
  await writeFile(job.out, await merged.save());

  // Keep the current dist preview in sync with the regenerated files.
  await copyFile(job.out, join(dist, 'downloads', job.out.split('/').pop()));
  await copyFile(job.coverOut, join(dist, 'downloads', job.coverOut.split('/').pop()));

  const total = (await PDFDocument.load(await readFile(job.out))).getPageCount();
  console.log(
    `Wrote ${job.coverOut} (${coverPages} page${coverPages === 1 ? '' : 's'}) and ` +
      `${job.out} (${total} pages, cover + ${total - coverPages} ${job.label} pages).`,
  );
}
