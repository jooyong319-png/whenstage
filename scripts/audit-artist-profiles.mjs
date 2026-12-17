// Run from the project root with Node 24. These checks flag records for review,
// never infer facts from name matches or change public slugs.
import { readFileSync } from 'node:fs';
import { resolveActivity } from '../lib/artistActivity.ts';
import { artistKeysOf } from '../lib/types.ts';

const read = name => JSON.parse(readFileSync('data/' + name + '.json', 'utf8'));
const { bios } = read('artist-bios');
const { aliases } = read('artist-aliases');
const report = { locales: {}, differentYears: [], errors: [] };
const byName = new Map();
const scripts = { ko: /[가-힣]/u, en: /[a-z]/iu, ja: /[ぁ-んァ-ン]/u };

for (const [locale, script] of Object.entries(scripts)) {
  const records = bios[locale];
  const byArtist = new Map();
  for (const g of read('concerts.' + locale).games) {
    for (const key of artistKeysOf(g.developer)) {
      if (!byArtist.has(key)) byArtist.set(key, []);
      byArtist.get(key).push(g);
    }
  }
  const keys = new Set(byArtist.keys());
  const published = [], review = [], candidates = [];
  const names = Object.keys(records);
  const unmatched = names.filter(k => !keys.has(k));
  const missing = [...keys].filter(k => !Object.hasOwn(records, k));
  const texts = new Map();
  const duplicates = [];
  for (const [key, bio] of Object.entries(records)) {
    const id = locale + '/' + key;
    const valid = value => typeof value === 'string' && value.trim() === value &&
      value.length > 0 && !/�|^(?:TBD|undefined|null|미정|未定)$/iu.test(value);
    if (!valid(key) || !valid(bio?.text) || !script.test(bio.text) ||
        !['agency', 'members', 'debut'].every(k => bio[k] === null || valid(bio[k]))) {
      report.errors.push(id);
      continue;
    }
    const events = byArtist.get(key) ?? [];
    if (bio.activity) {
      if (resolveActivity(bio.activity, events) && script.test(bio.activity.text)) published.push(key);
      else review.push(key);
    } else if (new Set(events.filter(g => !g.release_date_approx && g.source_url).map(g => g.release_date)).size >= 2) {
      candidates.push(key);
    }
    if (texts.has(bio.text)) duplicates.push([texts.get(bio.text), key]);
    texts.set(bio.text, key);
    if (!bio.debut) continue;
    const year = bio.debut.match(/(?:19|20)\d{2}/)?.[0];
    if (!year) report.errors.push(id + ' debut');
    for (const name of [key, ...(aliases[key] ?? [])]) {
      const token = name.normalize('NFKC').toLowerCase().replace(/\s+/g, '');
      if (!byName.has(token)) byName.set(token, new Map());
      byName.get(token).set(id, { id, year, debut: bio.debut });
    }
  }
  report.locales[locale] = { total: names.length, routes: keys.size,
    activity: { published, review, candidates },
    matched: names.length - unmatched.length, unmatched, missing, duplicates,
    unbalanced: names.filter(k => (k.match(/[（(]/g)?.length ?? 0) !== (k.match(/[）)]/g)?.length ?? 0)) };
}
const seen = new Set();
for (const group of byName.values()) {
  const ids = JSON.stringify([...group.keys()]);
  if (new Set([...group.values()].map(v => v.year)).size > 1 && !seen.has(ids)) {
    report.differentYears.push([...group.values()]);
    seen.add(ids);
  }
}
console.log(JSON.stringify(report, null, 2));
if (report.errors.length) process.exitCode = 1;
