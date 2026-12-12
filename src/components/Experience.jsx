import { Briefcase, Calendar } from "lucide-react";
import { EXPERIENCES } from "../data/portfolioData";
import { RevealSection } from "./RevealSection";

export function Experience() {
  return (
    <section id="experiencia" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
      {/* Subtle organic aura */}
      <div className="pointer-events-none absolute top-1/2 left-0 h-96 w-96 -translate-y-1/2 rounded-full bg-[#8B5CF6]/15 blur-[150px]" />

      <RevealSection className="mb-16">
        <span className="font-mono text-xs uppercase tracking-[0.28em] text-pink-400">
          02 // Trajetória Profissional
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Experiência & <span className="text-gradient-pink-purple">Evolução</span>
        </h2>
      </RevealSection>

      <div className="relative space-y-8 pl-6 sm:pl-10">
        {/* Glowing vertical timeline spine */}
        <div className="absolute top-2 bottom-2 left-[7px] w-[2px] bg-gradient-to-b from-[#FF2E93] via-[#A855F7] to-transparent sm:left-[15px]" />

        {EXPERIENCES.map((exp, index) => (
          <RevealSection key={exp.id} delay={index * 0.12} className="relative">
            {/* Timeline dot */}
            <span
              className={`absolute -left-[25px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-[33px] ${
                exp.highlight
                  ? "border-[#FF2E93] bg-[#FF2E93] shadow-[0_0_20px_rgba(255,46,147,0.9)]"
                  : "border-purple-400 bg-[#060409]"
              }`}
            />

            <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md transition-all duration-300 hover:border-pink-500/40 hover:bg-white/[0.05] sm:p-8">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br from-[#FF2E93]/10 to-[#8B5CF6]/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                      {exp.company}
                    </h3>
                    {exp.highlight && (
                      <span className="rounded-full bg-gradient-to-r from-[#FF2E93] to-[#8B5CF6] px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
                        {exp.highlight}
                      </span>
                    )}
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-base font-medium text-pink-300">
                    <Briefcase className="h-4 w-4 text-pink-400" />
                    {exp.role}
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 self-start rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 font-mono text-xs text-purple-200 sm:self-auto">
                  <Calendar className="h-3.5 w-3.5 text-purple-400" />
                  {exp.period}
                </div>
              </div>

              <p className="mt-5 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                {exp.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {exp.stacks.map((stack) => (
                  <span
                    key={stack}
                    className="rounded-lg border border-white/10 bg-black/40 px-3 py-1 font-mono text-xs text-zinc-200 transition-colors group-hover:border-pink-500/30"
                  >
                    {stack}
                  </span>
                ))}
              </div>
            </div>
          </RevealSection>
        ))}
      </div>
    </section>
  );
}
