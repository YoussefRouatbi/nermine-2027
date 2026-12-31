import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { StoryPhoto } from '../data/storyData';

interface LightboxProps {
  photos: StoryPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({
  photos,
  currentIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const photo = currentIndex !== null ? photos[currentIndex] : null;

  useEffect(() => {
    if (currentIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((currentIndex + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [currentIndex, photos.length, onClose, onChangeIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || currentIndex === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) > 48) {
      if (diff < 0) onChangeIndex((currentIndex + 1) % photos.length);
      else onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
    }
  };

  return (
    <AnimatePresence>
      {photo && currentIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo souvenir ${currentIndex + 1} sur ${photos.length}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0205]/95 px-4 py-6 backdrop-blur-md sm:px-10"
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Warm ambient glow behind the photograph */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, rgba(118, 30, 48, 0.32) 0%, transparent 58%)',
            }}
          />

          {/* Top bar */}
          <div
            className="relative z-10 flex w-full max-w-5xl items-center justify-between pb-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#d1b275]/85">
              <span>{photo.filmLabel}</span>
              <span className="h-px w-5 bg-[#d1b275]/40" />
              <span>
                {String(currentIndex + 1).padStart(2, '0')} /{' '}
                {String(photos.length).padStart(2, '0')}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer la photo en plein écran"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d1b275]/35 bg-[#1b050b]/75 text-[#f5ebd8] transition-colors hover:border-[#d1b275] hover:bg-[#3a0d18] focus-visible:outline-2 focus-visible:outline-[#d1b275]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Center photograph preserving exact original proportions */}
          <div
            className="relative z-10 flex w-full max-w-5xl flex-1 items-center justify-center overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                onChangeIndex((currentIndex - 1 + photos.length) % photos.length)
              }
              aria-label="Photo précédente"
              className="absolute left-0 z-20 hidden h-12 w-12 items-center justify-center rounded-full border border-[#d1b275]/30 bg-[#140308]/75 text-[#f5ebd8] transition-all hover:border-[#d1b275] hover:bg-[#3a0d18] focus-visible:outline-2 focus-visible:outline-[#d1b275] sm:flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <AnimatePresence mode="wait">
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: -6 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="flex max-h-full max-w-full flex-col items-center"
              >
                <div className="relative overflow-hidden border border-[#d1b275]/35 bg-[#130408] p-1.5 shadow-[0_30px_90px_rgba(0,0,0,0.85)] sm:p-2">
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    className={`max-h-[68vh] w-auto max-w-[88vw] object-contain sm:max-h-[72vh] sm:max-w-[74vw] ${
                      photo.frameStyle === 'white-rounded' ? 'rounded-xl' : ''
                    }`}
                    style={{ objectPosition: photo.objectPosition }}
                  />
                </div>
                <figcaption className="mt-4 max-w-md text-center font-italic text-xl italic tracking-wide text-[#f5ebd8]/90 sm:text-2xl">
                  {photo.caption}
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => onChangeIndex((currentIndex + 1) % photos.length)}
              aria-label="Photo suivante"
              className="absolute right-0 z-20 hidden h-12 w-12 items-center justify-center rounded-full border border-[#d1b275]/30 bg-[#140308]/75 text-[#f5ebd8] transition-all hover:border-[#d1b275] hover:bg-[#3a0d18] focus-visible:outline-2 focus-visible:outline-[#d1b275] sm:flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile bottom navigation */}
          <div
            className="relative z-10 mt-4 flex items-center gap-6 sm:hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                onChangeIndex((currentIndex - 1 + photos.length) % photos.length)
              }
              aria-label="Photo précédente"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d1b275]/35 bg-[#1b050b]/80 text-[#f5ebd8]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#d1b275]/75">
              Glisser ou toucher
            </span>
            <button
              type="button"
              onClick={() => onChangeIndex((currentIndex + 1) % photos.length)}
              aria-label="Photo suivante"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d1b275]/35 bg-[#1b050b]/80 text-[#f5ebd8]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
