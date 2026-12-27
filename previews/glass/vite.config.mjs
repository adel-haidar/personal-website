// Builds the real site with a Current / Glass switcher: npx vite build -c previews/glass/vite.config.mjs
import base from '../../vite.config'
import {defineConfig, mergeConfig} from 'vite'

export default defineConfig(mergeConfig(base, {
  base: './',
  build: {outDir: 'previews/glass/dist', emptyOutDir: true},
  plugins: [{
    name: 'glass-preview',
    transformIndexHtml: {order: 'pre', handler: (html) => html.replace('/src/main.tsx', '/previews/glass/preview.tsx')},
    // Artifact files are served from a sub-path, so public assets must be relative.
    generateBundle(_, bundle) {
      for (const f of Object.values(bundle))
        if (f.type === 'chunk') f.code = f.code.replace(/(["'`])\/assets\//g, '$1assets/')
    },
  }],
}))
