import { unified } from '@astrojs/markdown-remark'
import sitemap from '@astrojs/sitemap'
import { defineConfig } from 'astro/config'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypeComponents from 'rehype-components' /* Render the custom directive content */
import rehypeKatex from 'rehype-katex'
import rehypeSlug from 'rehype-slug'
import remarkDirective from 'remark-directive' /* Handle directives */
import remarkGithubAdmonitionsToDirectives from 'remark-github-admonitions-to-directives'
import remarkMath from 'remark-math'
import remarkSectionize from 'remark-sectionize'
import { AdmonitionComponent } from './src/plugins/rehype-component-admonition.mjs'
import { ArticleCardComponent } from './src/plugins/rehype-component-article-card.mjs'
import { GithubCardComponent } from './src/plugins/rehype-component-github-card.mjs'
import { ProductCardComponent } from './src/plugins/rehype-component-product-card.mjs'
import { TimelineComponent } from './src/plugins/rehype-component-timeline.mjs'
import { parseDirectiveNode } from './src/plugins/remark-directive-rehype.js'
import { remarkExcerpt } from './src/plugins/remark-excerpt.js'
import { remarkFetchOgp } from './src/plugins/remark-fetch-ogp.mjs'
import { remarkReadingTime } from './src/plugins/remark-reading-time.mjs'

// https://astro.build/config
export default defineConfig({
  site: 'https://sasamuku.github.io',
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: {
    processor: unified({
      remarkPlugins: [
        remarkMath,
        remarkReadingTime,
        remarkExcerpt,
        remarkGithubAdmonitionsToDirectives,
        remarkDirective,
        remarkFetchOgp,
        remarkSectionize,
        parseDirectiveNode,
      ],
      rehypePlugins: [
        rehypeKatex,
        rehypeSlug,
        [
          rehypeComponents,
          {
            components: {
              github: GithubCardComponent,
              timeline: TimelineComponent,
              product: ProductCardComponent,
              article: ArticleCardComponent,
              note: (x, y) => AdmonitionComponent(x, y, 'note'),
              tip: (x, y) => AdmonitionComponent(x, y, 'tip'),
              important: (x, y) => AdmonitionComponent(x, y, 'important'),
              caution: (x, y) => AdmonitionComponent(x, y, 'caution'),
              warning: (x, y) => AdmonitionComponent(x, y, 'warning'),
            },
          },
        ],
        [
          rehypeAutolinkHeadings,
          {
            behavior: 'append',
            properties: {
              className: ['anchor'],
            },
            content: {
              type: 'element',
              tagName: 'span',
              properties: {
                className: ['anchor-icon'],
                'data-pagefind-ignore': true,
              },
              children: [
                {
                  type: 'text',
                  value: '#',
                },
              ],
            },
          },
        ],
      ],
    }),
  },
})
