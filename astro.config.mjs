// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://torresdigital.co',
  trailingSlash: 'ignore',
  // CSS goes inside each page: it's about 7 KB and saves three requests on a phone connection.
  build: { format: 'directory', inlineStylesheets: 'always' },
  // The bits several scripts share travel as one small file instead of one each.
  vite: { environments: { client: { build: { rollupOptions: { output: { manualChunks: (id) => (/\/src\/(data|scripts)\//.test(id) ? 'shared' : undefined) } } } } } },
});
