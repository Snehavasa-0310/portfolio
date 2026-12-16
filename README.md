# Sneha Vasa – portfolio

Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4 and Motion.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Updating content

- All text, figures and links, including the four-step project stories: `src/data/portfolio.ts`
- The story illustrations: `src/components/scenes.tsx`
- Resume download: replace `public/Sneha-Vasa-Resume.pdf`
- Colors: the variables at the top of `src/app/globals.css`, and the band colors in `src/components/Band.tsx`

## Deploying

The page is fully static, so any Next.js host works. On Vercel the site URL is detected
automatically. For a custom domain, set `NEXT_PUBLIC_SITE_URL` (for example
`https://example.com`) so link previews and the sitemap use it.
