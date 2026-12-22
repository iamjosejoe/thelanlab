# The LAN Lab

A clean, lightweight static blog built with **Astro** for documenting network engineering labs and automation notes. Hosted for **$0/month** on Cloudflare Workers Static Assets (no database, no R2, no credit card required).

## Local Commands

| Command | Action |
| :--- | :--- |
| `npm install` | Install dependencies |
| `npm run dev` | Start local dev server (`http://localhost:4321`) |
| `npm run build` | Build static site into `./dist/` |
| `npm run preview` | Preview the built site locally |

## Adding a New Post

Create a `.md` or `.mdx` file inside `src/content/blog/`:

```markdown
---
title: 'My Post Title'
description: 'A one-line summary shown in the post list.'
pubDate: 2026-12-22
category: 'Networking'
tags: ['cisco', 'ospf']
draft: false
---

Write your post in Markdown here.
```

- Set `draft: true` to hide a post from production builds while you finish writing.
- Update your learning checklist in `src/pages/roadmap.astro`.
- Update site title, description, email, or GitHub URL in `src/consts.ts`.
- Update `site` in `astro.config.mjs` once you know your live URL (used for canonical links, RSS, and sitemap).

## Deploying to Cloudflare ($0/month)

1. Push this repo to GitHub.
2. In the Cloudflare Dashboard: **Workers & Pages → Create → Import a repository**.
3. Select this repo. Cloudflare reads `wrangler.jsonc` automatically:
   - Build command: `npm run build`
   - Output directory: `./dist` (configured via `assets.directory`)
4. Every `git push` rebuilds and deploys to your free `*.workers.dev` URL.
5. *(Optional later)* Attach a custom domain from **Settings → Domains & Routes**.

Manual deploy from your terminal also works anytime:

```powershell
npx wrangler deploy
```
