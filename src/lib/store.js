import { useSyncExternalStore } from 'react';

const KEY = 'medterm.v1';
/** Leitner 상자별 복습 간격(일) */
const INTERVALS = [0, 1, 2, 4, 7, 15, 30];
export const MASTER_BOX = 3;

function defaults() {
  return {
    srs: {}, // id → { b: box, d: dueDay, c: correct, w: wrong }
    steps: {}, // chId → { learn: true, flash: true, quiz: 85, ... }
    wrong: {}, // id → count
    days: [], // 학습한 날짜(dayNum)
    exams: [], // { at, score, total, chapters }
    last: null, // 마지막으로 본 단원
    settings: { theme: 'auto', autoSpeak: false, rate: 0.9, spellInput: 'type' },
  };
}

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}');
    const d = defaults();
    return { ...d, ...raw, settings: { ...d.settings, ...(raw.settings || {}) } };
  } catch {
    return defaults();
  }
}

let state = load();
const listeners = new Set();

function emit() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* 저장 공간 부족 등 무시 */
  }
  listeners.forEach((l) => l());
}

export function update(fn) {
  const next = { ...state };
  fn(next);
  state = next;
  emit();
}

export const getState = () => state;
const subscribe = (l) => (listeners.add(l), () => listeners.delete(l));
export const useStore = () => useSyncExternalStore(subscribe, getState);

export function dayNum(date = new Date()) {
  return Math.floor((date.getTime() - date.getTimezoneOffset() * 60000) / 86400000);
}

function touchDay(s) {
  const t = dayNum();
  if (!s.days.includes(t)) s.days = [...s.days.slice(-400), t];
}

/** 플래시카드 자기평가: 0 모름 · 1 헷갈림 · 2 앎 */
export function gradeCard(id, level) {
  update((s) => {
    const r = { b: 0, d: 0, c: 0, w: 0, ...(s.srs[id] || {}) };
    if (level === 0) {
      r.b = 0;
      r.w++;
    } else if (level === 1) {
      r.b = Math.max(1, r.b);
      r.c++;
    } else {
      r.b = Math.min(INTERVALS.length - 1, r.b + 1);
      r.c++;
    }
    r.d = dayNum() + INTERVALS[r.b];
    s.srs = { ...s.srs, [id]: r };
    touchDay(s);
  });
}

/** 퀴즈·쓰기·조립 결과 기록. wrongMode면 맞힌 문제를 오답노트에서 뺀다 */
export function recordAnswer(id, ok, { wrongMode = false } = {}) {
  update((s) => {
    const r = { b: 0, d: 0, c: 0, w: 0, ...(s.srs[id] || {}) };
    if (ok) {
      r.c++;
      if (r.b < MASTER_BOX) r.b++;
    } else {
      r.w++;
      r.b = 0;
    }
    r.d = dayNum() + INTERVALS[r.b];
    s.srs = { ...s.srs, [id]: r };
    const w = { ...s.wrong };
    if (!ok) w[id] = (w[id] || 0) + 1;
    else if (wrongMode) delete w[id];
    s.wrong = w;
    touchDay(s);
  });
}

export function markStep(chId, step, value = true) {
  update((s) => {
    const cur = s.steps[chId] || {};
    const prev = cur[step];
    const v = typeof value === 'number' ? Math.max(typeof prev === 'number' ? prev : 0, value) : value;
    s.steps = { ...s.steps, [chId]: { ...cur, [step]: v } };
  });
}

export function setLast(chId) {
  if (state.last !== chId) update((s) => (s.last = chId));
}

export function setSetting(k, v) {
  update((s) => (s.settings = { ...s.settings, [k]: v }));
}

export function removeWrong(id) {
  update((s) => {
    const w = { ...s.wrong };
    delete w[id];
    s.wrong = w;
  });
}

export function addExam(rec) {
  update((s) => (s.exams = [rec, ...s.exams].slice(0, 20)));
}

export function resetAll() {
  state = { ...defaults(), settings: state.settings };
  emit();
}

export function exportData() {
  return JSON.stringify(state, null, 2);
}

export function importData(json) {
  const d = JSON.parse(json);
  if (typeof d !== 'object' || !d.srs) throw new Error('형식이 올바르지 않아요');
  state = { ...defaults(), ...d };
  emit();
}

export const isMastered = (s, id) => (s.srs[id]?.b || 0) >= MASTER_BOX;
export const isSeen = (s, id) => !!s.srs[id];
export const isDue = (s, id) => {
  const r = s.srs[id];
  return !!r && r.d <= dayNum();
};

export function streak(s) {
  const set = new Set(s.days);
  let n = 0;
  let d = dayNum();
  if (!set.has(d)) d--; // 오늘 아직 안 했어도 어제까지 이어졌으면 유지
  while (set.has(d)) {
    n++;
    d--;
  }
  return n;
}
