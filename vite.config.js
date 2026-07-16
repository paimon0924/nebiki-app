import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite（ビート）は、書いたコードをブラウザで動く形に変換し、
// 開発中は保存するたびに画面へ即反映してくれる「開発の道具」です。
// react() を読み込むことで、React の書き方（.jsx）を理解できるようにしています。
export default defineConfig({
  plugins: [react()],
})
