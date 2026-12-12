import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../data/portfolioData";
import { RevealSection } from "./RevealSection";

export function Projects() {
  return (
    <section id="projetos" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <RevealSection className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.28em] text-pink-400">
            03 // Projetos Recentes
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Criações que{" "}
            <span className="text-gradient-pink-purple">geram impacto</span>
          </h2>
        </div>
        <p className="max-w-md text-sm text-zinc-400">
          Seleção de arquiteturas front-end, design systems e aplicações full stack
          desenvolvidas com foco em escala e experiência do usuário.
        </p>
      </RevealSection>

      <div className="grid gap-6 md:grid-cols-2">
        {PROJECTS.map((project, idx) => {
          const CardWrapper = project.url ? "a" : "div";
          const linkProps = project.url
            ? {
                href: project.url,
                target: "_blank",
                rel: "noopener noreferrer",
              }
            : {};

          return (
            <RevealSection
              key={project.id}
              delay={idx * 0.1}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-md transition-all duration-500 hover:-translate-y-1.5 hover:border-pink-500/40 hover:bg-white/[0.05]"
            >
              <CardWrapper
                {...linkProps}
                className="flex h-full flex-col justify-between p-7"
              >
                {/* Top gradient accent bar */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.accent} opacity-70 transition-opacity group-hover:opacity-100`}
                />

                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-purple-300">
                      {project.category} • {project.year}
                    </span>
                    {project.url && (
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition-all group-hover:border-pink-500/50 group-hover:bg-pink-500/20 group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-white transition-colors group-hover:text-pink-300">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {project.description}
                  </p>
                </div>

                <div className="mt-7">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/10 bg-black/40 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </CardWrapper>
            </RevealSection>
          );
        })}
      </div>
    </section>
  );
}
