import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { matchesSearch } from '../src/lib/search.ts';

const lab = '王明 · HKU · vision, EEG/MEG · Looking for Ph.D. students, post-doctoral researchers and RAs';
for (const query of ['', '  ', 'EEG vision', '王明 ＨＫＵ', 'phd MEG', 'postdocs', 'research assistant']) {
  assert.ok(matchesSearch(lab, query), query);
}
assert.equal(matchesSearch(lab, 'vision Shanghai'), false);
assert.ok(matchesSearch('Research assistants in linguistics', 'RA'));
assert.ok(matchesSearch('Summer internships', 'intern'));
assert.equal(matchesSearch('Internal models of Internet use', 'intern'), false);
assert.ok(matchesSearch('Seeking collaborators', 'collaborator'));
assert.ok(matchesSearch('Seeking a collaborator', 'collaborators'));
assert.equal(matchesSearch('In collaboration with other labs', 'collaborator'), false);

// Check what the browser can actually search, independent of card order and roster size.
if (existsSync('dist/labs/index.html')) {
  const { parse } = await import('yaml');
  const html = readFileSync('dist/labs/index.html', 'utf8');
  const cards = Array.from(html.matchAll(/\bdata-text="([^"]*)"/g), (m) => m[1]);
  for (const file of readdirSync('data/labs').filter((name) => name.endsWith('.yml'))) {
    const entry = parse(readFileSync(`data/labs/${file}`, 'utf8'));
    if (entry.draft) continue;
    const query = [entry.pi, entry.institution_short, entry.looking_for].join(' ');
    assert.ok(cards.some((text) => matchesSearch(text, query)), `Missing search terms in ${file}`);
  }
  console.log('Built directory search fields passed.');
}
console.log('Directory search checks passed.');
