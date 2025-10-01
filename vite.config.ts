import vue from '@vitejs/plugin-vue'

import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'

// https://vite.dev/config/
export default function ({ command, mode }: any) {
  console.log('command', command)
  console.log('mode', mode)

  return defineConfig({
    plugins: [vue()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    }
  })
}
