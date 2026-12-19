import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://swapntech.github.io',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false }
});
