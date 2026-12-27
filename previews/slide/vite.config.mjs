// Your mix plus sliding page changes: npx vite build -c previews/slide/vite.config.mjs
import base from '../../vite.config'
import {defineConfig, mergeConfig} from 'vite'

export default defineConfig(mergeConfig(base, {
  base: './',
  build: {outDir: 'previews/slide/dist', emptyOutDir: true},
  plugins: [{
    name: 'slide-preview',
    transformIndexHtml: {order: 'pre', handler: (html) => html.replace('/src/main.tsx', '/previews/slide/preview.tsx')},
    // Artifact files are served from a sub-path, so public assets must be relative.
    generateBundle(_, bundle) {
      for (const f of Object.values(bundle))
        if (f.type === 'chunk') f.code = f.code.replace(/(["'`])\/assets\//g, '$1assets/')
    },
  }],
}))
