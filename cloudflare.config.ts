import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'red-radiation',
    compatibilityDate: '2026-12-01',
  },
});