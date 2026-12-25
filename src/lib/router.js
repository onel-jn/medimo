import { useSyncExternalStore } from 'react';

const sub = (cb) => {
  window.addEventListener('hashchange', cb);
  return () => window.removeEventListener('hashchange', cb);
};
const get = () => window.location.hash.replace(/^#\/?/, '');

/** '#/ch/c01/quiz' → ['ch', 'c01', 'quiz'] */
export function useRoute() {
  const h = useSyncExternalStore(sub, get);
  return h.split('?')[0].split('/').filter(Boolean);
}

export const go = (path) => {
  window.location.hash = '#/' + path.replace(/^\/+/, '');
};

export const back = (fallback = '') => {
  if (window.history.length > 1 && document.referrer !== undefined) window.history.back();
  else go(fallback);
};
