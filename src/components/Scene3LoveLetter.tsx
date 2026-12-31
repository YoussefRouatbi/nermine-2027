import { motion } from 'framer-motion';
import {
  LETTER_SECTIONS,
  STORY_META,
  getPhotoById,
  type LetterSection,
} from '../data/storyData';
import { PhotoFrame } from './PhotoFrame';

interface Scene3LoveLetterProps {
  onOpenLightbox: (photoId: string) => void;
}

export function Scene3LoveLetter({ onOpenLightbox }: Scene3LoveLetterProps) {
  return (
    <section
      id="letter"
      aria-label="La lettre d’amour"
      className="relative w-full overflow-hidden py-24 sm:py-32"
      style={{
        background:
          'linear-gradient(180deg, #110307 0%, #240710 22%, #19040a 78%, #100206 100%)',
      }}
    >
      {/* Chapter header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mb-16 max-w-2xl px-6 text-center sm:mb-24"
      >
        <p className="mb-2.5 text-[10px] uppercase tracking-[0.42em] text-[#d1b275]/80">
          Acte III · {STORY_META.envelopeDate}
        </p>
        <h2 className="font-italic text-4xl font-light italic text-[#f5ebd8] sm:text-6xl">
          {STORY_META.letterHeading}
        </h2>
        <p className="mt-3 font-display text-sm tracking-[0.18em] text-[#e6cf9e]/70 uppercase">
          {STORY_META.letterSubheading}
        </p>
        <div className="gold-rule mx-auto mt-6 w-28" />
      </motion.div>

      {/* Alternating warm ivory letter cards & cinematic photo interludes */}
      <div className="flex flex-col gap-16 sm:gap-24">
        {LETTER_SECTIONS.map((section) => (
          <div key={section.id} className="w-full">
            {/* Archival warm ivory letter sheet */}
            <div className="mx-auto w-full max-w-[740px] px-4 sm:px-6">
              <motion.article
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="ivory-paper relative rounded-[3px] border border-[#661728]/35 px-7 py-10 shadow-[0_28px_72px_rgba(0,0,0,0.62)] sm:px-14 sm:py-14"
              >
                {/* Delicate double burgundy + gold archival border */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2.5 rounded-[1px] border border-[#661728]/25 sm:inset-3.5"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3.5 rounded-[1px] border border-[#b89555]/30 sm:inset-[19px]"
                />

                {/* Subtle pressed corner ornament */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-5 text-xs text-[#661728]/35 sm:right-7 sm:top-7"
                >
                  ✦
                </span>

                <p className="relative z-10 mb-5 text-[10px] uppercase tracking-[0.34em] text-[#6b1a2a]/75">
                  {section.chapterLabel}
                </p>

                <p
                  className={
                    section.isGreeting
                      ? 'relative z-10 font-italic text-3xl font-medium italic leading-[1.35] text-[#3a0b15] sm:text-5xl'
                      : section.isClosing
                        ? 'relative z-10 font-italic text-2xl font-medium italic leading-[1.5] text-[#3a0b15] sm:text-4xl'
                        : 'relative z-10 font-serif text-[1.2rem] leading-[1.9] tracking-[0.005em] text-[#2b0f14] sm:text-[1.42rem] sm:leading-[1.95]'
                  }
                >
                  {section.text}
                </p>

                {section.isClosing && (
                  <div className="relative z-10 mt-8 flex items-center gap-4 border-t border-[#661728]/18 pt-6">
                    <div className="h-px flex-1 bg-[#8d6f3c]/35" />
                    <span className="font-italic text-xl italic text-[#5e1424] sm:text-2xl">
                      {STORY_META.finaleSignature}
                    </span>
                  </div>
                )}
              </motion.article>
            </div>

            {/* Interleaved cinematic photo pause */}
            {section.interludeLayout !== 'none' && section.afterPhotos.length > 0 && (
              <PhotoInterlude section={section} onOpenLightbox={onOpenLightbox} />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function PhotoInterlude({
  section,
  onOpenLightbox,
}: {
  section: LetterSection;
  onOpenLightbox: (id: string) => void;
}) {
  const photos = section.afterPhotos
    .map((id) => getPhotoById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  if (photos.length === 0) return null;

  return (
    <div className="mt-14 w-full sm:mt-20">
      {section.interludeLayout === 'quiet-portrait' && photos[0] && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-sm px-6 sm:max-w-md"
        >
          <button
            type="button"
            onClick={() => onOpenLightbox(photos[0].id)}
            className="group block w-full border border-[#d1b275]/35 bg-[#120307] p-2.5 shadow-[0_30px_80px_rgba(0,0,0,0.75)] transition-transform duration-700 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-[#d1b275]"
          >
            <PhotoFrame
              photo={photos[0]}
              className="aspect-[3/4] w-full"
              imgClassName="group-hover:scale-[1.03]"
            />
          </button>
        </motion.div>
      )}

      {section.interludeLayout === 'overlap-pair' && photos[0] && photos[1] && (
        <div className="mx-auto grid max-w-4xl grid-cols-1 items-center px-6 sm:grid-cols-12 sm:gap-0">
          <motion.div
            initial={{ opacity: 0, x: -20, rotate: -1.5 }}
            whileInView={{ opacity: 1, x: 0, rotate: -1.8 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mx-auto w-[86%] max-w-sm sm:col-span-7 sm:mx-0 sm:w-full sm:max-w-none"
          >
            <button
              type="button"
              onClick={() => onOpenLightbox(photos[0].id)}
              className="group block w-full border border-[#d1b275]/35 bg-[#150409] p-2 shadow-[0_28px_72px_rgba(0,0,0,0.78)] transition-transform duration-700 hover:scale-[1.015] focus-visible:outline-2 focus-visible:outline-[#d1b275]"
            >
              <PhotoFrame
                photo={photos[0]}
                className="aspect-[3/4] w-full"
                imgClassName="group-hover:scale-[1.03]"
              />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28, rotate: 2.5 }}
            whileInView={{ opacity: 1, y: 0, rotate: 2.2 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 -mt-12 ml-auto w-[72%] max-w-xs sm:col-span-6 sm:-ml-16 sm:mt-28 sm:w-full sm:max-w-none"
          >
            <button
              type="button"
              onClick={() => onOpenLightbox(photos[1].id)}
              className="ivory-paper group block w-full p-2.5 pb-8 shadow-[0_28px_70px_rgba(0,0,0,0.8)] transition-transform duration-700 hover:rotate-0 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-[#d1b275]"
            >
              <PhotoFrame
                photo={photos[1]}
                className="aspect-square w-full"
                imgClassName="group-hover:scale-[1.28]"
              />
              <p className="mt-3 text-center font-italic text-base italic text-[#4a1220]">
                {photos[1].caption}
              </p>
            </button>
          </motion.div>
        </div>
      )}

      {section.interludeLayout === 'full-bleed' && photos[0] && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full"
        >
          <button
            type="button"
            onClick={() => onOpenLightbox(photos[0].id)}
            className="group relative block w-full overflow-hidden border-y border-[#d1b275]/28 bg-[#0b0104] focus-visible:outline-2 focus-visible:outline-[#d1b275]"
          >
            <div className="mx-auto max-w-6xl">
              <PhotoFrame
                photo={photos[0]}
                className="aspect-[16/9] max-h-[78vh] w-full"
                imgClassName="group-hover:scale-[1.025]"
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f0206]/70 via-transparent to-[#0f0206]/35"
            />
          </button>
        </motion.div>
      )}

      {section.interludeLayout === 'diptych' && photos[0] && photos[1] && (
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-6 px-5 sm:grid-cols-12 sm:gap-8 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="sm:col-span-5"
          >
            <button
              type="button"
              onClick={() => onOpenLightbox(photos[0].id)}
              className="group block w-full border border-[#d1b275]/30 bg-[#140409] p-2 shadow-[0_26px_70px_rgba(0,0,0,0.75)] focus-visible:outline-2 focus-visible:outline-[#d1b275]"
            >
              <PhotoFrame
                photo={photos[0]}
                className="aspect-[3/4] w-full"
                imgClassName="group-hover:scale-[1.03]"
              />
            </button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.95, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="sm:col-span-7 sm:mt-14"
          >
            <button
              type="button"
              onClick={() => onOpenLightbox(photos[1].id)}
              className="group block w-full border border-[#d1b275]/30 bg-[#140409] p-2 shadow-[0_26px_70px_rgba(0,0,0,0.75)] focus-visible:outline-2 focus-visible:outline-[#d1b275]"
            >
              <PhotoFrame
                photo={photos[1]}
                className="aspect-[4/3] w-full"
                imgClassName="group-hover:scale-[1.03]"
              />
            </button>
          </motion.div>
        </div>
      )}

      {section.interludeLayout === 'single-wide' && photos[0] && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-lg px-6 sm:max-w-xl"
        >
          <button
            type="button"
            onClick={() => onOpenLightbox(photos[0].id)}
            className="group block w-full border border-[#d1b275]/35 bg-[#0f0206] p-2.5 shadow-[0_32px_88px_rgba(0,0,0,0.84)] focus-visible:outline-2 focus-visible:outline-[#d1b275]"
          >
            <PhotoFrame
              photo={photos[0]}
              className="aspect-[3/4] max-h-[76vh] w-full"
              imgClassName="group-hover:scale-[1.03]"
            />
          </button>
        </motion.div>
      )}

      {/* Quiet cinematic pause whisper */}
      {section.pauseQuote && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.0, delay: 0.15 }}
          className="mt-10 text-center font-italic text-lg italic tracking-[0.06em] text-[#e6cf9e]/68 sm:mt-12 sm:text-xl"
        >
          — {section.pauseQuote} —
        </motion.p>
      )}
    </div>
  );
}
