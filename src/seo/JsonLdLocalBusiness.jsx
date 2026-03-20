import { useMemo } from 'react'
import {
  SITE_NAME,
  SEO_LOCATION,
  absoluteUrl,
  DEFAULT_OG_IMAGE_PATH,
} from './seoConfig.js'

/**
 * Schema.org BeautySalon untuk pencarian lokal (JSON-LD).
 */
export default function JsonLdLocalBusiness() {
  const json = useMemo(() => {
    const url = absoluteUrl('/')
    const logo = absoluteUrl(DEFAULT_OG_IMAGE_PATH)
    return {
      '@context': 'https://schema.org',
      '@type': 'BeautySalon',
      name: SITE_NAME,
      image: logo,
      url,
      telephone: SEO_LOCATION.telephone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: SEO_LOCATION.streetAddress,
        addressLocality: SEO_LOCATION.locality,
        addressRegion: SEO_LOCATION.region,
        addressCountry: 'ID',
      },
      areaServed: {
        '@type': 'AdministrativeArea',
        name: SEO_LOCATION.areaLabel,
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '10:00',
        closes: '21:00',
      },
      description: `Salon kecantikan dan beauty studio di ${SEO_LOCATION.areaLabel}. Facial, hair treatment, spa, dan booking online.`,
    }
  }, [])

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  )
}
