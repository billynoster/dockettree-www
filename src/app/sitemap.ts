import type { MetadataRoute } from 'next'

import { MARKETING_PATHS, SITE_URL } from '@/lib/site'

/** Required for `output: 'export'` metadata routes. */
export const dynamic = 'force-static'

/**
 * Public marketing URLs only — do not include app.dockettree.com.
 * Paths match the static export (no trailing slash; /contact → contact.html).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return MARKETING_PATHS.map((path) => ({
    url: path === '/' ? SITE_URL : `${SITE_URL}${path}`,
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1 : 0.7,
  }))
}
