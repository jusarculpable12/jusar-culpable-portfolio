import type { Metadata } from "next";
import { getSiteUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore websites and digital projects by Jusar Culpable, a full stack web developer based in Cebu, Philippines.",
  alternates: getSiteUrl() ? { canonical: "/projects" } : undefined,
  openGraph: { title: "Projects | Jusar Culpable", description: "Selected website and development projects by Jusar Culpable.", ...(getSiteUrl() ? { url: "/projects" } : {}) },
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
