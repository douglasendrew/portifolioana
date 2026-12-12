import { PROFILE, STATS } from "../data/portfolioData";
import { RevealSection } from "./RevealSection";

export function About() {
  return (
    <section id="sobre" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
        <RevealSection className="lg:col-span-7" direction="left">
          <span className="font-mono text-xs uppercase tracking-[0.28em] text-pink-400">
            01 // Sobre Mim
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Engenharia front-end com{" "}
            <span className="text-gradient-pink-purple">alma de design.</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-zinc-300 sm:text-lg">
            {PROFILE.bio}
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-xs font-mono text-purple-200/80">
            <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5">
              {PROFILE.location}
            </span>
            <span className="rounded-full border border-pink-500/30 bg-pink-500/10 px-4 py-1.5">
              React.JS • Next.js • Tailwind CSS
            </span>
          </div>
        </RevealSection>

        <div className="grid grid-cols-2 gap-4 lg:col-span-5">
          {STATS.map((stat, idx) => (
            <RevealSection
              key={stat.label}
              delay={idx * 0.1}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md transition-all duration-300 hover:border-pink-500/40 hover:bg-white/[0.06]"
            >
              <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br from-[#FF2E93]/20 to-[#8B5CF6]/20 blur-2xl transition-opacity group-hover:opacity-100" />
              <div className="font-display text-3xl font-extrabold text-gradient-pink-purple sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-2 text-xs font-medium text-zinc-400 sm:text-sm">
                {stat.label}
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}
