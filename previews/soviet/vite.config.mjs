// The real site with in-memory routing: npx vite build -c previews/soviet/vite.config.mjs
import base from '../../vite.config'
import {defineConfig, mergeConfig} from 'vite'

export default defineConfig(mergeConfig(base, {
  base: './',
  build: {outDir: 'previews/soviet/dist', emptyOutDir: true},
  plugins: [{
    name: 'soviet-preview',
    transformIndexHtml: {order: 'pre', handler: (html) => html.replace('/src/main.tsx', '/previews/soviet/preview.tsx')
      .replace('<title>Adel Haidar</title>', '<title>Website preview: Soviet Mode</title><meta name="claude:search" content="A clickable preview of a personal portfolio website with a third colour theme called Soviet Mode: cream paper, warm ink, red and brass. The theme button cycles light, dark and Soviet.">')},
    // Artifact files are served from a sub-path, so public assets must be relative.
    generateBundle(_, bundle) {
      for (const f of Object.values(bundle))
        if (f.type === 'chunk') f.code = f.code.replace(/(["'`])\/assets\//g, '$1assets/')
    },
  }],
}))
