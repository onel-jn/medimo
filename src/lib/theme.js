import { useStore } from './store.js';
import { useMedia } from './util.js';

export function useIsDark() {
  const theme = useStore().settings.theme;
  const sysDark = useMedia('(prefers-color-scheme: dark)');
  return theme === 'dark' || (theme === 'auto' && sysDark);
}
