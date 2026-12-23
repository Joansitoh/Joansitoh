// Factory safety sign with the commit streak: "N days without a break".
//   GITHUB_TOKEN=... node scripts/streak.mjs <login> <out dir>
//   node scripts/streak.mjs --check
import fs from 'node:fs';
import assert from 'node:assert/strict';

const FONT = JSON.parse(fs.readFileSync(new URL('./glyphs.json', import.meta.url), 'utf8')); // Barlow Condensed (OFL), outlined
const THEMES = {
  light: { ink: '#16181d', paper: '#ffffff', muted: '#5b626d', accent: '#ff5a1f' },
  dark: { ink: '#eceef2', paper: '#0d1117', muted: '#a2a9b4', accent: '#ff6d38' },
};

async function query(q, variables) {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}`, 'User-Agent': 'streak-sign' },
    body: JSON.stringify({ query: q, variables }),
  });
  const json = await res.json();
  if (!json.data?.user) throw new Error(`GitHub API ${res.status}: ${JSON.stringify(json.errors ?? json)}`);
  return json.data.user;
}

// every day since the account was created; the API serves at most one year per request
async function allDays(login) {
  const { contributionsCollection: { contributionYears } } = await query('query($login:String!){user(login:$login){contributionsCollection{contributionYears}}}', { login });
  const years = await Promise.all(contributionYears.map(y => query('query($login:String!,$from:DateTime!,$to:DateTime!){user(login:$login){contributionsCollection(from:$from,to:$to){contributionCalendar{weeks{contributionDays{date contributionCount}}}}}}', { login, from: `${y}-01-01T00:00:00Z`, to: `${y}-12-31T23:59:59Z` })));
  return years.flatMap(u => u.contributionsCollection.contributionCalendar.weeks.flatMap(w => w.contributionDays)).map(d => ({ date: d.date, count: d.contributionCount }));
}

function streaks(days, today) {
  const none = { length: 0, from: null, to: null };
  let run = none, longest = none, total = 0, active = 0, best = { count: 0 };
  for (const d of days.filter(d => d.date <= today).sort((a, b) => (a.date < b.date ? -1 : 1))) {
    total += d.count;
    if (d.count && d.date.slice(0, 4) === today.slice(0, 4)) active++;
    if (d.count > best.count) best = d;
    if (d.count) run = { length: run.length + 1, from: run.from ?? d.date, to: d.date };
    else if (d.date !== today) run = none; // today still has time to count
    if (run.length > longest.length) longest = run;
  }
  return { current: run, longest, total, active, best, year: today.slice(0, 4), since: days.map(d => d.date).sort()[0]?.slice(0, 4) };
}

const day = (iso, year = true) => new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', ...(year && { year: 'numeric' }), timeZone: 'UTC' });
const range = s => (s.length < 2 ? (s.from ? day(s.from) : 'No days yet') : `${day(s.from, s.from.slice(0, 4) !== s.to.slice(0, 4))} - ${day(s.to)}`);
const width = (str, size, font = 'semi') => [...str].reduce((w, c) => w + FONT[font][c][0], 0) * size / 100;
function text(str, size, x, y, fill, font = 'semi') {
  let at = 0;
  return `<g fill="${fill}" transform="translate(${x} ${y}) scale(${size / 100})">${[...str].map(c => {
    const [adv, d] = FONT[font][c], g = d && `<path transform="translate(${at.toFixed(1)})" d="${d}"/>`;
    at += adv;
    return g || '';
  }).join('')}</g>`;
}

const fit = (str, size, max, font) => Math.min(size, size * max / width(str, size, font));

function render({ current, longest, total, since, active, best, year }, t) {
  const digits = String(current.length).padStart(3, '0'), W = 138, x0 = 48;
  const cards = [...digits].map((c, i) => {
    const x = x0 + i * (W + 14), idle = i < digits.length - String(current.length).length;
    return `<rect x="${x}" y="52" width="${W}" height="200" rx="16" fill="${idle ? t.paper : t.accent}" stroke="${t.ink}" stroke-width="6"/>`
      + text(c, 208, x + (W - width(c, 208, 'bold')) / 2, 226, idle ? t.muted : t.paper, 'bold')
      + `<path d="M${x} 152h${W}" stroke="${t.ink}" stroke-width="4"/>`;
  }).join('');
  const tx = x0 + digits.length * (W + 14) + 24;
  const big = fit('days without', 100, 1050 - tx);
  const n = v => v.toLocaleString('en-US');
  const stats = [
    ['Best streak', `${n(longest.length)} ${longest.length === 1 ? 'day' : 'days'}`, longest.length && longest.to === current.to ? 'Running right now' : range(longest)],
    ['Best day', n(best.count), best.date ? day(best.date) : 'No days yet'],
    ['Active days', n(active), `In ${year}`],
    ['All time', n(total), `Since ${since}`],
  ].map(([label, value, note], i) => {
    const x = 52 + i * 306;
    return (i ? `<path d="M${x - 28} 312v128" stroke="${t.ink}" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 12"/>` : '')
      + text(label, 38, x, 336, t.ink) + text(value, fit(value, 74, 262, 'bold'), x, 402, t.accent, 'bold') + text(note, fit(note, 34, 262), x, 442, t.muted);
  }).join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 484" role="img" aria-label="Current streak: ${current.length} days. Best streak: ${longest.length} days. Best day: ${best.count} contributions. Active days in ${year}: ${active}. ${total} contributions since ${since}.">
<style>.steam{animation:steam 3s ease-in-out infinite alternate}@keyframes steam{from{opacity:.25;transform:translateY(5px)}to{opacity:1;transform:translateY(-3px)}}@media (prefers-reduced-motion:reduce){.steam{animation:none}}</style>
<rect x="4" y="16" width="1272" height="460" rx="18" fill="none" stroke="${t.ink}" stroke-width="6"/>
<path d="M4 284h1272" stroke="${t.ink}" stroke-width="6"/>
<g transform="translate(1168 88) scale(.86)" fill="none" stroke="${t.ink}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
<path d="M-34 88c0-34 14-46 34-46s34 12 34 46v74h-68z" fill="${t.paper}"/><path d="M-20 162v64h-14M20 162v64h14"/><circle r="38" fill="${t.paper}"/><path d="M-36 -4q-16 6 -2 16" fill="${t.paper}"/>
<path d="M-31 -7h11M-15 -7h11" stroke-width="5"/><path d="M-30 4q5 5 10 0M-14 4q5 5 10 0" stroke-width="3"/><path d="M-22 20h16" stroke-width="5"/>
<path d="M-37 -17a38 38 0 0 1 72 -2z" fill="${t.accent}"/><path d="M-36 -17h-24"/><path d="M28 74q28 24 12 56"/><path d="M-28 76q-14 22 -34 20"/>
<path d="M-92 74h34v36h-34z" fill="${t.accent}"/><path d="M-92 82q-16 0 -16 10t16 10"/>
<g class="steam" stroke="${t.muted}" stroke-width="5"><path d="M-84 60q-7-7 0-14t0-14M-67 60q-7-7 0-14t0-14"/></g></g>
${cards}
${text(current.length === 1 ? 'day without' : 'days without', big, tx, 130, t.ink)}${text('a break', big, tx, 206, t.ink)}
${text(current.from ? `Since ${day(current.from)}` : 'Starting again', 40, tx, 250, t.muted)}
${stats}
</svg>
`;
}

function check() {
  const make = counts => counts.map((count, i) => ({ date: new Date(Date.UTC(2025, 11, 28 + i)).toISOString().slice(0, 10), count }));
  const last = days => days.at(-1).date;
  const cases = [
    [[1, 1, 0, 2, 3, 1], 3, 3], // running, today counted
    [[1, 1, 1, 1, 0, 2, 0], 1, 4], // nothing yet today: yesterday's streak survives
    [[1, 1, 0, 0], 0, 2], // a full day missed: broken
    [[0, 0, 0], 0, 0],
    [Array(1200).fill(1), 1200, 1200],
  ];
  for (const [counts, current, longest] of cases) {
    const days = make(counts), s = streaks(days, last(days));
    assert.deepEqual([s.current.length, s.longest.length, s.total], [current, longest, counts.reduce((a, b) => a + b)]);
    for (const t of Object.values(THEMES)) assert(!/NaN|undefined|Invalid/.test(render(s, t)));
  }
  for (let m = 0; m < 12; m++) text(day(new Date(Date.UTC(2026, m, 28)).toISOString()), 10, 0, 0, '#000'); // every month has its glyphs
  const future = make([1, 1, 0, 0]); // days after today are ignored
  assert.equal(streaks(future, future[1].date).current.length, 2);
  console.log('ok');
}

const [login, out] = process.argv.slice(2);
if (login === '--check') check();
else {
  const s = streaks(await allDays(login), new Date().toISOString().slice(0, 10));
  fs.mkdirSync(out, { recursive: true });
  for (const [name, t] of Object.entries(THEMES)) fs.writeFileSync(`${out}/streak-${name}.svg`, render(s, t));
  console.log(JSON.stringify(s));
}
