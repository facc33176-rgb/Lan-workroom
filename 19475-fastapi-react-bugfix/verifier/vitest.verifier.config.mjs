// Copied into the frontend folder by run_verifier.sh; overrides any config the solver changed.
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    include: ['src/__verifier__/**/*.test.{js,jsx}'],
    testTimeout: 20000,
    reporters: ['verbose'],
  },
})
