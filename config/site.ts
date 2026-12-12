/**
 * Domain produksi. Ganti lewat env `NEXT_PUBLIC_SITE_URL` saat deploy
 * (mis. https://namadomain.com). Default dibiarkan placeholder.
 */
const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.VERCEL_PROJECT_PRODUCTION_URL ??
  process.env.VERCEL_URL ??
  "https://example.com";

export const siteUrl =
  rawSiteUrl.startsWith("http://") || rawSiteUrl.startsWith("https://")
    ? rawSiteUrl
    : `https://${rawSiteUrl}`;
