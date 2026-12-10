import { getEntry } from 'astro:content'
import { getSortedPosts } from '@utils/content-utils'
import type { APIRoute } from 'astro'
import { siteConfig } from '@/config'

export const GET: APIRoute = async ({ site }) => {
  const siteUrl = site ?? new URL('https://sasamuku.github.io')
  const posts = await getSortedPosts()

  const sections: string[] = [
    `# ${siteConfig.title}`,
    '',
    `> ${siteConfig.subtitle}`,
    '',
    `Site: ${siteUrl.href}`,
  ]

  const specPages = [
    { id: 'home', title: 'Home' },
    { id: 'resume', title: 'Resume' },
    { id: 'instructions', title: 'Instructions' },
    { id: 'behavior', title: 'Behavior' },
  ]

  for (const page of specPages) {
    const content = (await getEntry('spec', page.id))?.body
    if (content) {
      sections.push('', '---', '', `## ${page.title}`, '', content)
    }
  }

  if (posts.length > 0) {
    sections.push('', '---', '', '## Blog Posts')
    for (const post of posts) {
      sections.push('', '---', '', `### ${post.data.title}`, '', post.body ?? '')
    }
  }

  return new Response(sections.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  })
}
