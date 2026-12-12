import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsVisible(false);
            onComplete?.();
          }, 350);
          return 100;
        }
        const step = Math.floor(Math.random() * 14) + 6;
        return Math.min(prev + step, 100);
      });
    }, 45);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-[#060409] px-6 py-12"
        >
          {/* Ambient organic glow */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#FF2E93]/20 blur-[140px]" />
            <div className="absolute -bottom-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#8B5CF6]/20 blur-[140px]" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 text-xs font-mono uppercase tracking-[0.35em] text-purple-300/70"
          >
            Portfólio • 2026
          </motion.div>

          <div className="relative z-10 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl border border-pink-500/30 bg-gradient-to-br from-[#FF2E93]/20 to-[#8B5CF6]/20 shadow-[0_0_50px_-10px_rgba(255,46,147,0.5)]"
            >
              <span className="font-display text-3xl font-extrabold tracking-tight text-gradient-pink-purple">
                AL
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Ana Oliveira
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-2 text-sm text-zinc-400"
            >
              Desenvolvedora Front-end Sênior
            </motion.p>
          </div>

          <div className="relative z-10 w-full max-w-xs">
            <div className="mb-2 flex items-center justify-between font-mono text-xs text-zinc-400">
              <span>Carregando experiência</span>
              <span className="text-pink-400">{progress}%</span>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#FF2E93] via-[#EC4899] to-[#8B5CF6]"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeOut", duration: 0.15 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
