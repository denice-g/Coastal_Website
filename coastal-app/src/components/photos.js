// A project can have `images: [{ src, alt }, ...]` (several photos) or the older single `image` + `alt`.
export function getPhotos(p) {
  if (Array.isArray(p.images) && p.images.length) {
    return p.images.map((i) => (typeof i === 'string' ? { src: i, alt: p.name } : { src: i.src, alt: i.alt || p.name }))
  }
  if (p.image) return [{ src: p.image, alt: p.alt || p.name }]
  return []
}