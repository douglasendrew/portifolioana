import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Sparkles, MessageCircle } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export function Hero() {
  const { scrollY } = useScroll();
  const yGlow = useTransform(scrollY, [0, 600], [0, 140]);
  const opacityHero = useTransform(scrollY, [0, 450], [1, 0.25]);

  const whatsappUrl = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(
    PROFILE.whatsappMessage
  )}`;

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-28 pb-20 sm:px-6">
      {/* Organic ambient pink & purple auras (no grid/squares) */}
      <motion.div
        style={{ y: yGlow }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute top-[-10%] left-[-8%] h-[520px] w-[520px] rounded-full bg-[#FF2E93]/20 blur-[150px]" />
        <div className="absolute top-[15%] right-[-10%] h-[580px] w-[580px] rounded-full bg-[#8B5CF6]/20 blur-[160px]" />
        <div className="absolute bottom-[-15%] left-[30%] h-[460px] w-[460px] rounded-full bg-[#EC4899]/15 blur-[150px]" />
      </motion.div>

      <motion.div
        style={{ opacity: opacityHero }}
        className="relative z-10 mx-auto max-w-5xl text-center"
      >
        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[5.25rem] lg:leading-[1.05]"
        >
          {PROFILE.name.split(" ").slice(0, 2).join(" ")}{" "}
          <span className="text-gradient-pink-purple">
            {PROFILE.name.split(" ").slice(2).join(" ")}
          </span>
        </motion.h1>

        {/* Role */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-5 font-mono text-sm uppercase tracking-[0.25em] text-purple-300/90 sm:text-base"
        >
          {PROFILE.role}
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-xl"
        >
          {PROFILE.tagline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#projetos"
            className="group inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#FF2E93] to-[#8B5CF6] px-7 py-4 text-sm font-semibold text-white shadow-[0_0_40px_-8px_rgba(255,46,147,0.75)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_55px_-4px_rgba(255,46,147,0.95)] sm:w-auto"
          >
            Explorar Projetos
            <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-20 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-500">
            Role para descobrir
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="h-8 w-[1px] bg-gradient-to-b from-pink-500 to-transparent"
          />
        </motion.div>
      </motion.div>

      {/* Gradient transition between Hero and About */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent via-[#FF2E93]/10 to-[#060409]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-pink-500/35 to-transparent"
      />
    </section>
  );
}
