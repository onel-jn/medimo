import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' : GitHub Pages 저장소 이름과 상관없이 동작 (해시 라우팅 사용)
export default defineConfig({
  plugins: [react()],
  base: './',
});
