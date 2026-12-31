import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// 部署到 GitHub Pages 时，base 需与仓库名保持一致
export default defineConfig({
  base: '/my-vue/',
  plugins: [vue()],
})
