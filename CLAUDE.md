# CLAUDE.md

This file provides guidance to Claude Code when working in this repository.

## Project Overview

A personal website and blog built with Astro 7 and TypeScript. Astro components and plain CSS provide the interface; browser scripts handle search, code copying, and profile interactions. Production builds include Pagefind full-text search.

## Commands

```bash
pnpm dev           # Start the development server at localhost:4321
pnpm preview       # Preview the production build
pnpm build         # Build the site and Pagefind index
pnpm new-post -- <filename>  # Create a Markdown post with frontmatter
pnpm fmt           # Format src with Biome
pnpm lint          # Check src with Biome
pnpm type-check    # Run Astro sync, TypeScript, and Astro component checks
```

## Structure

- `src/content/posts/`: Markdown blog posts.
- `src/content/spec/`: Profile, resume, behavior, and instructions content.
- `src/content.config.ts`: Astro content collection schemas and loaders.
- `src/layouts/ProfileLayout.astro`: Shared page structure, metadata, navigation, search, and footer.
- `src/components/`: Astro components for search, archives, Markdown, images, and profile links.
- `src/styles/profile.css`: Site and rendered Markdown styles.
- `src/pages/`: Profile and resume pages, archived post routes, RSS, robots, and LLM text endpoints.
- `src/plugins/`: Markdown plugins for reading time, admonitions, timelines, and cards.
- `src/config.ts`: Site metadata and profile configuration.
- `astro.config.mjs`: Sitemap and Markdown processing configuration, including KaTeX and heading anchors.
- `tools/astro-check/`: Isolated Astro component checker dependencies.

## Development Guidelines

- Follow existing Astro component and CSS patterns.
- Use the TypeScript path aliases defined in `tsconfig.json`.
- Preserve existing public page URLs when changing routes or content helpers.
- Use `pnpm new-post` for new posts.
- Run `pnpm type-check` and `pnpm build` after changes; verify search in the production preview because Pagefind is generated during the build.
