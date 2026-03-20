/**
 * SEO & lokasi bisnis (konsisten di seluruh situs).
 * Ganti VITE_SITE_URL di .env saat domain production sudah final.
 */
export const SITE_NAME = 'Beautier Studio'

export const SITE_URL =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_SITE_URL
    ? String(import.meta.env.VITE_SITE_URL).replace(/\/$/, '')
    : ''

/** Untuk meta og:image absolut: origin + path */
export const DEFAULT_OG_IMAGE_PATH = '/logo.png'

export const SEO_LOCATION = {
  locality: 'Agast',
  region: 'Kabupaten Asmat',
  province: 'Papua Selatan',
  /** Satu baris untuk copy & NAP */
  areaLabel: 'Agast, Kabupaten Asmat, Papua Selatan',
  streetAddress: 'Jl. Contoh No. 1',
  outletName: 'Beautier Studio Agast',
  addressLine1: 'Jl. Contoh No. 1, Agast, Kabupaten Asmat, Papua Selatan',
  openingHours: 'Mo-Su 10:00-21:00',
  telephone: '+6281234567890',
}

export function getDefaultOrigin() {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin
  }
  return SITE_URL || ''
}

export function absoluteUrl(path) {
  const origin = getDefaultOrigin()
  const p = path.startsWith('/') ? path : `/${path}`
  return origin ? `${origin}${p}` : p
}

/** Potong deskripsi meta ~155–160 karakter */
export function truncateMetaDescription(text, max = 158) {
  const s = String(text || '').replace(/\s+/g, ' ').trim()
  if (s.length <= max) return s
  return `${s.slice(0, max - 1).trim()}…`
}
