export default defineNuxtConfig({
  compatibilityDate: '2025-05-01',
  css: ['@workspace/styles'],
  devtools: { enabled: true },
  sourcemap: {
    server: true,
    client: true
  },
  typescript: {
    strict: true
  },
  vite: {
    build: {
      sourcemap: true
    },
    css: {
      devSourcemap: true
    },
    server: {
      fs: {
        allow: ['../..']
      }
    }
  }
});
