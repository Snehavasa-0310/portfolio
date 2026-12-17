# Sneha Vasa – portfolio

Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, Motion and Three.js.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Updating content

- All text, figures and links, including the four-step project stories: `src/data/portfolio.ts`
- Skill cards and their icons: `skills` in the same file, and `src/components/icons.ts`
- The 3D model at the top: `src/components/ProjectScene.tsx` (its labels are in `projectSpots.ts`)
- Search: `src/data/search.ts` builds its entries from the same content, so new projects and skills show up by themselves
- Dark and light colors: `src/app/globals.css`
- The step pictures in the project flows: `src/components/pictures.tsx`
- Resume download: replace `public/Sneha-Vasa-Resume.pdf`
- Colors: the variables at the top of `src/app/globals.css`, plus one color per project (`data-project`) in the same file

## Deploying

The page is fully static, so any Next.js host works. On Vercel the site URL is detected
automatically. For a custom domain, set `NEXT_PUBLIC_SITE_URL` (for example
`https://example.com`) so link previews and the sitemap use it.
