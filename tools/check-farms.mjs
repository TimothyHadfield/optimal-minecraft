// Data checks for the Farms section. Run: node tools/check-farms.mjs
// Every farm has a verdict and a reason, every corrected fact keeps its source, nothing points nowhere.
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const F = join(dirname(fileURLToPath(import.meta.url)), '..', 'farms');
const read = (f) => JSON.parse(readFileSync(join(F, f), 'utf8'));
const data = read('farms.json'), farms = data.farms, plan = read('plan.json').entries, route = read('route.json');
const tricks = read('tricks.json').tricks, trades = read('trades.json');
const bad = [];
const ok = (c, msg) => { if (!c) bad.push(msg); };
const isUrl = (u) => /^https:\/\/\S+$/.test(u || '');
const by = (n) => farms.find((f) => f.n === n) || { outputs: [], gotchas: [] };
const rate = (n, item) => (by(n).outputs.find((o) => o.item.startsWith(item)) || {}).rate_per_hour;

// no farm was removed
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
for (const n of [...range(1, 27), ...range(101, 142), ...range(201, 215)]) ok(farms.some((f) => f.n === n), `farm ${n} is missing`);
ok(new Set(farms.map((f) => f.n)).size === farms.length, 'two farms share a number');
ok(data.meta.count === farms.length, `meta.count says ${data.meta.count}, there are ${farms.length}`);

// verdicts
const refs = new Set([...farms.map((f) => 'farm:' + f.n), ...tricks.map((t) => 'trick:' + t.id)]);
for (const f of farms) {
  const p = plan['farm:' + f.n] || {};
  ok(['worth', 'late', 'skip'].includes(p.verdict), `farm ${f.n}: no verdict`);
  ok(typeof p.why === 'string' && p.why.length >= 15 && p.why.length <= 130, `farm ${f.n}: reason missing or too long`);
  ok(!/#\d/.test(p.why || ''), `farm ${f.n}: reason uses a number the page never shows`);
  if (p.better) {
    const b = p.better;
    ok(b.label && b.note, `farm ${f.n}: other design needs a label and a note`);
    ok(b.ref ? refs.has(b.ref) && b.ref !== 'farm:' + f.n : isUrl(b.url) && b.name, `farm ${f.n}: other design points nowhere`);
    if (b.ref) ok((plan[b.ref] || {}).verdict !== 'skip', `farm ${f.n}: sends people to a farm marked skip`);
  }
  for (const c of f.corrections || []) {
    ok(c.fact && c.was && c.now && /^\d{4}-\d\d-\d\d$/.test(c.checked || ''), `farm ${f.n}: correction is incomplete`);
    ok((c.sources || []).length >= 1 && c.sources.every(isUrl), `farm ${f.n}: correction has no source link`);
    ok(c.official || (c.sources || []).length >= 2, `farm ${f.n}: "${c.fact}" needs two sources or an official one`);
  }
}
const ranks = farms.map((f) => (plan['farm:' + f.n] || {}).rank).sort((a, b) => a - b);
ok(ranks.every((r, i) => r === i + 1), 'ranks are not 1, 2, 3 ... without gaps');

// warnings on farms the game broke, or that nobody vouches for in this version
for (const n of [9, 13, 20, 21, 22, 23]) {
  ok((plan['farm:' + n] || {}).warn, `farm ${n}: no warning`);
  ok((plan['farm:' + n] || {}).verdict !== 'worth', `farm ${n}: marked worth building`);
}

// the corrected facts themselves
const fixed = (n) => ok((by(n).corrections || []).length, `farm ${n}: changed without a recorded correction`);
[12, 14, 19, 20, 22, 23, 24, 212, 213].forEach(fixed);
ok(rate(12, 'bartering drops') === 18000, 'bartering still shows the burst speed as an hourly rate');
ok(rate(14, 'prismarine_shard') === 41000 && rate(14, 'prismarine_crystals') === 16500 && rate(14, 'cod') === 16500, 'guardian drops are the pre-1.18 rates');
ok(!by(24).outputs.some((o) => o.item === 'name_tag'), 'trading hall still lists name tags');
ok(by(19).gotchas.some((g) => /spear/i.test(g)), 'gold farm has no spear warning');
ok(rate(215, 'redstone') === 8000, 'no witch farm');
ok(/26\.4\.1/.test(data.meta.game_version || ''), 'game version is not 26.4.1');
ok(!/in snapshots/.test(trades.meta.version_detail), 'trades still say 26.4 is in snapshots');
const crop = route.steps.find((s) => s.ref === 'farm:203').have.find((h) => h.icon === 'carrot');
ok(crop.count === '454/h', `route promises ${crop.count} carrots, the farm record measured 454`);

// pictures: every farm has one, except those that say so
for (const f of farms) {
  const p = plan['farm:' + f.n] || {};
  if (p.pic === false) continue;
  ok(existsSync(join(F, p.pic || f.pic || `pics/farm-${f.n}.jpg`)), `farm ${f.n}: picture file missing`);
}

const count = (v) => farms.filter((f) => (plan['farm:' + f.n] || {}).verdict === v).length;
console.log(`${farms.length} farms: ${count('worth')} worth it, ${count('late')} build late, ${count('skip')} skip`);
if (bad.length) { console.error(`${bad.length} problems\n- ` + bad.slice(0, 40).join('\n- ')); process.exit(1); }
console.log('all checks passed');
