import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Repo is served as a project page: https://kondapurampranav.github.io/WeatherWeb/
  base: '/WeatherWeb/',
})
