import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: './', // 어떤 주소에 올려도 파일을 찾을 수 있게 한다
  plugins: [react(), tailwindcss()],
  resolve: {
    // '@/...' 라고 쓰면 src 폴더를 가리킨다 (shadcn/ui 가 쓰는 방식)
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
