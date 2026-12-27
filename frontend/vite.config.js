import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    strictPort: true,
    proxy: { '/api': 'http://localhost:8080' }
  },
  test: {
    environment: 'jsdom',
    coverage: {
      provider: 'v8',
      include: ['src/**/*.jsx'],
      exclude: ['src/main.jsx', 'src/**/*.test.jsx'],
      reporter: ['text', ['lcov', { projectRoot: '..' }]]
    }
  }
})
