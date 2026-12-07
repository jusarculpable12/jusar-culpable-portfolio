import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import { getSiteUrl, siteDescription } from "@/data/site";
import "./globals.css";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: "Jusar Culpable | Full Stack Web Developer", template: "%s | Jusar Culpable" },
  description: siteDescription,
  alternates: siteUrl ? { canonical: "/" } : undefined,
  robots: { index: Boolean(siteUrl), follow: Boolean(siteUrl) },
  openGraph: {
    type: "website",
    title: "Jusar Culpable | Full Stack Web Developer",
    description: siteDescription,
    siteName: "Jusar Culpable",
    locale: "en_PH",
    ...(siteUrl ? { url: siteUrl, images: [{ url: "/head-shot-v2.png", alt: "Jusar Culpable" }] } : {}),
  },
  twitter: { card: "summary_large_image", title: "Jusar Culpable | Full Stack Web Developer", description: siteDescription },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Jusar Culpable",
    jobTitle: "Full Stack Web Developer",
    description: siteDescription,
    homeLocation: { "@type": "Place", name: "Cebu, Philippines" },
    sameAs: ["https://github.com/jusarculpable12", "https://www.linkedin.com/in/jusar-culpable-763618391/"],
    ...(siteUrl ? { url: siteUrl } : {}),
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} /></head>
      <body
        className="antialiased overflow-x-hidden"
        style={{ fontFamily: "var(--font-body)" }}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
