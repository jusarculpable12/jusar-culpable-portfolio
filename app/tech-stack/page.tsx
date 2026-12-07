import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Reveal } from "@/components/reveal";
import { techStackCategories } from "@/data/tech-stack";

export default function TechStackPage() {
  return (
    <div className="portfolio-page stack-page min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 pb-28">
        <div className="page-intro page-enter grid gap-8 py-16 lg:grid-cols-[1fr_300px] lg:items-end lg:py-24">
          <div>
            <p className="mb-5 text-sm font-semibold text-[var(--accent)]">The toolkit</p>
            <h1>Tech Stack</h1>
          </div>
          <p className="max-w-xs text-base leading-relaxed text-[var(--muted)]">Technologies and platforms used across development, delivery, and ongoing website work.</p>
        </div>

        <div className="stack-index">
          {techStackCategories.map((group) => (
            <Reveal key={group.category}>
              <section className="stack-group grid gap-5 py-10 md:grid-cols-[minmax(230px,34%)_1fr] md:gap-10 md:py-14" aria-labelledby={`category-${group.category.replace(/\W+/g, "-")}`}>
                <h2 id={`category-${group.category.replace(/\W+/g, "-")}`} className="text-2xl font-semibold tracking-tight sm:text-3xl">{group.category}</h2>
                <ul className="stack-items flex flex-wrap items-start gap-3">
                  {group.items.map((tech) => <li key={tech} className="tech-pill px-4 py-3 text-sm font-medium leading-snug sm:text-base">{tech}</li>)}
                </ul>
              </section>
            </Reveal>
          ))}
        </div>

        <div className="stack-next mt-24 flex flex-col gap-6 bg-[var(--accent)] p-8 text-[var(--bg)] sm:flex-row sm:items-end sm:justify-between sm:p-12">
          <p style={{ fontFamily: "var(--font-display)" }} className="max-w-lg text-4xl uppercase leading-tight sm:text-5xl">See the work behind the stack.</p>
          <Link href="/projects" className="inline-flex shrink-0 items-center gap-2 text-sm font-bold underline underline-offset-4">Explore projects <ArrowUpRight size={18} /></Link>
        </div>
        <div className="mt-16 text-sm text-[var(--muted)]"><Link href="/" className="hover:text-[var(--accent)]">← Back to home</Link></div>
      </main>
    </div>
  );
}
