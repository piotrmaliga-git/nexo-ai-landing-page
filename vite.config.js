import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  experimental: {
    // Prerendered HTML and the client bundle must emit identical asset URLs that work under any Pages subpath.
    renderBuiltUrl(filename, { hostType }) {
      return hostType === 'js' ? { runtime: JSON.stringify(`./${filename}`) } : { relative: true };
    },
  },
  test: {
    include: ['src/**/*.test.ts'],
  },
});
