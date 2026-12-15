import './style.css';

interface Theory {
  id: string;
  title: string;
  short: string;
  claim: string;
  evidence: string[];
  icon: string;
  num: number;
  thing: string;
  who: string;
}

const THEORIES: Theory[] = [
  {
    id: 'phantom',
    title: 'The Phantom Time Hypothesis',
    short: 'Phantom Time',
    claim: 'The years 614 to 911 never happened. Charlemagne was invented. It is actually around 1729 right now.',
    evidence: ['Suspiciously few buildings from those years', 'The calendar "doesn\'t add up"', 'Have YOU met Charlemagne?'],
    icon: '🏰',
    num: 297,
    thing: 'the missing 297 years',
    who: 'Charlemagne',
  },
  {
    id: 'finland',
    title: 'Finland Does Not Exist',
    short: 'Finland',
    claim: 'There is only sea where Finland should be. Japan and Russia invented it to share the fishing.',
    evidence: ['Nokia is "Finnish". Nokia phones are indestructible. Like a lie.', 'Every "Finn" you met was an actor', 'Too many lakes. Lakes are just pretend sea.'],
    icon: '🌊',
    num: 5,
    thing: 'the Baltic fishing deal',
    who: 'the so-called Finns',
  },
  {
    id: 'bielefeld',
    title: 'Die Bielefeld-Verschwörung',
    short: 'Bielefeld',
    claim: 'The German city of Bielefeld does not exist. "They" put it on the maps and road signs.',
    evidence: ['You don\'t know anyone from Bielefeld', 'You have never been to Bielefeld', 'Name one thing in Bielefeld. See?'],
    icon: '🏘️',
    num: 1994,
    thing: 'the Bielefeld road signs',
    who: 'people from Bielefeld',
  },
  {
    id: 'birds',
    title: 'Birds Aren\'t Real',
    short: 'Birds',
    claim: 'Every bird was replaced by a surveillance drone between 1959 and 2001.',
    evidence: ['They sit on power lines. To recharge.', 'They poop on cars. Tracking devices.', 'Pigeons nod. Like they\'re receiving.'],
    icon: '🐦',
    num: 1959,
    thing: 'the bird drone program',
    who: 'the pigeons',
  },
  {
    id: 'moon',
    title: 'The Moon Landing Was Staged',
    short: 'Moon Landing',
    claim: 'Apollo 11 was filmed in a studio. With a very good lighting crew.',
    evidence: ['The flag waves. There\'s no wind on the moon.', 'No stars in the sky', 'Why haven\'t they "gone back"?'],
    icon: '🌕',
    num: 1969,
    thing: 'the moon film set',
    who: 'the lighting crew',
  },
  {
    id: 'flat',
    title: 'The Earth Is Flat',
    short: 'Flat Earth',
    claim: 'The Earth is a disc. The Antarctic ice wall keeps the oceans in.',
    evidence: ['Look at the horizon. Flat.', 'Water lies flat in a glass', 'You\'ve never seen the curve with your own eyes'],
    icon: '🥞',
    num: 360,
    thing: 'the ice wall',
    who: 'globe salesmen',
  },
  {
    id: 'area51',
    title: 'Area 51',
    short: 'Area 51',
    claim: 'Alien spacecraft and bodies are kept in a Nevada base. Officially: "a test site".',
    evidence: ['Armed guards. For a "test site".', 'It wasn\'t on any map until 2013', 'Named 51 to hide Areas 1 to 50'],
    icon: '👽',
    num: 51,
    thing: 'Hangar 18',
    who: 'the men in black',
  },
  {
    id: 'paul',
    title: 'Paul Is Dead',
    short: 'Paul Is Dead',
    claim: 'Paul McCartney died in 1966. The winner of a lookalike contest replaced him.',
    evidence: ['Barefoot on the Abbey Road cover', '"Turn me on, dead man" played backwards', 'The new one is suspiciously good at bass'],
    icon: '🎸',
    num: 1966,
    thing: 'the Abbey Road clues',
    who: 'Paul\'s double',
  },
  {
    id: 'avril',
    title: 'Avril Was Replaced',
    short: 'Avril',
    claim: 'Avril Lavigne was replaced by a body double called Melissa around 2003.',
    evidence: ['She stopped wearing ties', 'Her face got "different"', 'She wrote "Melissa" on her hand. Allegedly.'],
    icon: '👔',
    num: 2003,
    thing: 'the Melissa swap',
    who: 'Melissa',
  },
  {
    id: 'denver',
    title: 'Denver Airport\'s Bunkers',
    short: 'Denver Airport',
    claim: 'Below Denver International Airport there are tunnels and bunkers for the end of the world.',
    evidence: ['16 months late and $2 billion over budget', 'A blue horse with glowing red eyes', 'The horse fell on its own sculptor'],
    icon: '🐎',
    num: 1995,
    thing: 'the tunnels under Denver',
    who: 'Blucifer the horse',
  },
  {
    id: 'mattress',
    title: 'Mattress Firm Is a Front',
    short: 'Mattress Firm',
    claim: 'Mattress shops are everywhere and always empty. They must be laundering money.',
    evidence: ['Three on one crossroads', 'You have never seen anyone buy a mattress', 'Always a "sale". Always.'],
    icon: '🛏️',
    num: 3,
    thing: 'the empty mattress shops',
    who: 'the mattress salesmen',
  },
  {
    id: 'shakespeare',
    title: 'Shakespeare Didn\'t Write Shakespeare',
    short: 'Shakespeare',
    claim: 'A glover\'s son from Stratford could not have written all that. Someone else did.',
    evidence: ['He spelled his own name six ways', 'No manuscripts. Not one.', 'His will mentions a bed, not a single play'],
    icon: '🪶',
    num: 1616,
    thing: 'the ghostwriters',
    who: 'Shakespeare',
  },
];

const SPECIAL: Record<string, string> = {
  'birds|moon': 'The birds were on the film set. Someone had to hold the boom mic.',
  'birds|denver': 'The blue horse is the charging station.',
  'bielefeld|finland': 'Bielefeld is IN Finland. Which also doesn\'t exist. Checkmate.',
  'phantom|shakespeare': 'He wrote it all in the 297 missing years. That\'s why nobody saw him.',
  'avril|paul': 'Same agency. Same double. Same eyeliner.',
  'flat|moon': 'You can\'t land on the moon from a plate. You\'d slide off the edge.',
  'area51|moon': 'The moon set was in Hangar 18. Ask anyone. They\'ll say no.',
  'denver|mattress': 'The mattresses go IN. Nothing comes OUT. Where do they go? Under Denver.',
  'finland|flat': 'Finland is where the edge is. That\'s why nobody comes back.',
  'bielefeld|phantom': 'Bielefeld was "founded" in 1214. 1214 − 297 = 917. Close enough.',
  'area51|birds': 'Area 51 makes the birds. Area 50 makes the eggs.',
  'mattress|paul': 'Paul was buried in a Mattress Firm. Showroom model.',
  'avril|birds': 'Melissa is a bird. Think about it. "Sk8er Boi". Sky. Birds.',
  'area51|phantom': 'The 297 years are in a box in Area 51. Labelled "misc".',
};

const pick = <T,>(xs: T[]): T => xs[Math.floor(Math.random() * xs.length)]!;

function connectionNote(a: Theory, b: Theory): string {
  const key = [a.id, b.id].sort().join('|');
  if (SPECIAL[key]) return SPECIAL[key];
  if (Math.random() < 0.5) [a, b] = [b, a];
  const la = a.short.replace(/\W/g, '').length;
  const lb = b.short.replace(/\W/g, '').length;
  const templates = [
    `${a.num} + ${b.num} = ${a.num + b.num}. Look it up. Actually, don't.`,
    `Nobody has ever seen ${a.who} and ${b.who} in the same room.`,
    `${a.short} was a DISTRACTION from ${b.short}.`,
    `Who paid for ${a.thing}? Same people behind ${b.thing}.`,
    `"${a.short}": ${la} letters. "${b.short}": ${lb}. Difference: ${Math.abs(la - lb)}. Think about it.`,
    `${Math.max(a.num, b.num)} − ${Math.min(a.num, b.num)} = ${Math.abs(a.num - b.num)}. Coincidence??`,
    `Why does nobody talk about ${a.thing} AND ${b.thing}? Exactly.`,
    `Follow the money: ${a.thing} → ${b.thing} → ???`,
    `${a.who} knew. ${b.who} knew. Now YOU know.`,
  ];
  return pick(templates);
}

const LEVELS = [
  { at: 0, label: 'Just curious' },
  { at: 2, label: 'Asking questions' },
  { at: 5, label: 'Doing my own research' },
  { at: 9, label: 'They are watching' },
  { at: 14, label: 'IT\'S ALL CONNECTED' },
];
const MAX = 14;

const CLIPPINGS = [
  'LOCAL MAN ASKS TOO MANY QUESTIONS',
  'PIGEON SEEN BLINKING',
  'NOBODY FROM BIELEFELD AT OWN SURPRISE PARTY',
  'MATTRESS SHOP OPENS NEXT TO MATTRESS SHOP',
  'MOON "STILL THERE," SAYS MOON',
];

// ---------- DOM ----------

const app = document.querySelector<HTMLElement>('#app');
if (app === null) throw new Error('Missing #app in index.html');

app.innerHTML = `
  <div class="board" id="board">
    <header class="sign">
      <h1>The Public Detective</h1>
      <p>Drag red string from one case to another. Tap a case to open its file.</p>
    </header>
    <div class="clippings" id="clippings"></div>
    <svg class="strings" id="strings"></svg>
    <div class="cards" id="cards"></div>
    <div class="notes" id="notes"></div>
    <footer class="meter">
      <div class="meter-label">Paranoia: <b id="level">Just curious</b></div>
      <div class="meter-bar"><div class="meter-fill" id="fill"></div></div>
      <button type="button" id="reset">Burn the evidence</button>
    </footer>
    <div class="stamp" id="stamp">IT'S ALL<br />CONNECTED</div>
    <p class="satire">Satire. No birds were harmed. Birds can't be harmed. They're not real.</p>
  </div>
  <dialog class="file" id="file">
    <div class="file-inner">
      <span class="classified">CLASSIFIED</span>
      <h2 id="file-title"></h2>
      <p class="file-claim" id="file-claim"></p>
      <h3>The evidence</h3>
      <ul id="file-evidence"></ul>
      <p class="file-links" id="file-links"></p>
      <button type="button" id="file-close">Pin it back</button>
    </div>
  </dialog>
`;

const $ = <T extends Element>(sel: string) => document.querySelector<T>(sel)!;
const board = $<HTMLDivElement>('#board');
const cardsEl = $<HTMLDivElement>('#cards');
const svg = $<SVGSVGElement>('#strings');
const notesEl = $<HTMLDivElement>('#notes');
const levelEl = $<HTMLElement>('#level');
const fillEl = $<HTMLDivElement>('#fill');
const stamp = $<HTMLDivElement>('#stamp');
const dialog = $<HTMLDialogElement>('#file');

interface Link {
  a: string;
  b: string;
  note: HTMLDivElement;
  path: SVGPathElement;
}
const links: Link[] = [];
const cardEls = new Map<string, HTMLDivElement>();
const SVGNS = 'http://www.w3.org/2000/svg';

for (const [i, text] of CLIPPINGS.entries()) {
  const c = document.createElement('div');
  c.className = `clipping clip-${i}`;
  c.innerHTML = `<span>THE DAILY TRUTH</span>${text}`;
  $('#clippings').append(c);
}

for (const t of THEORIES) {
  const card = document.createElement('div');
  card.className = 'card';
  card.dataset.id = t.id;
  card.style.setProperty('--tilt', `${(Math.random() * 8 - 4).toFixed(1)}deg`);
  card.innerHTML = `
    <span class="pin"></span>
    <div class="photo">${t.icon}</div>
    <h2>${t.title}</h2>
    <p>${t.evidence[0]}</p>
  `;
  cardsEl.append(card);
  cardEls.set(t.id, card);
}

function layout() {
  const w = board.clientWidth;
  const narrow = w < 720;
  const cols = narrow ? 2 : 4;
  const rows = Math.ceil(THEORIES.length / cols);
  board.style.minHeight = narrow ? `${rows * 260 + 260}px` : `${Math.max(860, window.innerHeight)}px`;
  const h = board.clientHeight;
  const top = narrow ? 220 : Math.max(150, h * 0.17);
  const bottom = 110;
  const cellW = w / cols;
  const cellH = (h - top - bottom) / rows;
  THEORIES.forEach((t, i) => {
    const el = cardEls.get(t.id)!;
    const col = i % cols;
    const row = Math.floor(i / cols);
    const seed = Math.sin(i * 91.7) * 0.5;
    const cw = el.offsetWidth;
    const ch = el.offsetHeight;
    const x = col * cellW + (cellW - cw) / 2 + seed * cellW * 0.18;
    const y = top + row * cellH + (cellH - ch) / 2 + Math.cos(i * 13.3) * cellH * 0.12;
    el.style.left = `${Math.max(6, Math.min(w - cw - 6, x))}px`;
    el.style.top = `${y}px`;
  });
  redraw();
}

function pinPoint(id: string): { x: number; y: number } {
  const pin = cardEls.get(id)!.querySelector('.pin')!.getBoundingClientRect();
  const b = board.getBoundingClientRect();
  return { x: pin.left + pin.width / 2 - b.left, y: pin.top + pin.height / 2 - b.top };
}

function curve(p: { x: number; y: number }, q: { x: number; y: number }) {
  const d = Math.hypot(q.x - p.x, q.y - p.y);
  const c = { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 + Math.min(120, d * 0.18) };
  const mid = { x: (p.x + 2 * c.x + q.x) / 4, y: (p.y + 2 * c.y + q.y) / 4 };
  return { d: `M ${p.x} ${p.y} Q ${c.x} ${c.y} ${q.x} ${q.y}`, mid };
}

function redraw() {
  svg.setAttribute('width', String(board.clientWidth));
  svg.setAttribute('height', String(board.clientHeight));
  for (const l of links) {
    const { d, mid } = curve(pinPoint(l.a), pinPoint(l.b));
    l.path.setAttribute('d', d);
    l.note.style.left = `${mid.x}px`;
    l.note.style.top = `${mid.y}px`;
  }
}

function makePath(extra = ''): SVGPathElement {
  const p = document.createElementNS(SVGNS, 'path');
  p.setAttribute('class', `string ${extra}`);
  svg.append(p);
  return p;
}

function connect(a: string, b: string) {
  const existing = links.find((l) => (l.a === a && l.b === b) || (l.a === b && l.b === a));
  const ta = THEORIES.find((t) => t.id === a)!;
  const tb = THEORIES.find((t) => t.id === b)!;
  if (existing) {
    existing.note.textContent = pick([
      'Already connected. That\'s how deep this goes.',
      'Connected TWICE. Even worse than we thought.',
      'Double string. Double truth.',
    ]);
    existing.note.classList.remove('pop');
    void existing.note.offsetWidth;
    existing.note.classList.add('pop');
    bump(0.5);
    return;
  }
  const note = document.createElement('div');
  note.className = 'note pop';
  note.style.setProperty('--tilt', `${(Math.random() * 10 - 5).toFixed(1)}deg`);
  note.textContent = connectionNote(ta, tb);
  notesEl.append(note);
  const path = makePath();
  links.push({ a, b, note, path });
  for (const id of [a, b]) {
    const el = cardEls.get(id)!;
    el.classList.remove('thump');
    void el.offsetWidth;
    el.classList.add('thump');
  }
  redraw();
  bump(1);
}

let paranoia = 0;
function bump(n: number) {
  paranoia = Math.min(MAX, paranoia + n);
  const lvl = [...LEVELS].reverse().find((l) => paranoia >= l.at)!;
  const idx = LEVELS.indexOf(lvl);
  levelEl.textContent = lvl.label;
  fillEl.style.width = `${(paranoia / MAX) * 100}%`;
  board.dataset.level = String(idx);
  if (paranoia >= MAX && !stamp.classList.contains('on')) {
    stamp.classList.add('on');
    for (let i = 0; i < 4; i++) setTimeout(flyBird, i * 700);
  }
}

$<HTMLButtonElement>('#reset').addEventListener('click', () => {
  for (const l of links) {
    l.path.remove();
    l.note.remove();
  }
  links.length = 0;
  paranoia = 0;
  stamp.classList.remove('on');
  bump(0);
});

// ---------- dragging string ----------

let drag: { id: string; startX: number; startY: number; moved: boolean; path: SVGPathElement | null } | null = null;

cardsEl.addEventListener('pointerdown', (e) => {
  const card = (e.target as Element).closest<HTMLDivElement>('.card');
  if (!card) return;
  e.preventDefault();
  card.setPointerCapture(e.pointerId);
  drag = { id: card.dataset.id!, startX: e.clientX, startY: e.clientY, moved: false, path: null };
  card.classList.add('grabbed');
});

cardsEl.addEventListener('pointermove', (e) => {
  if (!drag) return;
  if (!drag.moved && Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) > 8) {
    drag.moved = true;
    drag.path = makePath('live');
  }
  if (drag.path) {
    const b = board.getBoundingClientRect();
    const { d } = curve(pinPoint(drag.id), { x: e.clientX - b.left, y: e.clientY - b.top });
    drag.path.setAttribute('d', d);
    for (const el of cardEls.values()) el.classList.remove('target');
    const over = targetAt(e.clientX, e.clientY);
    if (over && over !== drag.id) cardEls.get(over)!.classList.add('target');
  }
});

function targetAt(x: number, y: number): string | null {
  for (const [id, el] of cardEls) {
    const r = el.getBoundingClientRect();
    if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return id;
  }
  return null;
}

function endDrag(e: PointerEvent) {
  if (!drag) return;
  const d = drag;
  drag = null;
  for (const el of cardEls.values()) el.classList.remove('grabbed', 'target');
  d.path?.remove();
  if (!d.moved) {
    if (e.type === 'pointerup') openFile(d.id);
    return;
  }
  const over = targetAt(e.clientX, e.clientY);
  if (over && over !== d.id) connect(d.id, over);
}
cardsEl.addEventListener('pointerup', endDrag);
cardsEl.addEventListener('pointercancel', endDrag);

// ---------- case file ----------

function openFile(id: string) {
  const t = THEORIES.find((x) => x.id === id)!;
  $('#file-title').textContent = t.title;
  $('#file-claim').textContent = t.claim;
  $('#file-evidence').innerHTML = t.evidence.map((ev) => `<li>${ev}</li>`).join('');
  const n = links.filter((l) => l.a === id || l.b === id).length;
  $('#file-links').textContent =
    n === 0 ? 'Not connected to anything. Yet.' : `Connected to ${n} other case${n === 1 ? '' : 's'}. Suspicious.`;
  dialog.showModal();
}
$<HTMLButtonElement>('#file-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (e) => {
  if (e.target === dialog) dialog.close();
});

// ---------- the birds are watching ----------

function flyBird() {
  const bird = document.createElement('div');
  bird.className = 'drone';
  bird.innerHTML = '<span class="body">🐦</span><span class="led"></span>';
  const fromLeft = Math.random() < 0.5;
  bird.style.top = `${10 + Math.random() * 70}%`;
  bird.classList.add(fromLeft ? 'ltr' : 'rtl');
  bird.style.animationDuration = `${5 + Math.random() * 4}s`;
  board.append(bird);
  bird.addEventListener('animationend', () => bird.remove());
}

setInterval(() => {
  const lvl = Number(board.dataset.level ?? 0);
  if (lvl >= 2 && Math.random() < 0.15 * lvl) flyBird();
}, 4000);

window.addEventListener('resize', layout);
document.fonts?.ready.then(layout);
layout();
bump(0);
