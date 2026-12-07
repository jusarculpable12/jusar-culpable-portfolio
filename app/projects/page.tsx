"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Reveal } from "@/components/reveal";
import { projects } from "@/data/projects";

const PAGE_SIZE = 8;

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const tags = useMemo(() => [...new Set(projects.flatMap((project) => project.tags))].sort(), []);
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return projects.filter((project) =>
      (!activeTag || project.tags.includes(activeTag)) &&
      (!query || [project.title, project.description, ...project.tags].some((text) => text.toLowerCase().includes(query)))
    );
  }, [search, activeTag]);

  return (
    <div className="portfolio-page projects-page min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 pb-28">
        <div className="page-intro page-enter grid gap-8 py-16 lg:grid-cols-[1fr_300px] lg:items-end lg:py-24">
          <div>
            <p className="mb-5 text-sm font-semibold text-[var(--accent)]">The work / {projects.length} projects</p>
            <h1>Projects</h1>
          </div>
          <p className="max-w-xs text-base leading-relaxed text-[var(--muted)]">Websites and digital experiences built across different platforms and technologies.</p>
        </div>
        <div className="project-controls flex flex-col gap-4 py-6 sm:flex-row sm:items-center" role="search">
          <label className="flex min-w-0 flex-1 items-center gap-3 bg-[var(--surface)] px-4 py-3">
            <Search size={18} aria-hidden="true" className="shrink-0 text-[var(--muted)]" />
            <span className="sr-only">Search projects</span>
            <input type="search" value={search} onChange={(event) => { setSearch(event.target.value); setVisibleCount(PAGE_SIZE); }} placeholder="Search projects or technologies" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--muted)]" />
            {search && <button type="button" onClick={() => { setSearch(""); setVisibleCount(PAGE_SIZE); }} aria-label="Clear search" className="text-[var(--muted)] hover:text-[var(--accent)]"><X size={18} /></button>}
          </label>
          <label className="flex items-center gap-3 bg-[var(--surface)] px-4 py-3 text-sm">
            <span className="shrink-0 font-semibold">Technology</span>
            <select value={activeTag} onChange={(event) => { setActiveTag(event.target.value); setVisibleCount(PAGE_SIZE); }} className="min-w-0 flex-1 cursor-pointer bg-transparent text-[var(--ink)] outline-none sm:max-w-[180px]">
              <option value="">All</option>
              {tags.map((tag) => <option key={tag} value={tag}>{tag}</option>)}
            </select>
          </label>
        </div>
        <p className="py-6 text-sm text-[var(--muted)]" aria-live="polite">Showing {Math.min(visibleCount, filtered.length)} of {filtered.length} {filtered.length === 1 ? "project" : "projects"}</p>
        {filtered.length === 0 ? (
          <div className="bg-[var(--surface)] px-8 py-20 text-center">
            <p className="text-lg">No projects match your search.</p>
            <button type="button" onClick={() => { setSearch(""); setActiveTag(""); setVisibleCount(PAGE_SIZE); }} className="mt-5 font-semibold text-[var(--accent)] underline underline-offset-4">Clear filters</button>
          </div>
        ) : (
          <div className="project-index grid gap-x-6 gap-y-14 md:grid-cols-2">
            {filtered.slice(0, visibleCount).map((project, index) => (
              <Reveal key={project.slug} delay={(index % 2) * 0.09} variant="image">
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="project-entry group block min-w-0">
                <div className="project-image relative aspect-[16/10] overflow-hidden bg-[var(--surface)]">
                  <Image src={project.image} alt={`${project.title} website preview`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.025]" />
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div><h2 className="text-xl font-semibold transition-colors group-hover:text-[var(--accent)]">{project.title}</h2><p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{project.description}</p></div>
                  <ArrowUpRight aria-hidden="true" size={20} className="shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
                <p className="mt-4 text-xs leading-relaxed text-[var(--muted)]">{project.tags.join(" / ")}</p>
              </a>
              </Reveal>
            ))}
          </div>
        )}
        {visibleCount < filtered.length && <div className="mt-16 text-center"><button type="button" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)} className="bg-[var(--accent)] px-8 py-4 text-sm font-bold text-[var(--bg)] transition-opacity hover:opacity-80">Load more projects</button></div>}
        <div className="mt-24 text-sm text-[var(--muted)]"><Link href="/" className="hover:text-[var(--accent)]">← Back to home</Link></div>
      </main>
    </div>
  );
}
