import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://zora-1912.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
