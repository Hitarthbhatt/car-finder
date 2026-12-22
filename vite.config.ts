import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative paths, so the build works at hitarthbhatt.github.io/car-finder/ and locally.
export default defineConfig({ base: './', plugins: [react()] })
