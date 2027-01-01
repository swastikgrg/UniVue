import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import fs from 'fs';

export default defineConfig({
  root: fs.realpathSync(process.cwd()),
  plugins: [react(), viteSingleFile()],
  base: './',
  server: {
    port: 5173,
    host: true
  }
});

