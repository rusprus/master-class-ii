import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [vue()],
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        sbor: resolve(__dirname, 'sbor/index.html'),
        segmenty: resolve(__dirname, 'segmenty/index.html'),
      },
    },
  },
})
