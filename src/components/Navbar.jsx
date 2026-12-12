import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";

const NAV_LINKS = [
  { label: "Sobre", href: "#sobre" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Projetos", href: "#projetos" },
  { label: "Stack", href: "#stack" },
  { label: "Contato", href: "#contato" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#sobre");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.8);

      const scrollPos = window.scrollY + 180;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.querySelector(NAV_LINKS[i].href);
        if (el && el.offsetTop <= scrollPos) {
          setActiveHref(NAV_LINKS[i].href);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={scrolled ? { y: 0, opacity: 1 } : { y: -100, opacity: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-4 left-0 right-0 z-40 mx-auto max-w-5xl px-4 sm:px-6 ${
        scrolled ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      <nav
        className={`relative flex items-center justify-between rounded-full border px-4 py-2 transition-all duration-500 ${
          scrolled
            ? "border-pink-500/25 bg-[#0A0510]/85 shadow-[0_12px_40px_-10px_rgba(255,46,147,0.3)] backdrop-blur-2xl"
            : "border-white/10 bg-[#0A0510]/45 backdrop-blur-xl"
        }`}
      >
        {/* Brand */}
        <a
          href="#"
          className="group flex items-center gap-2.5 pl-1 font-display text-base font-bold tracking-tight text-white"
        >
          <Logo className="h-8 w-8 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105 drop-shadow-[0_0_14px_rgba(255,46,147,0.45)]" />
          <span className="hidden sm:inline">
            Ana <span className="text-gradient-pink-purple">Oliveira</span>
          </span>
        </a>

        {/* Desktop floating pill navigation */}
        <ul className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <li key={item.href} className="relative">
                <a
                  href={item.href}
                  onClick={() => setActiveHref(item.href)}
                  className={`relative z-10 block rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-200 ${
                    isActive ? "text-white" : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#FF2E93]/85 to-[#8B5CF6]/85 shadow-[0_0_20px_rgba(255,46,147,0.45)]"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right CTA (desktop) + Mobile toggle */}
        <div className="flex items-center gap-2">
          <a
            href="#contato"
            className="group hidden items-center gap-1.5 rounded-full border border-pink-500/35 bg-pink-500/10 px-4 py-1.5 text-xs font-semibold text-pink-200 transition-all duration-300 hover:border-pink-400 hover:bg-pink-500/20 hover:text-white hover:shadow-[0_0_20px_rgba(255,46,147,0.4)] md:inline-flex"
          >
            <span>Contato</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Abrir menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-200 transition-colors hover:border-pink-500/40 hover:text-white md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Fullscreen Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at 92% 6%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 92% 6%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-gradient-to-br from-[#060409] via-[#160618] to-[#2B0920] p-6 md:hidden"
          >
            {/* Ambient pink glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#FF2E93]/25 blur-[120px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#8B5CF6]/20 blur-[120px]"
            />

            {/* Top bar inside mobile menu */}
            <div className="relative z-10 flex items-center justify-between">
              <a
                href="#"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white"
              >
                <Logo className="h-9 w-9 drop-shadow-[0_0_14px_rgba(255,46,147,0.45)]" />
                <span>
                  Ana <span className="text-gradient-pink-purple">Oliveira</span>
                </span>
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Fechar menu"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-pink-500/30 bg-pink-500/10 text-pink-200 transition-colors hover:bg-pink-500/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Centered navigation links */}
            <ul className="relative z-10 flex flex-col items-center gap-6">
              {NAV_LINKS.map((item, idx) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ delay: 0.08 + idx * 0.05, duration: 0.35 }}
                >
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-display text-3xl font-bold tracking-tight text-white transition-colors hover:text-[#FF2E93]"
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>

            <p className="relative z-10 text-center font-mono text-xs text-pink-200/60">
              Ana Oliveira • Front-end Sênior
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
