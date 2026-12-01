import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  X_URL,
} from '@/lib/site'

/**
 * Honest entity markup for Organization / WebSite / SoftwareApplication.
 * Uses existing product language only — no invented features, ratings, or pricing.
 */
export function JsonLd() {
  const organizationId = `${SITE_URL}/#organization`
  const websiteId = `${SITE_URL}/#website`
  const softwareId = `${SITE_URL}/#software`

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/brand/logo-horizontal.png`,
        sameAs: [X_URL],
        description: SITE_DESCRIPTION,
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        inLanguage: 'en-US',
        publisher: { '@id': organizationId },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': softwareId,
        name: SITE_NAME,
        url: SITE_URL,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        description: SITE_DESCRIPTION,
        publisher: { '@id': organizationId },
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      // Static string from our constants — not user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  )
}
