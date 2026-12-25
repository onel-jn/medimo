import { getState } from './store.js';

export const hasTTS = typeof window !== 'undefined' && 'speechSynthesis' in window;

let voice = null;
function pickVoice() {
  if (!hasTTS) return null;
  const vs = window.speechSynthesis.getVoices();
  voice =
    vs.find((v) => v.lang === 'en-US' && /Google|Samantha|Aria|Jenny|Natural/i.test(v.name)) ||
    vs.find((v) => v.lang === 'en-US') ||
    vs.find((v) => v.lang?.startsWith('en')) ||
    null;
  return voice;
}
if (hasTTS) {
  pickVoice();
  window.speechSynthesis.onvoiceschanged = pickVoice;
}

/** 'cardi/o' → 'cardio', '-itis' → 'itis', 'a-, an-' → 'a, an' */
export function speakable(text) {
  return text
    .replace(/\(.*?\)/g, ' ')
    .replace(/\//g, '')
    .replace(/(^|\s)-|-(\s|,|$)/g, '$1$2')
    .replace(/₂/g, '2')
    .replace(/–/g, ' to ')
    .trim();
}

export function speak(text, lang = 'en-US') {
  if (!hasTTS || !text) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(lang.startsWith('en') ? speakable(text) : text);
  u.lang = lang;
  u.rate = getState().settings.rate || 0.9;
  if (lang.startsWith('en') && (voice || pickVoice())) u.voice = voice;
  synth.speak(u);
}
