import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { STORY_META } from '../data/storyData';

interface Scene5FinaleProps {
  onReplay: () => void;
}

export function Scene5Finale({ onReplay }: Scene5FinaleProps) {
  return (
    <section
      id="finale"
      aria-label="L’instant final"
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-6 py-24 text-center"
      style={{
        background:
          'radial-gradient(ellipse at 50% 50%, #24060e 0%, #100206 50%, #070103 100%)',
      }}
    >
      {/* Soft warm antique-gold ambient halo */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl sm:h-[520px] sm:w-[520px]"
        style={{
          background:
            'radial-gradient(circle, rgba(226, 194, 128, 0.18) 0%, rgba(128, 28, 48, 0.16) 44%, transparent 74%)',
        }}
      />

      <div className="relative z-10 flex max-w-3xl flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 text-[10px] uppercase tracking-[0.44em] text-[#d1b275]/75"
        >
          {STORY_META.initials} · Fin
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.15, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-xl font-normal tracking-[0.04em] text-[#e8d9be]/90 sm:text-3xl"
        >
          {STORY_META.finaleLine1}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.15, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 font-display text-xl font-normal tracking-[0.04em] text-[#f5ebd8] sm:text-3xl"
        >
          {STORY_META.finaleLine2}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.3 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.0, delay: 1.35, ease: [0.22, 1, 0.36, 1] }}
          className="gold-rule my-10 w-32 sm:my-12 sm:w-44"
        />

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.35, delay: 1.65, ease: [0.22, 1, 0.36, 1] }}
          className="font-italic text-4xl font-light italic leading-[1.22] text-[#f7eedc] sm:text-6xl md:text-7xl"
          style={{
            textShadow: '0 0 42px rgba(226, 192, 128, 0.28)',
          }}
        >
          {STORY_META.finaleClosing}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.1, delay: 2.25 }}
          className="mt-8 font-italic text-lg italic tracking-[0.12em] text-[#d1b275]/80 sm:text-xl"
        >
          {STORY_META.finaleSignature}
        </motion.p>

        <motion.button
          type="button"
          onClick={onReplay}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 2.6, ease: [0.22, 1, 0.36, 1] }}
          className="group mt-14 flex min-h-[46px] items-center gap-2.5 rounded-full border border-[#d1b275]/40 bg-[#1a050a]/75 px-7 py-2.5 text-[11px] uppercase tracking-[0.3em] text-[#f5ebd8] transition-all duration-500 hover:border-[#e6cf9e] hover:bg-[#3a0d18] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d1b275]"
        >
          <RotateCcw className="h-3.5 w-3.5 text-[#d1b275] transition-transform duration-500 group-hover:-rotate-45" />
          <span>{STORY_META.replayLabel}</span>
        </motion.button>
      </div>
    </section>
  );
}
