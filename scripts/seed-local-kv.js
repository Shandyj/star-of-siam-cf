// Seeds the local Cloudflare KV store used by `astro dev`.
//
// Uses wrangler's getPlatformProxy(), which is backed by the same Miniflare
// local state that the @astrojs/cloudflare platformProxy reads at dev time.
// This guarantees the seeded data lands in the exact namespace the site reads,
// avoiding wrangler-CLI version / --persist-to path mismatches.
//
// Run once after setup:  node scripts/seed-local-kv.js

import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { getPlatformProxy } from 'wrangler'

const __dirname = dirname(fileURLToPath(import.meta.url))

const menu = readFileSync(join(__dirname, 'seed-menu.json'), 'utf8')
const site = readFileSync(join(__dirname, 'seed-site.json'), 'utf8')

// Validate they are well-formed JSON before writing.
JSON.parse(menu)
JSON.parse(site)

const { env, dispose } = await getPlatformProxy()

if (!env.CONTENT) {
  console.error(
    'CONTENT KV binding not found. Check the [[kv_namespaces]] binding in wrangler.toml.',
  )
  await dispose()
  process.exit(1)
}

await env.CONTENT.put('menu', menu)
await env.CONTENT.put('site', site)

console.log('Seeded local KV:')
console.log('  menu  ->', JSON.parse(menu).sections.length, 'sections')
console.log('  site  ->', JSON.parse(site).reviews.length, 'reviews')

await dispose()
