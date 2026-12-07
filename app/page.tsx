"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, Download, ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Reveal } from "@/components/reveal";
import Link from "next/link";
import { techStackCategories } from "@/data/tech-stack";
import { projects } from "@/data/projects";

const experience = [
  { title: "Mid-Level Full Stack Web Developer", place: "TechZ Digital", years: "2026–Present" },
  { title: "Full Stack Web Developer", place: "PixelDev Code Community", years: "2022–2026" },
  { title: "BS Information Technology", place: "Asian College of Technology", years: "2020–2025" },
  { title: "TVL — ICT", place: "Asian College of Technology SHS", years: "2018–2020" },
  { title: "Hello World!", place: "Wrote my first line of code", years: "2018" },
];

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jusar-culpable-763618391/" },
  { label: "GitHub", href: "https://github.com/jusarculpable12" },
  { label: "Upwork", href: "https://www.upwork.com/freelancers/~01db1dfcd325be6f42" },
  { label: "Hubstaff Talent", href: "https://hubstafftalent.net/profiles/jusar-culpable"},
];

const display = { fontFamily: "var(--font-display)" };

function StatusBadge() {
  return (
    <p className="text-sm font-bold uppercase leading-tight text-[var(--accent)]">
      open to new opportunities
    </p>
  );
}

export default function Home() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="portfolio-shell relative min-h-screen">

      <SiteHeader />

      <main className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Hero */}
        <section className="hero-stage grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(300px,36%)] lg:py-20">
          <div>
            <motion.div initial={reducedMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <StatusBadge />
            </motion.div>
            <motion.h1
              style={display}
              initial={reducedMotion ? false : { opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="hero-title mt-8"
            >
              Jusar
              <br />
              Culpable
            </motion.h1>
            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-8 max-w-xl text-xl leading-relaxed text-[var(--ink)]"
            >
              Mid Level Full Stack Web Developer building fast, modern web apps with Next.js,
              WordPress, Shopify, and Webflow from Cebu, Philippines.
            </motion.p>
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href="mailto:jaxsar.culpable@gmail.com"
                className="flex items-center gap-2 bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-[var(--bg)] transition hover:opacity-80"
              >
                <Mail size={16} />
                Send Email
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href="/Jusar Culpable Resume.pdf"
                download
                className="flex items-center gap-2 border border-[var(--hairline)] px-6 py-3.5 text-sm font-semibold transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Download size={16} />
                Download CV
              </motion.a>
            </motion.div>
          </div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 1.035 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto w-full max-w-[420px] lg:max-w-none"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-[var(--surface)]">
              <Image src="/head-shot-v2.png" alt="Jusar Culpable" fill className="object-cover" />
            </div>
          </motion.div>
        </section>

        <section id="work" className="contact-sheet py-10" aria-labelledby="work-heading">
          <div className="mb-5 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div><h2 id="work-heading" className="section-title">Selected work</h2><p className="mt-2 text-sm">{projects.length} projects</p></div>
            <Link href="/projects" className="text-sm font-semibold text-[var(--accent)] hover:underline">Browse all projects <ArrowUpRight size={14} className="inline" /></Link>
          </div>
          <div className="sheet-grid">
            {projects.slice(0, 12).map((project, index) => (
              <Reveal key={project.slug} delay={(index % 6) * 0.045} variant="image">
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="sheet-item group" aria-label={`View ${project.title}`}>
                <span className="sheet-image relative block overflow-hidden">
                  <Image src={project.image} alt="" fill sizes="(max-width: 600px) 45vw, (max-width: 1000px) 23vw, 16vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
                </span>
                <span className="mt-2 block truncate text-xs font-medium group-hover:text-[var(--accent)]">{project.title}</span>
              </a>
              </Reveal>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-20">
          <Reveal>
            <h2 className="mb-6 text-base font-semibold">About</h2>
            <p style={display} className="section-title max-w-4xl">
              Mid-level Full Stack Developer with nearly 4 years shipping production web apps.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 grid grid-cols-1 gap-4 text-[15px] leading-relaxed text-[var(--muted)] sm:grid-cols-2">
              <p>
                Mid Level Full Stack Web Developer with nearly 4 years of hands-on experience
                designing, developing, customizing, and maintaining modern, high-performance
                websites across WordPress, Wix, Squarespace, Webflow, GoHighLevel, and Shopify 
                delivering scalable solutions across both no-code/low-code builders and custom
                development.
              </p>
              <p>
                Proficient in HTML, CSS, JavaScript, PHP, SQL, and modern frameworks including
                Next.js and TypeScript, with GitHub for version control and Vercel for CI/CD
                deployment. Also skilled in hosting, domain, and DNS management across
                SiteGround, cPanel, Hostinger, WP Engine, and DigitalOcean covering the full
                website lifecycle from setup through ongoing maintenance and security.
              </p>
            </div>
          </Reveal>
        </section>

        {/* Tech Stack */}
        <section id="stack" className="py-20">
          <Reveal>
            <div className="flex items-center justify-between">
              <h2 className="section-title">Tech Stack</h2>
              <Link
                href="/tech-stack"
                className="flex items-center gap-1 text-sm font-semibold text-[var(--accent)] hover:underline"
              >
                View All
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </Reveal>

          <div className="mt-6 space-y-8">
            {techStackCategories.slice(0, 3).map((group, gi) => (
              <Reveal key={group.category} delay={gi * 0.05}>
                <h3 className="mb-4 text-base font-semibold">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((tech, i) => (
                    <motion.span
                      key={tech}
                      initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.02 }}
                      whileHover={{ color: "var(--accent)" }}
                      className="tech-pill cursor-default px-4 py-2.5 text-sm font-medium transition"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="py-20">
          <Reveal>
            <h2 className="section-title">Experience</h2>
          </Reveal>
          <div className="mt-6 space-y-3">
            {experience.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <motion.div
                  whileHover={{ x: 4 }}
                  className="experience-row flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-sm text-[var(--muted)]">{item.place}</p>
                  </div>
                  <span className="w-fit text-sm font-medium text-[var(--accent)]">
                    {item.years}
                  </span>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-20">
          <Reveal>
            <div className="contact-panel relative overflow-hidden px-8 py-16 text-left sm:px-16">
              <div className="relative">
                <h2 style={display} className="section-title max-w-3xl">
                  Have a project in mind? Let&apos;s build it.
                </h2>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href="mailto:jaxsar.culpable@gmail.com"
                  className="contact-button mt-8 inline-flex items-center gap-2 px-8 py-4 text-sm font-semibold"
                >
                  <Mail size={18} />
                  jaxsar.culpable@gmail.com
                </motion.a>
                <div className="mt-12 flex flex-wrap gap-6 text-sm font-medium">
                  {socialLinks.map((link) => (
                    <a key={link.label} href={link.href} className="hover:text-[var(--bg)]">
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <p className="pb-10 text-center text-sm text-[var(--muted)]">
          © {new Date().getFullYear()} Jusar Culpable
        </p>
      </main>
    </div>
  );
}
