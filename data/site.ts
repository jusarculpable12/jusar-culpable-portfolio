export const siteDescription =
  "Jusar Culpable is a full stack web developer in Cebu, Philippines, building websites and digital experiences with Next.js, WordPress, Shopify, and Webflow.";

export function getSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (!configured) return null;

  try {
    const url = new URL(configured.startsWith("http") ? configured : `https://${configured}`);
    return url.protocol === "https:" ? url.origin : null;
  } catch {
    return null;
  }
}
