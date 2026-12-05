import path from 'node:path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vite';
import { siteMeta } from './src/lib/siteMeta.ts';

function siteMetaHtmlPlugin(): Plugin {
  return {
    name: 'site-meta-html',
    transformIndexHtml(html) {
      return html
        .replace('%SITE_TITLE%', `${siteMeta.name} — ${siteMeta.tagline}`)
        .replace('%SITE_DESCRIPTION%', siteMeta.description);
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  base: '/maazhubelectonics/',
  plugins: [react(), tailwindcss(), siteMetaHtmlPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
});
