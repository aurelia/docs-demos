import aurelia from '@aurelia/vite-plugin';
import { defineConfig } from 'vite';

export default defineConfig({
  esbuild: { target: 'es2022' },
  plugins: [aurelia()],
});
