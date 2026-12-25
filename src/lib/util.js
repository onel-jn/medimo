import { useEffect, useState } from 'react';

export function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

/** 철자 비교용: 대소문자·공백·하이픈·슬래시·아포스트로피 무시 */
export const norm = (s) =>
  (s || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\s\-/'’.,()₂]/g, '');

/** 영어 용어 정답 후보 ('a-, an-' → ['a-, an-', 'a-', 'an-']) */
export function answersFor(en) {
  const list = [en, ...en.split(/,\s*/)];
  return [...new Set(list.map(norm))].filter(Boolean);
}

/** LCS로 맞은 글자 위치 표시: [{ch, ok}] */
export function diff(user, correct) {
  const a = user.split('');
  const b = correct.split('');
  const al = a.map((c) => c.toLowerCase());
  const bl = b.map((c) => c.toLowerCase());
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      dp[i][j] = al[i] === bl[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const ua = a.map((ch) => ({ ch, ok: false }));
  const cb = b.map((ch) => ({ ch, ok: false }));
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (al[i] === bl[j]) {
      ua[i].ok = true;
      cb[j].ok = true;
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  return { user: ua, correct: cb };
}

export function useKey(handler, deps = []) {
  useEffect(() => {
    const fn = (e) => {
      if (e.isComposing || e.metaKey || e.ctrlKey || e.altKey) return;
      // 포커스된 버튼에서 Enter/Space는 버튼의 기본 클릭에 맡긴다 (중복 실행 방지)
      const tag = e.target?.tagName;
      if ((e.key === 'Enter' || e.key === ' ') && (tag === 'BUTTON' || tag === 'A' || tag === 'SELECT')) return;
      if (e.key === ' ' && tag === 'INPUT') return;
      handler(e);
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export function useMedia(q) {
  const [m, setM] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const fn = () => setM(mq.matches);
    mq.addEventListener('change', fn);
    return () => mq.removeEventListener('change', fn);
  }, [q]);
  return m;
}

export const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

export const josa = (word, a, b) => {
  const c = word.charCodeAt(word.length - 1);
  if (c < 0xac00 || c > 0xd7a3) return word + b;
  return word + ((c - 0xac00) % 28 ? a : b);
};
