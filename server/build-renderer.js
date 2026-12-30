import { build } from 'esbuild'
import { rename, rm } from 'node:fs/promises'

// Package dependencies with the renderer: Vercel traces the API separately.
await rm('dist-ssr', { recursive: true, force: true })
await build({
  entryPoints: ['src/render.tsx'], outfile: 'dist-ssr/render.cjs',
  bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.css': 'empty' },
})
await rename('dist/index.html', 'dist-ssr/index.html')
