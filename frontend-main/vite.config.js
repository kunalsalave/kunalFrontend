  import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import svgr from '@svgr/rollup'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    svgr({
      include:'**/*.svg?react',
    })
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  // Ensure CommonJS modules (or mixed ESM/CJS) used by some deps
  // are transformed during the build so `require(...)` is not left in
  // the final browser bundle (fixes runtime: "require is not defined").
  optimizeDeps: {
    include: [
      '@emotion/is-prop-valid',
      '@emotion/react',
      'framer-motion'
    ]
  },
  build: {
    target: 'es2017',
    commonjsOptions: {
      // convert mixed ESM/CJS in node_modules
      transformMixedEsModules: true,
      // include node_modules so Rollup's CJS handling picks up emotion/framer-motion
      include: [/node_modules/]
    }
  }
})