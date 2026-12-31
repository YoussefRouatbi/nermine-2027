import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { STORY_META, STORY_PHOTOS, type StoryPhoto } from '../data/storyData';
import { PhotoFrame } from './PhotoFrame';

interface Scene4GalleryProps {
  onOpenLightbox: (photoId: string) => void;
}

export function Scene4Gallery({ onOpenLightbox }: Scene4GalleryProps) {
  const filmstripRef = useRef<HTMLDivElement | null>(null);

  const filmstripPhotos = STORY_PHOTOS.filter((p) => p.galleryGroup === 'filmstrip');
  const polaroidPhotos = STORY_PHOTOS.filter((p) => p.galleryGroup === 'polaroids');
  const wallPhotos = STORY_PHOTOS.filter((p) => p.galleryGroup === 'wall');
  const editorialPhotos = STORY_PHOTOS.filter((p) => p.galleryGroup === 'editorial');

  const scrollFilmstrip = (dir: -1 | 1) => {
    const el = filmstripRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.78, 520), behavior: 'smooth' });
  };

  return (
    <section
      id="gallery"
      aria-label="Une galerie de nous"
      className="relative w-full overflow-hidden py-24 sm:py-32"
      style={{
        background:
          'linear-gradient(180deg, #100206 0%, #1c050c 30%, #150409 74%, #0b0104 100%)',
      }}
    >
      {/* Exhibition Title */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mb-16 max-w-2xl px-6 text-center sm:mb-24"
      >
        <p className="mb-2.5 text-[10px] uppercase tracking-[0.42em] text-[#d1b275]/80">
          Acte IV · Exposition privée
        </p>
        <h2 className="font-italic text-4xl font-light italic text-[#f5ebd8] sm:text-6xl">
          {STORY_META.galleryHeading}
        </h2>
        <p className="mt-3 text-base text-[#e6d5bc]/75 sm:text-lg">
          {STORY_META.gallerySubheading} — touche une photo pour t’en approcher.
        </p>
        <div className="gold-rule mx-auto mt-6 w-28" />
      </motion.div>

      {/* 1. Horizontal 35mm Filmstrip */}
      <div className="mb-24 sm:mb-32">
        <div className="mx-auto mb-5 flex max-w-6xl items-end justify-between px-5 sm:px-8">
          <div>
            <p className="text-[10px] uppercase tracking-[0.34em] text-[#d1b275]/75">
              01 · Pellicule 35mm
            </p>
            <h3 className="mt-1 font-italic text-2xl italic text-[#f5ebd8] sm:text-3xl">
              La pellicule horizontale
            </h3>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollFilmstrip(-1)}
              aria-label="Faire défiler la pellicule vers la gauche"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d1b275]/30 bg-[#19050a] text-[#f5ebd8] transition-colors hover:border-[#d1b275] hover:bg-[#3a0d18]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollFilmstrip(1)}
              aria-label="Faire défiler la pellicule vers la droite"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d1b275]/30 bg-[#19050a] text-[#f5ebd8] transition-colors hover:border-[#d1b275] hover:bg-[#3a0d18]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative border-y border-[#d1b275]/20 bg-[#080103] py-4 shadow-[inset_0_0_40px_rgba(0,0,0,0.85)]">
          {/* Top sprocket holes */}
          <div className="filmstrip-holes mb-3 h-3 w-full" aria-hidden="true" />

          <div
            ref={filmstripRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-1 sm:gap-5 sm:px-8 lg:pr-20"
          >
            {filmstripPhotos.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => onOpenLightbox(photo.id)}
                className="group relative flex w-[235px] shrink-0 snap-center flex-col overflow-hidden border border-[#d1b275]/28 bg-[#120307] p-1.5 text-left transition-transform duration-500 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-[#d1b275] sm:w-[270px]"
              >
                <PhotoFrame
                  photo={photo}
                  className="aspect-[4/5] w-full"
                  imgClassName={
                    photo.frameStyle === 'clean'
                      ? 'group-hover:scale-[1.04]'
                      : 'group-hover:scale-[1.29]'
                  }
                />
                <div className="mt-2 flex items-center justify-between px-1 text-[10px] tracking-[0.22em] text-[#d1b275]/80">
                  <span>{photo.filmLabel}</span>
                  <span className="truncate pl-2 font-italic text-xs italic tracking-normal text-[#f5ebd8]/75">
                    {photo.caption}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Bottom sprocket holes */}
          <div className="filmstrip-holes mt-3 h-3 w-full" aria-hidden="true" />
        </div>
      </div>

      {/* 2. Overlapping Polaroid Prints */}
      <div className="mx-auto mb-28 max-w-6xl px-5 sm:mb-36 sm:px-8">
        <div className="mb-12 text-center sm:mb-16">
          <p className="text-[10px] uppercase tracking-[0.34em] text-[#d1b275]/75">
            02 · Instantanés
          </p>
          <h3 className="mt-1 font-italic text-3xl italic text-[#f5ebd8] sm:text-4xl">
            Polaroids posés sur la table
          </h3>
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 justify-items-center gap-y-10 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-14 lg:grid-cols-3 lg:gap-x-2">
          {polaroidPhotos.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => onOpenLightbox(photo.id)}
              initial={{ opacity: 0, y: 24, rotate: photo.tilt ?? 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: photo.tilt ?? 0 }}
              whileHover={{ rotate: 0, scale: 1.035, zIndex: 20 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: (idx % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`ivory-paper relative w-full max-w-[290px] p-3 pb-7 text-left shadow-[0_24px_60px_rgba(0,0,0,0.72)] focus-visible:outline-2 focus-visible:outline-[#d1b275] ${
                idx % 2 === 1 ? 'sm:mt-8 lg:mt-12' : 'lg:-mt-2'
              } ${idx === 2 || idx === 4 ? 'lg:-ml-6' : ''}`}
            >
              {/* Soft translucent tape strip */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-1 bg-[#e6d5b2]/35 backdrop-blur-[1px]"
              />
              <PhotoFrame
                photo={photo}
                className={
                  photo.orientation === 'portrait'
                    ? 'aspect-[4/5] w-full'
                    : 'aspect-square w-full'
                }
              />
              <p className="mt-3.5 text-center font-italic text-lg italic leading-snug text-[#3d0f1a]">
                {photo.caption}
              </p>
              <span className="mt-1 block text-center text-[9px] uppercase tracking-[0.3em] text-[#6b1a2a]/55">
                {photo.filmLabel}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* 3. Salon Wall of Framed Photos */}
      <div className="mx-auto mb-28 max-w-6xl px-5 sm:mb-36 sm:px-8">
        <div className="mb-12 text-center sm:mb-16">
          <p className="text-[10px] uppercase tracking-[0.34em] text-[#d1b275]/75">
            03 · Le mur
          </p>
          <h3 className="mt-1 font-italic text-3xl italic text-[#f5ebd8] sm:text-4xl">
            Un mur de souvenirs encadrés
          </h3>
        </div>

        <SalonWall photos={wallPhotos} onOpenLightbox={onOpenLightbox} />
      </div>

      {/* 4. Large Editorial Spreads */}
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-14 text-center sm:mb-20">
          <p className="text-[10px] uppercase tracking-[0.34em] text-[#d1b275]/75">
            04 · Pages d’amour
          </p>
          <h3 className="mt-1 font-italic text-3xl italic text-[#f5ebd8] sm:text-4xl">
            Planches éditoriales
          </h3>
        </div>

        <EditorialSpreads photos={editorialPhotos} onOpenLightbox={onOpenLightbox} />
      </div>
    </section>
  );
}

function SalonWall({
  photos,
  onOpenLightbox,
}: {
  photos: StoryPhoto[];
  onOpenLightbox: (id: string) => void;
}) {
  const byId = (id: string) => photos.find((p) => p.id === id);
  const p02 = byId('m02');
  const p10 = byId('m10');
  const p16 = byId('m16');
  const p18 = byId('m18');
  const p20 = byId('m20');

  const Framed = ({
    photo,
    aspect,
    className = '',
  }: {
    photo: StoryPhoto;
    aspect: string;
    className?: string;
  }) => (
    <motion.button
      type="button"
      onClick={() => onOpenLightbox(photo.id)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative block w-full border border-[#c9a868]/50 bg-[#25070f] p-3 text-left shadow-[0_26px_68px_rgba(0,0,0,0.78)] transition-transform duration-500 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-[#d1b275] sm:p-4 ${className}`}
    >
      <div className="border border-[#d1b275]/25 bg-[#120307] p-1.5">
        <PhotoFrame
          photo={photo}
          className={`${aspect} w-full`}
          imgClassName="group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-2.5 flex items-baseline justify-between gap-3 px-1">
        <span className="font-italic text-base italic text-[#f5ebd8]/85">
          {photo.caption}
        </span>
        <span className="shrink-0 text-[9px] tracking-[0.26em] text-[#d1b275]/70">
          {photo.filmLabel}
        </span>
      </div>
    </motion.button>
  );

  return (
    <div className="flex flex-col gap-8 md:gap-10">
      {/* Upper salon pair: wide landscape alongside a balanced portrait */}
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-7">
        {p02 && (
          <div className="md:col-span-7">
            <Framed photo={p02} aspect="aspect-[16/9]" />
          </div>
        )}
        {p16 && (
          <div className="md:col-span-5">
            <Framed photo={p16} aspect="aspect-[4/4.2]" />
          </div>
        )}
      </div>

      {/* Lower museum triptych: three tall frames with gentle vertical rhythm */}
      <div className="grid grid-cols-1 items-start gap-8 sm:grid-cols-2 md:grid-cols-3 md:gap-7">
        {p10 && <Framed photo={p10} aspect="aspect-[3/4]" />}
        {p18 && <Framed photo={p18} aspect="aspect-[3/4]" className="md:mt-7" />}
        {p20 && <Framed photo={p20} aspect="aspect-[3/4]" className="sm:col-span-2 sm:mx-auto sm:max-w-sm md:col-span-1 md:mx-0 md:max-w-none" />}
      </div>
    </div>
  );
}

function EditorialSpreads({
  photos,
  onOpenLightbox,
}: {
  photos: StoryPhoto[];
  onOpenLightbox: (id: string) => void;
}) {
  const byId = (id: string) => photos.find((p) => p.id === id);
  const p01 = byId('m01');
  const p04 = byId('m04');
  const p11 = byId('m11');
  const p14 = byId('m14');
  const p21 = byId('m21');
  const p22 = byId('m22');

  return (
    <div className="flex flex-col gap-20 sm:gap-28">
      {/* Spread A: Two iconic portraits side by side with italic note */}
      {(p01 || p04) && (
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
          {p01 && (
            <motion.button
              type="button"
              onClick={() => onOpenLightbox(p01.id)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              className="group md:col-span-6 text-left focus-visible:outline-2 focus-visible:outline-[#d1b275]"
            >
              <div className="border border-[#d1b275]/32 bg-[#140409] p-2 shadow-[0_32px_84px_rgba(0,0,0,0.82)]">
                <PhotoFrame
                  photo={p01}
                  className="aspect-[3/4] w-full"
                  imgClassName="group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-3.5 font-italic text-xl italic text-[#f5ebd8]/85">
                {p01.caption}
              </p>
            </motion.button>
          )}
          {p04 && (
            <motion.button
              type="button"
              onClick={() => onOpenLightbox(p04.id)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.0, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="group md:col-span-6 md:mt-20 text-left focus-visible:outline-2 focus-visible:outline-[#d1b275]"
            >
              <div className="border border-[#d1b275]/32 bg-[#140409] p-2 shadow-[0_32px_84px_rgba(0,0,0,0.82)]">
                <PhotoFrame
                  photo={p04}
                  className="aspect-[3/4] w-full"
                  imgClassName="group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-3.5 font-italic text-xl italic text-[#f5ebd8]/85">
                {p04.caption}
              </p>
            </motion.button>
          )}
        </div>
      )}

      {/* Spread B: Cinematic wide hero frame */}
      {p14 && (
        <motion.button
          type="button"
          onClick={() => onOpenLightbox(p14.id)}
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="group block w-full text-center focus-visible:outline-2 focus-visible:outline-[#d1b275]"
        >
          <div className="border border-[#d1b275]/35 bg-[#120307] p-2 shadow-[0_36px_96px_rgba(0,0,0,0.85)] sm:p-3">
            <PhotoFrame
              photo={p14}
              className="aspect-[16/9] w-full"
              imgClassName="group-hover:scale-[1.025]"
            />
          </div>
          <p className="mt-4 font-italic text-2xl italic text-[#e6cf9e]/90">
            {p14.caption}
          </p>
        </motion.button>
      )}

      {/* Spread C: Asymmetric trio (landscape + square + midnight ocean finale) */}
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
        <div className="flex flex-col gap-8 md:col-span-6">
          {p21 && (
            <motion.button
              type="button"
              onClick={() => onOpenLightbox(p21.id)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-[#d1b275]"
            >
              <div className="border border-[#d1b275]/32 bg-[#140409] p-2 shadow-[0_28px_72px_rgba(0,0,0,0.8)]">
                <PhotoFrame
                  photo={p21}
                  className="aspect-[4/3] w-full"
                  imgClassName="group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-3 font-italic text-lg italic text-[#f5ebd8]/80">
                {p21.caption}
              </p>
            </motion.button>
          )}
          {p11 && (
            <motion.button
              type="button"
              onClick={() => onOpenLightbox(p11.id)}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.95, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group mx-auto block w-full max-w-sm text-left focus-visible:outline-2 focus-visible:outline-[#d1b275] md:mx-0 md:ml-auto"
            >
              <div className="border border-[#d1b275]/32 bg-[#140409] p-2 shadow-[0_28px_72px_rgba(0,0,0,0.8)]">
                <PhotoFrame
                  photo={p11}
                  className="aspect-square w-full"
                  imgClassName="group-hover:scale-[1.28]"
                />
              </div>
              <p className="mt-3 font-italic text-lg italic text-[#f5ebd8]/80">
                {p11.caption}
              </p>
            </motion.button>
          )}
        </div>

        {p22 && (
          <motion.button
            type="button"
            onClick={() => onOpenLightbox(p22.id)}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.05, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="group md:col-span-6 text-left focus-visible:outline-2 focus-visible:outline-[#d1b275]"
          >
            <div className="border border-[#d1b275]/35 bg-[#0f0206] p-2.5 shadow-[0_34px_92px_rgba(0,0,0,0.88)]">
              <PhotoFrame
                photo={p22}
                className="aspect-[3/4] w-full"
                imgClassName="group-hover:scale-[1.03]"
              />
            </div>
            <p className="mt-4 text-center font-italic text-xl italic text-[#e6cf9e]/88">
              {p22.caption}
            </p>
          </motion.button>
        )}
      </div>
    </div>
  );
}
