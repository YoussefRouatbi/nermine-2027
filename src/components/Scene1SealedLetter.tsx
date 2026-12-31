import { useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { STORY_META } from '../data/storyData';

interface Scene1SealedLetterProps {
  onOpenComplete: () => void;
  audioActive: boolean;
  onToggleAudio: () => void;
  /** Called right when user clicks "Open my letter" so audio can start on user gesture */
  onStartAudioOnOpen: () => void;
}

type Stage = 'sealed' | 'cracking' | 'opening' | 'unfolding' | 'leaving';

export function Scene1SealedLetter({
  onOpenComplete,
  audioActive,
  onToggleAudio,
  onStartAudioOnOpen,
}: Scene1SealedLetterProps) {
  const [stage, setStage] = useState<Stage>('sealed');

  const handleOpen = () => {
    if (stage !== 'sealed') return;
    onStartAudioOnOpen();
    setStage('cracking');
    window.setTimeout(() => setStage('opening'), 520);
    window.setTimeout(() => setStage('unfolding'), 1280);
    window.setTimeout(() => setStage('leaving'), 2550);
    window.setTimeout(() => onOpenComplete(), 3250);
  };

  const isSealBroken = stage !== 'sealed';
  const isFlapOpen = stage === 'opening' || stage === 'unfolding' || stage === 'leaving';
  const isLetterOut = stage === 'unfolding' || stage === 'leaving';

  return (
    <motion.section
      id="sealed-letter"
      aria-label="La lettre scellée"
      initial={{ opacity: 0 }}
      animate={{ opacity: stage === 'leaving' ? 0 : 1 }}
      transition={{ duration: stage === 'leaving' ? 0.75 : 1.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-5 py-12"
      style={{
        background:
          'radial-gradient(ellipse at 50% 44%, #320914 0%, #19040a 50%, #0b0104 100%)',
      }}
    >
      {/* Subtle warm golden halo behind the envelope */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl sm:h-[540px] sm:w-[540px]"
        style={{
          background:
            'radial-gradient(circle, rgba(209, 178, 117, 0.16) 0%, rgba(122, 26, 46, 0.18) 42%, transparent 72%)',
        }}
      />

      {/* Quiet audio choice in corner before opening */}
      <button
        type="button"
        onClick={onToggleAudio}
        aria-pressed={audioActive}
        aria-label={audioActive ? 'Couper le piano' : 'Activer le piano'}
        className="absolute right-4 top-4 z-20 flex min-h-[40px] items-center gap-2 rounded-full border border-[#d1b275]/25 bg-[#19040a]/70 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[#e6cf9e]/85 backdrop-blur-md transition-colors hover:border-[#d1b275]/60 sm:right-8 sm:top-6"
      >
        {audioActive ? (
          <>
            <Volume2 className="h-3.5 w-3.5 text-[#d1b275]" />
            <span>Piano</span>
          </>
        ) : (
          <>
            <VolumeX className="h-3.5 w-3.5 text-[#d1b275]/75" />
            <span>Son coupé</span>
          </>
        )}
      </button>

      {/* Above title */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{
          opacity: stage === 'unfolding' || stage === 'leaving' ? 0.25 : 1,
          y: 0,
        }}
        transition={{ duration: 1.0, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mb-8 text-center sm:mb-11"
      >
        <p className="mb-3 text-[10px] uppercase tracking-[0.42em] text-[#d1b275]/75 sm:text-[11px]">
          Édition privée
        </p>
        <h1 className="font-italic text-4xl font-light italic tracking-[0.03em] text-[#f5ebd8] sm:text-6xl">
          {STORY_META.envelopeTitle}
        </h1>
        <div className="gold-rule mx-auto mt-4 w-28" />
      </motion.div>

      {/* Tactile 3D Envelope */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: stage === 'unfolding' ? 1.03 : 1 }}
        transition={{ duration: 1.0, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[340px] sm:max-w-[430px]"
        style={{ perspective: '1300px' }}
      >
        <div
          onClick={handleOpen}
          role="presentation"
          className={`group relative block w-full aspect-[1.46/1] rounded-[3px] text-left transition-transform duration-500 ${
            stage === 'sealed' ? 'cursor-pointer hover:-translate-y-1' : 'cursor-default'
          }`}
        >
          {/* Ambient soft floor shadow */}
          <div
            aria-hidden="true"
            className="absolute -inset-x-4 -bottom-5 h-10 rounded-[100%] bg-black/70 blur-xl transition-all duration-700 group-hover:scale-105"
          />

          {/* Envelope base interior */}
          <div className="absolute inset-0 overflow-visible rounded-[3px] border border-[#d1b275]/35 bg-[#1e050b] shadow-[0_26px_64px_rgba(0,0,0,0.72)]">
            {/* Inner gold lining peeking when flap lifts */}
            <div
              className="absolute inset-[1px] rounded-[2px]"
              style={{
                background:
                  'linear-gradient(160deg, #3c101b 0%, #24070e 58%, #1a0409 100%)',
              }}
            />

            {/* Warm ivory letter gliding out & unfolding */}
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={
                isLetterOut
                  ? { y: '-48%', scale: 1.07, opacity: 1 }
                  : isFlapOpen
                    ? { y: '-18%', scale: 0.96, opacity: 1 }
                    : { y: '0%', scale: 0.94, opacity: 0.96 }
              }
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="ivory-paper absolute inset-x-[6%] bottom-[8%] top-[10%] z-10 flex flex-col items-center justify-center rounded-[2px] border border-[#b89555]/45 px-6 text-center shadow-[0_14px_38px_rgba(0,0,0,0.55)]"
            >
              <div className="pointer-events-none absolute inset-2 border border-[#661728]/25" />
              <p className="text-[9px] uppercase tracking-[0.34em] text-[#661728]/75">
                {STORY_META.envelopeDate}
              </p>
              <p className="mt-2 font-italic text-xl italic leading-snug text-[#3d0e19] sm:text-2xl">
                Habibi w 9ort 3ayni,
                <br />
                Nermine ya rou7i
              </p>
              <div className="mt-3 h-px w-12 bg-[#8d6f3c]/50" />
            </motion.div>

            {/* Left & right triangular envelope pocket folds */}
            <svg
              viewBox="0 0 440 300"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="envLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#420d19" />
                  <stop offset="100%" stopColor="#28070f" />
                </linearGradient>
                <linearGradient id="envRight" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#3c0b16" />
                  <stop offset="100%" stopColor="#24060d" />
                </linearGradient>
                <linearGradient id="envBottom" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#4b0f1d" />
                  <stop offset="100%" stopColor="#2e0812" />
                </linearGradient>
              </defs>
              {/* Left wing */}
              <polygon points="0,0 222,158 0,300" fill="url(#envLeft)" />
              {/* Right wing */}
              <polygon points="440,0 218,158 440,300" fill="url(#envRight)" />
              {/* Bottom fold */}
              <polygon points="0,300 220,144 440,300" fill="url(#envBottom)" />
              {/* Subtle antique gold creases */}
              <polyline
                points="0,300 220,144 440,300"
                fill="none"
                stroke="rgba(209, 178, 117, 0.28)"
                strokeWidth="1"
              />
              <line
                x1="0"
                y1="0"
                x2="220"
                y2="156"
                stroke="rgba(209, 178, 117, 0.14)"
                strokeWidth="0.9"
              />
              <line
                x1="440"
                y1="0"
                x2="220"
                y2="156"
                stroke="rgba(209, 178, 117, 0.14)"
                strokeWidth="0.9"
              />
            </svg>

            {/* Top triangular flap rotating open in 3D */}
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{
                rotateX: isFlapOpen ? -172 : 0,
              }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              style={{
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
                zIndex: isFlapOpen ? 5 : 30,
              }}
              className="pointer-events-none absolute inset-x-0 top-0 h-[56%]"
            >
              <svg
                viewBox="0 0 440 168"
                preserveAspectRatio="none"
                className="h-full w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
              >
                <defs>
                  <linearGradient id="envTop" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#561222" />
                    <stop offset="62%" stopColor="#3c0b17" />
                    <stop offset="100%" stopColor="#2c0710" />
                  </linearGradient>
                </defs>
                <polygon points="0,0 440,0 220,166" fill="url(#envTop)" />
                <polyline
                  points="2,1 220,164 438,1"
                  fill="none"
                  stroke="rgba(209, 178, 117, 0.38)"
                  strokeWidth="1.2"
                />
              </svg>
            </motion.div>

            {/* Thin outer corner gold border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[6px] z-20 rounded-[1px] border border-[#d1b275]/18"
            />

            {/* Crimson Wax Seal with Y & N initials */}
            <div
              className="pointer-events-none absolute left-1/2 top-[53%] z-40 -translate-x-1/2 -translate-y-1/2"
              aria-hidden="true"
            >
              {/* Subtle warm shimmer around unbroken seal */}
              {!isSealBroken && (
                <div className="absolute -inset-3 rounded-full bg-[#b89555]/15 blur-md transition-opacity duration-500 group-hover:bg-[#d1b275]/30" />
              )}

              {/* Left half of wax seal */}
              <motion.div
                initial={false}
                animate={
                  isSealBroken
                    ? { x: -26, y: 12, rotate: -18, opacity: 0, scale: 0.9 }
                    : { x: 0, y: 0, rotate: 0, opacity: 1, scale: 1 }
                }
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex h-[74px] w-[74px] items-center justify-center sm:h-[84px] sm:w-[84px]"
                style={{
                  clipPath: isSealBroken
                    ? 'polygon(0 0, 54% 0, 44% 46%, 56% 100%, 0 100%)'
                    : 'none',
                }}
              >
                <WaxSealSvg initials={STORY_META.initials} />
              </motion.div>

              {/* Right cracked half shown only during break */}
              {isSealBroken && (
                <motion.div
                  initial={{ x: 0, y: 0, rotate: 0, opacity: 1, scale: 1 }}
                  animate={{ x: 28, y: 16, rotate: 22, opacity: 0, scale: 0.88 }}
                  transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 flex h-[74px] w-[74px] items-center justify-center sm:h-[84px] sm:w-[84px]"
                  style={{
                    clipPath: 'polygon(54% 0, 100% 0, 100% 100%, 56% 100%, 44% 46%)',
                  }}
                >
                  <WaxSealSvg initials={STORY_META.initials} />
                </motion.div>
              )}

              {/* Tiny gold dust burst when seal breaks */}
              {stage === 'cracking' && (
                <motion.div
                  initial={{ opacity: 0.9, scale: 0.6 }}
                  animate={{ opacity: 0, scale: 2.1 }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                  className="absolute inset-0 rounded-full border border-[#e6cf9e]/65"
                />
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Date and tactile open button */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{
          opacity: stage === 'unfolding' || stage === 'leaving' ? 0 : 1,
          y: 0,
        }}
        transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-10 flex flex-col items-center gap-6 text-center sm:mt-12"
      >
        <p className="font-display text-sm tracking-[0.28em] text-[#e6cf9e]/85 sm:text-base">
          {STORY_META.envelopeDate}
        </p>

        <button
          type="button"
          onClick={handleOpen}
          disabled={stage !== 'sealed'}
          className="group relative min-h-[46px] overflow-hidden rounded-full border border-[#d1b275]/55 bg-[#2a0811]/70 px-8 py-2.5 text-[11px] uppercase tracking-[0.32em] text-[#f5ebd8] shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-all duration-500 hover:border-[#e6cf9e] hover:bg-[#49101f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d1b275] disabled:opacity-50"
        >
          <span className="relative z-10">{STORY_META.openButtonLabel}</span>
          <span
            aria-hidden="true"
            className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#e6cf9e]/18 to-transparent transition-transform duration-700 group-hover:translate-x-full"
          />
        </button>
      </motion.div>
    </motion.section>
  );
}

function WaxSealSvg({ initials }: { initials: string }) {
  return (
    <div className="relative h-full w-full drop-shadow-[0_6px_14px_rgba(0,0,0,0.72)]">
      <svg viewBox="0 0 100 100" className="h-full w-full">
        <defs>
          <radialGradient id="waxGrad" cx="35%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#9f2a3e" />
            <stop offset="48%" stopColor="#6f1426" />
            <stop offset="86%" stopColor="#460916" />
            <stop offset="100%" stopColor="#2e040d" />
          </radialGradient>
        </defs>
        {/* Organic scalloped wax contour */}
        <path
          d="M50 3 C60 2, 69 7, 77 12 C86 17, 92 25, 95 36 C98 46, 98 58, 93 68 C89 79, 80 88, 69 92 C59 97, 46 98, 35 94 C24 91, 14 82, 9 71 C4 61, 3 48, 7 37 C11 26, 19 16, 29 10 C36 6, 43 3, 50 3 Z"
          fill="url(#waxGrad)"
          stroke="rgba(230, 198, 138, 0.3)"
          strokeWidth="1"
        />
        {/* Inner stamped ridge */}
        <circle
          cx="50"
          cy="50"
          r="35"
          fill="none"
          stroke="rgba(230, 198, 138, 0.38)"
          strokeWidth="1.2"
        />
        <circle
          cx="50"
          cy="50"
          r="31"
          fill="rgba(42, 4, 12, 0.25)"
          stroke="rgba(255, 226, 180, 0.16)"
          strokeWidth="0.7"
        />
      </svg>
      <span
        className="pointer-events-none absolute inset-0 flex items-center justify-center font-italic text-base font-medium italic tracking-[0.06em] text-[#ecd6a8] sm:text-lg"
        style={{ textShadow: '0 1px 2px rgba(25, 2, 8, 0.85)' }}
      >
        {initials}
      </span>
    </div>
  );
}
