import d1 from '../data/01-basics.js';
import d2 from '../data/02-musculoskeletal.js';
import d3 from '../data/03-organs.js';
import d4 from '../data/04-systems.js';
import d5 from '../data/05-extra.js';
import LATIN from '../data/latin.js';

export const CAT = {
  c: { label: '개념', tone: 'gray' },
  p: { label: '접두사', tone: 'blue' },
  r: { label: '어근', tone: 'indigo' },
  s: { label: '접미사', tone: 'violet' },
  w: { label: '용어 분석', tone: 'teal' },
  a: { label: '해부·생리', tone: 'green' },
  y: { label: '증상', tone: 'orange' },
  d: { label: '질환', tone: 'red' },
  x: { label: '검사', tone: 'cyan' },
  t: { label: '수술·처치', tone: 'pink' },
  b: { label: '약어', tone: 'yellow' },
  pl: { label: '복수형', tone: 'gray' },
};
export const CAT_ORDER = ['c', 'p', 'r', 's', 'w', 'a', 'y', 'd', 'x', 't', 'b', 'pl'];

/** 'peri:주위+card:심장' → [{p:'peri', m:'주위'}, ...] */
function parseParts(an) {
  if (!an || !an.includes(':')) return [];
  return an
    .split('+')
    .map((s) => {
      const i = s.indexOf(':');
      return { p: s.slice(0, i).trim(), m: s.slice(i + 1).trim() };
    })
    .filter((x) => x.p && x.m);
}

function parseChapter(ch) {
  const terms = [];
  const seen = new Set();
  ch.terms.split('\n').forEach((raw) => {
    const line = raw.trim();
    if (!line || line.startsWith('#')) return;
    const f = line.split('|').map((s) => s.trim());
    let cat = f[0];
    let star = false;
    if (cat.startsWith('*')) {
      star = true;
      cat = cat.slice(1);
    }
    if (!CAT[cat]) return;
    const an = f[3] && f[3] !== '—' ? f[3] : '';
    const t = { cat, star, en: f[1], ko: f[2], an, note: f[4] || '', ch: ch.id };
    t.id = `${ch.id}:${cat}:${t.en}`;
    if (seen.has(t.id)) return;
    seen.add(t.id);
    // 해부 구조는 라틴어를 메인(en)으로, 영어는 eng로 보관 (id는 영어 기준 유지)
    if (cat === 'a' && LATIN[t.en]) {
      t.eng = t.en;
      t.en = LATIN[t.en];
    }
    t.parts = parseParts(an);
    // 'w' 처럼 구성이 있는 용어 중 결합모음(o)만 있는 조각은 조립용으로 표시
    t.buildable = t.parts.length >= 2;
    terms.push(t);
  });
  return { ...ch, terms };
}

export const CHAPTERS = [...d1, ...d2, ...d3, ...d4, ...d5].map(parseChapter).sort((a, b) => a.no - b.no);
export const ALL = CHAPTERS.flatMap((c) => c.terms);
export const BY_ID = Object.fromEntries(ALL.map((t) => [t.id, t]));
export const CH_BY_ID = Object.fromEntries(CHAPTERS.map((c) => [c.id, c]));
export const PART_GROUPS = ['기초', '계통', '심화'];

/** 조립·분석 문제의 오답 보기용 구성요소 사전 (조각 → 뜻) */
export const PART_DICT = (() => {
  const m = new Map();
  ALL.forEach((t) =>
    t.parts.forEach(({ p, m: mean }) => {
      if (mean === '결합모음') return;
      const k = p.toLowerCase();
      if (!m.has(k)) m.set(k, { p, m: mean });
    })
  );
  return [...m.values()];
})();
