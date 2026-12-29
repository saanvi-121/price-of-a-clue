// Build an isolated browser module from the existing game without writing to web/.
import { build } from '../../web/node_modules/vite/dist/node/index.js'
import { fileURLToPath } from 'node:url'
const root = fileURLToPath(new URL('.', import.meta.url))
await build({
  root, configFile: false, publicDir: false,
  build: {
    outDir: root + 'runtime', emptyOutDir: false,
    lib: { entry: root + 'bridge.ts', formats: ['es'], fileName: () => 'game.js' },
  },
})
