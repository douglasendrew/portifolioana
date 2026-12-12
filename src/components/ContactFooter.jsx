import { MessageCircle, ArrowUp } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { RevealSection } from "./RevealSection";

export function ContactFooter() {
  const whatsappUrl = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(
    PROFILE.whatsappMessage
  )}`;

  return (
    <footer id="contato" className="relative overflow-hidden px-4 pt-24 pb-12 sm:px-6">
      {/* Ambient closing glow */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-t from-[#FF2E93]/20 via-[#8B5CF6]/15 to-transparent blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <RevealSection className="overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-8 text-center backdrop-blur-xl sm:p-14">
          <span className="font-mono text-xs uppercase tracking-[0.28em] text-pink-400">
            05 // Vamos Conversar
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Pronta para o próximo{" "}
            <span className="text-gradient-pink-purple">grande projeto.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            Tem uma ideia, vaga ou projeto desafiador? Me chame diretamente no
            WhatsApp e vamos construir algo extraordinário juntos.
          </p>

          <div className="mt-9 flex justify-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#FF2E93] via-[#EC4899] to-[#8B5CF6] px-8 py-4 text-base font-bold text-white shadow-[0_0_45px_-5px_rgba(255,46,147,0.8)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_65px_rgba(255,46,147,1)] sm:w-auto"
            >
              <MessageCircle className="h-5 w-5 transition-transform group-hover:rotate-12" />
              Chamar no WhatsApp
            </a>
          </div>
        </RevealSection>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-zinc-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. Todos os direitos reservados.
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-1.5 font-mono text-zinc-400 transition-colors hover:text-pink-400"
          >
            Voltar ao topo
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
