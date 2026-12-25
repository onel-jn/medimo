import { ALL, CAT, PART_DICT } from './data.js';
import { answersFor, norm, pick, shuffle } from './util.js';

const group = (cat) => (['p', 'r', 's'].includes(cat) ? 'part' : ['b', 'pl', 'c'].includes(cat) ? cat : 'term');

const tokens = (ko) =>
  new Set(
    ko
      .replace(/\(.*?\)/g, ' ')
      .split(/[,·/\s]+/)
      .map((s) => s.replace(/^~/, '').trim())
      .filter((s) => s.length > 0)
  );

/** 뜻이 겹치는 항목(예: quadri-·tetra- 모두 '넷')은 오답 보기에서 제외 */
function synonym(a, b) {
  if (norm(a.en) === norm(b.en) || norm(a.ko) === norm(b.ko)) return true;
  if (group(a.cat) === 'term') return false;
  const ta = tokens(a.ko);
  for (const x of tokens(b.ko)) if (ta.has(x)) return true;
  return false;
}

/** 같은 계열에서 오답 보기 n개 고르기 (같은 단원 우선) */
function distract(t, n, getText) {
  const answer = norm(getText(t));
  const g = group(t.cat);
  const used = new Set([answer]);
  const out = [];
  const tiers = [
    // 라틴어 용어는 라틴어끼리 보기를 구성 (영어 보기와 섞이면 정답이 티 나므로)
    ...(t.eng ? [ALL.filter((x) => x.eng && x.ch === t.ch), ALL.filter((x) => x.eng)] : []),
    // 같은 분류(해부는 해부끼리, 질환은 질환끼리)를 먼저: 같은 단원 → 다른 단원
    ALL.filter((x) => x.ch === t.ch && x.cat === t.cat),
    ALL.filter((x) => x.cat === t.cat),
    ALL.filter((x) => x.ch === t.ch && group(x.cat) === g),
    ALL.filter((x) => group(x.cat) === g),
    ALL,
  ];
  for (const tier of tiers) {
    for (const x of shuffle(tier)) {
      if (out.length >= n) return out;
      const txt = getText(x);
      const k = norm(txt);
      if (!txt || used.has(k) || x.id === t.id || synonym(t, x)) continue;
      used.add(k);
      out.push(txt);
    }
  }
  return out;
}

function fakePlurals(t) {
  const en = t.en;
  const stem = en.replace(/(oma|a|us|um|is|ix|ex|ax|yx|nx|on|en)$/, '');
  const forms = [stem + 'ae', stem + 'i', stem + 'a', stem + 'es', stem + 'ices', en + 's', en + 'es', stem + 'ata', stem + 'ges', stem + 'ina'];
  const ans = norm(t.an);
  return shuffle([...new Set(forms)].filter((f) => norm(f) !== ans && f !== en)).slice(0, 3);
}

const mcq = (t, kind, prompt, ask, answer, wrongs, extra = {}) => ({
  type: 'mc',
  kind,
  t,
  prompt,
  ask,
  choices: shuffle([{ text: answer, ok: true }, ...wrongs.map((text) => ({ text, ok: false }))]),
  ...extra,
});

export function makeMC(t, kind) {
  const label = CAT[t.cat].label;
  if (t.cat === 'pl') {
    return mcq(t, 'plural', t.en, `'${t.ko}'의 복수형은?`, t.an, fakePlurals(t), { promptLang: 'en' });
  }
  if (kind === 'analyze') {
    const ps = t.parts.filter((p) => p.m !== '결합모음');
    const part = pick(ps);
    const wrongs = shuffle(PART_DICT.filter((d) => d.m !== part.m && !ps.some((q) => q.m === d.m)))
      .map((d) => d.m)
      .filter((m, i, a) => a.indexOf(m) === i)
      .slice(0, 3);
    return mcq(t, 'analyze', t.en, `'${part.p}'의 뜻은?`, part.m, wrongs, { promptLang: 'en', highlight: part.p });
  }
  if (kind === 'ko2en') {
    const ask = t.cat === 'b' ? '알맞은 약어는?' : group(t.cat) === 'part' ? `알맞은 ${label}는?` : t.eng ? '알맞은 라틴어 용어는?' : '알맞은 의학용어는?';
    return mcq(t, 'ko2en', t.ko, ask, t.en, distract(t, 3, (x) => x.en), { choiceLang: 'en' });
  }
  const ask = t.cat === 'b' ? '이 약어의 뜻은?' : group(t.cat) === 'part' ? `이 ${label}의 뜻은?` : '이 용어의 뜻은?';
  return mcq(t, 'en2ko', t.en, ask, t.ko, distract(t, 3, (x) => x.ko), { promptLang: 'en' });
}

function randomKind(t) {
  if (t.cat === 'pl') return 'plural';
  const kinds = ['en2ko', 'en2ko', 'ko2en'];
  if (t.parts.filter((p) => p.m !== '결합모음').length >= 2 && t.cat !== 'b') kinds.push('analyze');
  return pick(kinds);
}

export function makeSpell(t) {
  if (t.cat === 'pl') {
    return { type: 'spell', t, prompt: `${t.en}`, ask: `'${t.ko}'의 복수형을 쓰세요`, target: t.an, answers: [norm(t.an)] };
  }
  const ask = t.cat === 'b' ? '약어를 쓰세요' : t.eng ? '라틴어로 쓰세요' : `${group(t.cat) === 'part' ? CAT[t.cat].label : '용어'} 철자를 쓰세요`;
  // 같은 뜻의 다른 항목(예: nephr/o · ren/o = 콩팥)도 정답으로 인정
  const same = ALL.filter((x) => x.id !== t.id && group(x.cat) === group(t.cat) && norm(x.ko) === norm(t.ko));
  const base = [...answersFor(t.en), ...same.flatMap((x) => answersFor(x.en))];
  // 근육은 'musculus'를 생략해도 정답
  const answers = [...new Set([...base, ...base.filter((a) => a.startsWith('musculus')).map((a) => a.slice(8))])];
  const alt = same.map((x) => x.en);
  return { type: 'spell', t, prompt: t.ko, ask, target: t.en, answers, alt };
}

/** 결합모음(o)은 앞 조각에 붙여 'cardi/o' 형태의 칩으로 만든다 */
export function buildChips(t) {
  const chips = [];
  t.parts.forEach((p) => {
    if (p.m === '결합모음' && chips.length) chips[chips.length - 1].p += '/' + p.p;
    else chips.push({ ...p });
  });
  return chips.map((c, i) => ({ ...c, key: 'a' + i }));
}

export function makeBuild(t) {
  const answer = buildChips(t);
  const have = new Set(answer.map((c) => norm(c.p)));
  const extra = shuffle(PART_DICT.filter((d) => !have.has(norm(d.p))))
    .slice(0, answer.length >= 4 ? 3 : 2)
    .map((d, i) => ({ ...d, key: 'x' + i }));
  return { type: 'build', t, answer, chips: shuffle([...answer, ...extra]) };
}

export function makeQuestions(type, items, n) {
  const list = shuffle(items).slice(0, n);
  if (type === 'quiz') return list.map((t) => makeMC(t, randomKind(t)));
  if (type === 'spell') return list.map(makeSpell);
  if (type === 'build') return list.filter((t) => t.buildable).map(makeBuild);
  // test / exam : 객관식 60% · 쓰기 25% · 조립 15% 혼합
  return list.map((t, i) => {
    const r = (i * 7) % 20;
    if (t.buildable && r < 3) return makeBuild(t);
    if (r < 8 && t.cat !== 'c') return makeSpell(t);
    return makeMC(t, randomKind(t));
  });
}

export const isCorrectSpell = (q, input) => q.answers.includes(norm(input));
