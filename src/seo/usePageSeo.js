import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import {
  SITE_NAME,
  absoluteUrl,
  DEFAULT_OG_IMAGE_PATH,
} from './seoConfig.js'

function upsertMeta(attrName, key, content) {
  if (typeof document === 'undefined') return
  let el = document.querySelector(`meta[${attrName}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attrName, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLinkCanonical(href) {
  if (typeof document === 'undefined') return
  let el = document.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/**
 * Set document title, meta description, OG/Twitter, canonical per route (SPA).
 * @param {{ title: string, description: string, noindex?: boolean, ogImagePath?: string }} opts
 */
export function usePageSeo({
  title,
  description,
  noindex = false,
  ogImagePath = DEFAULT_OG_IMAGE_PATH,
}) {
  const location = useLocation()

  useEffect(() => {
    const fullTitle = title.includes(SITE_NAME)
      ? title
      : `${title} | ${SITE_NAME}`

    document.title = fullTitle

    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', noindex ? 'noindex,nofollow' : 'index,follow')

    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:image', absoluteUrl(ogImagePath))

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', fullTitle)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', absoluteUrl(ogImagePath))

    const origin =
      typeof window !== 'undefined' && window.location?.origin
        ? window.location.origin
        : ''
    const path = `${location.pathname}${location.search || ''}`
    const pageUrl = origin ? `${origin}${path}` : path
    upsertMeta('property', 'og:url', pageUrl)
    upsertLinkCanonical(pageUrl)
  }, [
    title,
    description,
    noindex,
    ogImagePath,
    location.pathname,
    location.search,
  ])
}
