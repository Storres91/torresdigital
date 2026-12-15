// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://torresdigital.co',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
