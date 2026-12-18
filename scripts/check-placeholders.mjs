import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
const hits = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (/\.(html|xml|json|txt)$/.test(name)) {
      const text = readFileSync(path, 'utf8');
      if (text.includes('[[FILL:')) hits.push(path);
    }
  }
}

walk(dist);

if (hits.length && !process.env.ALLOW_PLACEHOLDERS) {
  console.error('Placeholders found in:\n' + hits.join('\n'));
  process.exit(1);
}

if (hits.length) {
  console.warn(`Placeholders allowed for this draft build:\n${hits.join('\n')}`);
} else {
  console.log('No placeholders in dist.');
}
