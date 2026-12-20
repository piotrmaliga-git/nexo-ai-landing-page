import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  experimental: {
    renderBuiltUrl(filename, { hostType }) {
      return hostType === 'js' ? { runtime: JSON.stringify(`./${filename}`) } : { relative: true };
    },
  },
  test: {
    include: ['src/**/*.test.ts'],
  },
});
