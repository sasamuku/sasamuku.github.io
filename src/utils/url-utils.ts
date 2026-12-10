export function pathsEqual(path1: string, path2: string) {
  const normalizedPath1 = path1.replace(/^\/|\/$/g, '').toLowerCase()
  const normalizedPath2 = path2.replace(/^\/|\/$/g, '').toLowerCase()
  return normalizedPath1 === normalizedPath2
}

function joinUrl(...parts: string[]): string {
  const joined = parts.join('/')
  return joined.replace(/\/+/g, '/')
}

export function getPostUrlBySlug(slug: string): string {
  return url(`/posts/${slug.split('/').map(encodeURIComponent).join('/')}/`)
}

export function getArchiveSlug(name: string, reserved = false): string {
  if (
    !reserved &&
    !/[\\/?#%]/.test(name) &&
    !/^\.+$/.test(name) &&
    !name.startsWith('~')
  ) {
    return name
  }
  return `~${Array.from(new TextEncoder().encode(name), byte => byte.toString(16).padStart(2, '0')).join('')}`
}

export function getTagUrl(tag: string): string {
  return url(`/archive/tag/${encodeURIComponent(getArchiveSlug(tag))}/`)
}

export function getCategorySlug(category: string): string {
  if (!category) return 'uncategorized'
  return getArchiveSlug(
    category,
    ['uncategorized', 'カテゴリなし', 'Uncategorized'].includes(category),
  )
}

export function getCategoryUrl(category: string): string {
  return url(
    `/archive/category/${encodeURIComponent(getCategorySlug(category))}/`,
  )
}

export function url(path: string) {
  return joinUrl('', import.meta.env.BASE_URL, path)
}
