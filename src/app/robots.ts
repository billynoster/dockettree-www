import type { MetadataRoute } from 'next'

import { SITE_URL } from '@/lib/site'

/** Required for `output: 'export'` metadata routes. */
export const dynamic = 'force-static'

/**
 * Classic crawl rules for the static marketing export.
 * Cloudflare may still prepend Content Signals / managed bot prefs at the edge
 * when Bot Preference Sync is enabled — origin rules below still apply.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: 'dockettree.com',
  }
}
