# Prabin Bhattarai: Portfolio

Personal site of Prabin Bhattarai, full stack developer in Kathmandu, Nepal.
Live at [prabin-bhattarai.com.np](https://www.prabin-bhattarai.com.np).

Built with React, TypeScript and Tailwind CSS on Vite. Animations are plain CSS (scroll-driven where supported). The production build is
prerendered to static HTML so search engines and link previews see the full page.

## Edit content

All copy, projects, experience, skills and certificates live in [`src/content.ts`](src/content.ts).
Images are in `public/` (WebP).

## Develop

```bash
npm install
npm run dev      # http://localhost:8080
npm run build    # builds, then prerenders dist/index.html
npm run preview  # serve the production build
```

## Search

- Structured data (`ProfilePage` + `Person`) in `index.html`
- `public/robots.txt` allows search and AI crawlers; `public/sitemap.xml`; `public/llms.txt` for AI assistants
- Share image: `public/og.png` (regenerate from `scripts/og.html`)
