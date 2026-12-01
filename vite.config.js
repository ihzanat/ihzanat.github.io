import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// base './' works for username.github.io and for project repos
export default defineConfig({ plugins: [react()], base: './' })
