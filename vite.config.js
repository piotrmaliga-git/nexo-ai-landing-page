import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const define = {};

  if (env.EMAILJS_TEMPLATE_ID !== undefined) {
    define['import.meta.env.VITE_EMAILJS_TEMPLATE_ID'] = JSON.stringify(env.EMAILJS_TEMPLATE_ID);
  }
  if (env.EMAILJS_PUBLIC_KEY !== undefined) {
    define['import.meta.env.VITE_EMAILJS_PUBLIC_KEY'] = JSON.stringify(env.EMAILJS_PUBLIC_KEY);
  }

  return {
    base: '/',
    define,
    test: {
      include: ['src/**/*.test.ts'],
    },
  };
});
