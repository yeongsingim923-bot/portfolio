import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: './', // 상대경로로 빌드 → 루트든 /portfolio/ 같은 하위 폴더든 그대로 올려도 동작
  plugins: [react()],
})
