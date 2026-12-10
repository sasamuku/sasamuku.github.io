import { getCollection } from 'astro:content'

function getPosts() {
  return getCollection(
    'posts',
    ({ data }) => !import.meta.env.PROD || !data.draft,
  )
}

export async function getSortedPosts() {
  return (await getPosts()).sort(
    (a, b) => b.data.published.getTime() - a.data.published.getTime(),
  )
}

function countNames(names: string[]) {
  const counts = new Map<string, number>()
  for (const name of names) counts.set(name, (counts.get(name) ?? 0) + 1)
  return [...counts]
    .sort(([a], [b]) => a.toLowerCase().localeCompare(b.toLowerCase()))
    .map(([name, count]) => ({ name, count }))
}

export async function getTagList() {
  return countNames((await getPosts()).flatMap(post => post.data.tags))
}

export async function getCategoryList() {
  return countNames((await getPosts()).map(post => post.data.category))
}
