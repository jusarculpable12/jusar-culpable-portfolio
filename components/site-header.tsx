"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { ScrollProgress } from "@/components/scroll-progress";

const links = [
  { label: "Projects", href: "/projects", section: "work" },
  { label: "About", href: "/#about", section: "about" },
  { label: "Tech Stack", href: "/tech-stack", section: "stack" },
  { label: "Experience", href: "/#experience", section: "experience" },
  { label: "Contact", href: "/#contact", section: "contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef(true);

  useEffect(() => {
    if (pathname !== "/") return;

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const offset = Math.min(window.innerHeight * 0.38, 280);
        const visible = links.filter(({ section }) => {
          const element = document.getElementById(section);
          return element && element.getBoundingClientRect().top <= offset;
        });
        setActiveSection(visible.at(-1)?.section ?? "");
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const main = document.querySelector("main");
    main?.setAttribute("inert", "");
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      main?.removeAttribute("inert");
      if (restoreFocusRef.current) menuButtonRef.current?.focus();
    };
  }, [menuOpen]);

  const isActive = (href: string, section: string) =>
    pathname === "/" ? activeSection === section : pathname === href;

  const handleMenuKeys = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      setMenuOpen(false);
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = panelRef.current?.querySelectorAll<HTMLElement>("a, button");
    if (!focusable?.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <header className="site-header sticky top-0 z-30 bg-[var(--bg)]">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="site-wordmark text-sm font-black uppercase tracking-tight" aria-label="Jusar Culpable, home">
          Jusar <span className="text-[var(--accent)]">Culpable</span>
        </Link>
        <div className="header-actions flex items-center gap-3 sm:gap-5">
          <div className="site-nav-links site-desktop-links flex items-center gap-x-4 text-sm font-medium lg:gap-x-6">
            {links.map(({ label, href, section }) => (
              <Link key={href} href={href} aria-current={isActive(href, section) ? (pathname === "/" ? "location" : "page") : undefined} className="transition-colors hover:text-[var(--accent)] aria-[current]:text-[var(--accent)]">
                {label}
              </Link>
            ))}
          </div>
          <ThemeToggle />
          <button ref={menuButtonRef} type="button" aria-label="Open menu" aria-expanded={menuOpen} aria-controls="mobile-site-menu" onClick={() => { restoreFocusRef.current = true; setMenuOpen(true); }} className="mobile-menu-trigger hidden h-10 w-10 items-center justify-center border border-[var(--hairline)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]">
            <Menu size={21} aria-hidden="true" />
          </button>
        </div>
      </nav>
      <ScrollProgress />

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={panelRef}
            id="mobile-site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            onKeyDown={handleMenuKeys}
            initial={reducedMotion ? { opacity: 0 } : { x: "100%" }}
            animate={reducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: reducedMotion ? 0.12 : 0.48, ease: [0.76, 0, 0.24, 1] }}
            data-native-scroll
            className="mobile-menu-panel fixed inset-0 z-50 flex flex-col overflow-y-auto px-6 pb-10 pt-4"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-black uppercase tracking-tight text-white">Jusar <span className="text-[#c9ff40]">Culpable</span></span>
              <button ref={closeButtonRef} type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)} className="flex h-10 w-10 items-center justify-center border border-white/30 text-white transition-colors hover:border-[#c9ff40] hover:text-[#c9ff40]">
                <X size={22} aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile navigation links" className="flex flex-1 flex-col justify-center gap-3 py-10">
              {links.map(({ label, href, section }, index) => (
                <motion.div key={href} initial={reducedMotion ? false : { opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: reducedMotion ? 0 : 0.14 + index * 0.055 }}>
                  <Link href={href} onClick={() => { restoreFocusRef.current = false; setMenuOpen(false); }} aria-current={isActive(href, section) ? (pathname === "/" ? "location" : "page") : undefined} style={{ fontFamily: "var(--font-display)" }} className="mobile-menu-link block w-fit text-[clamp(2.75rem,10vw,5rem)] uppercase leading-[1.08] text-white transition-colors hover:text-[#c9ff40]">
                    {label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
