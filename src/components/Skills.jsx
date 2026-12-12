import { TECH_CATEGORIES } from "../data/portfolioData";
import { RevealSection } from "./RevealSection";

export function Skills() {
  return (
    <section id="stack" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <RevealSection className="mb-14 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.28em] text-pink-400">
          04 // Arsenal Tecnológico
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Stack & <span className="text-gradient-pink-purple">Especialidades</span>
        </h2>
      </RevealSection>

      <div className="grid gap-6 lg:grid-cols-3">
        {TECH_CATEGORIES.map((category, idx) => (
          <RevealSection
            key={category.title}
            delay={idx * 0.12}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-md transition-all duration-300 hover:border-purple-500/40"
          >
            <div className="pointer-events-none absolute -bottom-12 -right-12 h-36 w-36 rounded-full bg-gradient-to-br from-[#FF2E93]/15 to-[#8B5CF6]/15 blur-2xl" />
            <h3 className="font-display text-xl font-bold text-white">
              {category.title}
            </h3>
            <p className="mt-2 text-sm text-zinc-400">{category.description}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {category.items.map((item) => (
                <span
                  key={item}
                  className="rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent px-3.5 py-1.5 font-mono text-xs text-zinc-200 transition-all hover:border-pink-500/50 hover:text-pink-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </RevealSection>
        ))}
      </div>
    </section>
  );
}
