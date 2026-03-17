
import { defineConfig } from 'vite'

export default defineConfig({
  root: '.',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    rollupOptions: {
      input: 'index.html',
      external: [],
    },
  },
  server: {
    port: 3000,
    host: true,
    open: true
  },
  preview: {
    port: 4000,
    host: true
  },
  resolve: {
    extensions: ['.ts', '.js']
  }
})
