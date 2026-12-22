// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://torresdigital.co',
  trailingSlash: 'ignore',
  // CSS goes inside each page: it's about 7 KB and saves three requests on a phone connection.
  build: { format: 'directory', inlineStylesheets: 'always' },
});
