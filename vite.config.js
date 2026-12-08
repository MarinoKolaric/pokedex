import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Keep in sync with "paths" in tsconfig.paths.json.
const folders = ['components', 'images', 'pages', 'style', 'context', 'reducers', 'types', 'hooks'];

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: Object.fromEntries(
      folders.map((name) => [`@${name}`, fileURLToPath(new URL(`./src/${name}`, import.meta.url))])
    ),
  },
  server: { port: 3000 },
  build: { outDir: 'build' },
});
