// The real site with in-memory routing: npx vite build -c previews/name/vite.config.mjs
import base from '../../vite.config'
import {defineConfig, mergeConfig} from 'vite'

export default defineConfig(mergeConfig(base, {
  base: './',
  build: {outDir: 'previews/name/dist', emptyOutDir: true},
  plugins: [{
    name: 'name-preview',
    transformIndexHtml: {order: 'pre', handler: (html) => html.replace('/src/main.tsx', '/previews/name/preview.tsx')
      .replace('<title>Adel Haidar</title>', '<title>Website preview: name artwork</title><meta name="claude:search" content="A clickable preview of a personal portfolio website comparing three looks for the handwritten name on the home page: tinted, pressed into the surface, and the current one.">')},
    // Artifact files are served from a sub-path, so public assets must be relative.
    generateBundle(_, bundle) {
      for (const f of Object.values(bundle))
        if (f.type === 'chunk') f.code = f.code.replace(/(["'`(])\/assets\//g, '$1assets/')
    },
  }],
}))
