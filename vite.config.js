import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Yerelde test edilen çerez onayı (CMP) betiği yalnızca `npm run dev` sırasında sayfaya eklenir.
// Canlı sitede localhost adresine istek atıp hata vermesin ve sayfanın açılmasını geciktirmesin diye
// üretim derlemesine girmez. Canlı CMP adresi hazır olduğunda buraya üretim için ayrıca eklenebilir.
const devOnlyCmp = {
  name: 'dev-only-cmp',
  apply: 'serve',
  transformIndexHtml() {
    return [
      {
        tag: 'script',
        attrs: {
          src: 'http://localhost:5174/cmp.js',
          'data-site-id': 'ybc_ixuaXvpu9NHfQ6m6',
          'data-api-base': 'http://localhost:8080',
        },
        injectTo: 'head',
      },
    ];
  },
};

export default defineConfig({
  plugins: [react(), devOnlyCmp],
  base: '/',
  server: {
    port: 5174,
    open: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
  // Derleme sırasındaki HTML üretimi için: bu paket CommonJS olduğundan SSR paketine dahil edilir.
  ssr: {
    noExternal: ['react-helmet-async'],
  },
});
