const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Public URL of the site. Set NEXT_PUBLIC_SITE_URL when using a custom domain. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000");
