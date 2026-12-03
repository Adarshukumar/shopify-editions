import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Vite prefixes everything it bundles with `base`, but string literals that
 * point at files in public/ ("/img/hero.jpg") stay root-absolute. On a
 * sub-path host such as GitHub Pages (/my-repo/) those requests 404, so
 * prefix them with `base` during the build. A literal is only rewritten when
 * it really resolves to a file in public/, so nothing else is touched.
 */
function publicPathsWithBase(): Plugin {
  // A quoted, root-absolute path with a file extension, e.g. "/img/hero.jpg".
  const rootAbsolutePath = /(["'`])(\/(?!\/)[\w@./-]+\.[a-z0-9]+)(?=\1)/gi
  let base = '/'
  let publicDir = ''

  return {
    name: 'public-paths-with-base',
    apply: 'build',
    enforce: 'post',
    configResolved(config) {
      base = config.base
      publicDir = config.publicDir
    },
    renderChunk(code) {
      if (base === '/') return null
      let changed = false
      const output = code.replace(rootAbsolutePath, (match, quote: string, path: string) => {
        if (!existsSync(join(publicDir, path))) return match
        changed = true
        return `${quote}${base}${path.slice(1)}`
      })
      return changed ? { code: output, map: null } : null
    },
  }
}

// https://vite.dev/config/
export default defineConfig(async ({ mode }) => {
  const plugins = [react(), tailwindcss(), publicPathsWithBase()];
  try {
    // @ts-ignore
    const m = await import('./.vite-source-tags.js');
    plugins.push(m.sourceTags());
  } catch {}

  const env = loadEnv(mode, process.cwd(), ['VITE_', 'NEXT_PUBLIC_']);
  const processEnvDefines: Record<string, string> = {};
  for (const [key, value] of Object.entries(env)) {
    processEnvDefines[`process.env.${key}`] = JSON.stringify(value);
  }

  return {
    // "/" by default; the deploy workflow sets VITE_BASE_PATH to the sub-path
    // the site is served from (e.g. "/shopify-editions/" for GitHub Pages).
    base: process.env.VITE_BASE_PATH || '/',
    plugins,
    envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
    define: processEnvDefines,
  };
})
