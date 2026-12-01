// Resolves optimized WebP photos to URLs. Every photo has a full size (1600px) and a "-sm" thumbnail (640px).
import dims from './photo-dims.json'

const all = import.meta.glob('./assets/**/*.webp', { eager: true, query: '?url', import: 'default' })

export function photo(key) {
  const full = all[`./assets/${key}.webp`]
  if (!full) throw new Error(`Missing photo: ${key}`) // fails the build rather than showing a broken image
  const [w, h] = dims[key] || [640, 427]
  return { key, full, thumb: all[`./assets/${key}-sm.webp`] || full, w, h }
}

export const photos = (keys) => keys.map(photo)
export const logo = all['./assets/logo_anchor.webp']
