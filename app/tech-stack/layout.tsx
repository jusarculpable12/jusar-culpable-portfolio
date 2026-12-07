import type { Metadata } from "next";
import { getSiteUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Tech Stack",
  description: "The frontend, backend, CMS, hosting, and developer tools used by Jusar Culpable for website projects.",
  alternates: getSiteUrl() ? { canonical: "/tech-stack" } : undefined,
  openGraph: { title: "Tech Stack | Jusar Culpable", description: "Technologies and platforms Jusar Culpable uses to build and maintain websites.", ...(getSiteUrl() ? { url: "/tech-stack" } : {}) },
};

export default function TechStackLayout({ children }: { children: React.ReactNode }) {
  return children;
}
