import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import saveWords from './save-words.js'

// https://vite.dev/config/
export default defineConfig({
  base: './', // 어떤 주소에 올려도 파일을 찾을 수 있게 한다
  plugins: [react(), tailwindcss(), saveWords()],
})
