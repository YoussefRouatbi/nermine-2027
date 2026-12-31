import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  PROJECTOR_SLIDES,
  STORY_META,
  getPhotoById,
  type StoryPhoto,
} from '../data/storyData';

interface Scene2CinemaProjectionProps {
  onOpenLightbox: (photoId: string) => void;
  onVideoPlayStateChange: (playingWithSound: boolean) => void;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function Scene2CinemaProjection({
  onOpenLightbox,
  onVideoPlayStateChange,
}: Scene2CinemaProjectionProps) {
  const slides = useMemo<StoryPhoto[]>(
    () =>
      PROJECTOR_SLIDES.map((id) => getPhotoById(id)).filter(
        (p): p is StoryPhoto => Boolean(p)
      ),
    []
  );

  const [slideIndex, setSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [filmBurnKey, setFilmBurnKey] = useState(0);

  // Dust motes floating through the projector cone
  const dust = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${18 + ((i * 19.3) % 64)}%`,
        top: `${8 + ((i * 13.7) % 68)}%`,
        size: 1.5 + (i % 3) * 1.1,
        duration: `${7 + (i % 5) * 2.2}s`,
        delay: `${(i * 0.9) % 6}s`,
        dx: `${i % 2 === 0 ? 28 : -24}px`,
        dy: `${-26 - (i % 4) * 12}px`,
        opacity: 0.25 + (i % 4) * 0.12,
      })),
    []
  );

  // Custom video player state
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const videoContainerRef = useRef<HTMLDivElement | null>(null);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoMuted, setVideoMuted] = useState(false);
  const [videoTime, setVideoTime] = useState(0);
  const [videoDuration, setVideoDuration] = useState(0);
  const [videoEnded, setVideoEnded] = useState(false);

  const currentSlide = slides[slideIndex] ?? slides[0];

  const goToSlide = (nextIdx: number) => {
    const normalized = (nextIdx + slides.length) % slides.length;
    setSlideIndex(normalized);
    if (normalized % 3 === 1) {
      setFilmBurnKey((k) => k + 1);
    }
  };

  useEffect(() => {
    if (!isPlaying || slides.length <= 1) return;
    const id = window.setInterval(() => {
      setSlideIndex((prev) => {
        const next = (prev + 1) % slides.length;
        if (next % 3 === 1) setFilmBurnKey((k) => k + 1);
        return next;
      });
    }, 5200);
    return () => window.clearInterval(id);
  }, [isPlaying, slides.length]);

  useEffect(() => {
    onVideoPlayStateChange(videoPlaying && !videoMuted);
  }, [videoPlaying, videoMuted, onVideoPlayStateChange]);

  const toggleVideoPlay = async () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused || v.ended) {
      if (v.ended) {
        v.currentTime = 0;
        setVideoEnded(false);
      }
      try {
        await v.play();
        setVideoPlaying(true);
      } catch {
        setVideoPlaying(false);
      }
    } else {
      v.pause();
      setVideoPlaying(false);
    }
  };

  const toggleVideoMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setVideoMuted(v.muted);
  };

  const replayVideo = async () => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    setVideoEnded(false);
    try {
      await v.play();
      setVideoPlaying(true);
    } catch {
      setVideoPlaying(false);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = videoRef.current;
    if (!v) return;
    const nextTime = Number(e.target.value);
    v.currentTime = nextTime;
    setVideoTime(nextTime);
    if (videoEnded && nextTime < videoDuration) {
      setVideoEnded(false);
    }
  };

  const handleFullscreen = () => {
    const el = videoContainerRef.current;
    const v = videoRef.current;
    if (el?.requestFullscreen) {
      void el.requestFullscreen();
    } else if (v && 'webkitEnterFullscreen' in v) {
      (v as HTMLVideoElement & { webkitEnterFullscreen: () => void }).webkitEnterFullscreen();
    }
  };

  const progressPct = videoDuration > 0 ? (videoTime / videoDuration) * 100 : 0;

  return (
    <section
      id="cinema"
      aria-label="Nos souvenirs projetés en lumière"
      className="relative w-full overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #0b0104 0%, #160409 32%, #1a050b 65%, #110307 100%)',
      }}
    >
      {/* Part A: Full-screen Vintage Cinema Projection */}
      <div className="relative flex min-h-dvh w-full flex-col items-center justify-center px-4 pb-16 pt-24 sm:px-8 sm:pb-20 sm:pt-28">
        {/* Projector cone of warm light pouring from above */}
        <div
          aria-hidden="true"
          className="animate-beam-pulse pointer-events-none absolute left-1/2 top-0 h-[86%] w-[125%] -translate-x-1/2 sm:w-[92%]"
          style={{
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(246, 224, 180, 0.16) 0%, rgba(209, 178, 117, 0.08) 38%, transparent 74%)',
            clipPath: 'polygon(42% 0%, 58% 0%, 96% 100%, 4% 100%)',
          }}
        />

        {/* Floating dust motes illuminated in the projector beam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {dust.map((m) => (
            <span
              key={m.id}
              className="motion-ambient absolute rounded-full bg-[#f5e4be]"
              style={{
                left: m.left,
                top: m.top,
                width: m.size,
                height: m.size,
                opacity: 0,
                ['--dust-opacity' as string]: String(m.opacity),
                ['--dust-x' as string]: m.dx,
                ['--dust-y' as string]: m.dy,
                animation: `dustFloat ${m.duration} ${m.delay} ease-in-out infinite`,
                boxShadow: '0 0 6px rgba(246, 220, 168, 0.7)',
              }}
            />
          ))}
        </div>

        {/* Scene title */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mb-7 text-center sm:mb-9"
        >
          <p className="mb-2 text-[10px] uppercase tracking-[0.4em] text-[#d1b275]/80">
            Acte I · {STORY_META.cinemaTitle}
          </p>
          <h2 className="font-italic text-3xl font-light italic tracking-[0.02em] text-[#f5ebd8] sm:text-5xl">
            {STORY_META.cinemaSubtitle}
          </h2>
          <div className="gold-rule mx-auto mt-4 w-24" />
        </motion.div>

        {/* Textured cinema projection wall */}
        <div className="relative z-10 w-full max-w-4xl">
          {/* Warm wall backlight behind projected frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-[40%] blur-3xl sm:-inset-10"
            style={{
              background:
                'radial-gradient(ellipse at 50% 50%, rgba(212, 172, 108, 0.16) 0%, rgba(110, 24, 42, 0.22) 48%, transparent 78%)',
            }}
          />

          <div className="animate-cinema-flicker relative aspect-[4/3] w-full overflow-hidden rounded-[3px] border border-[#d1b275]/30 bg-[#0d0205] shadow-[0_32px_90px_rgba(0,0,0,0.85)] sm:aspect-[16/10]">
            {/* Faint vintage plaster projection screen texture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 48%, #260c13 0%, #140409 62%, #0a0104 100%)',
              }}
            />

            {/* Projected slide preserving exact original photo proportions */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0, scale: 1.015 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 flex items-center justify-center p-3 sm:p-6"
              >
                <button
                  type="button"
                  onClick={() => onOpenLightbox(currentSlide.id)}
                  aria-label={`Voir la photo : ${currentSlide.caption}`}
                  className="group relative flex h-full w-full items-center justify-center focus-visible:outline-2 focus-visible:outline-[#d1b275]"
                >
                  <motion.img
                    src={currentSlide.src}
                    alt={currentSlide.caption}
                    initial={{ scale: 1.0 }}
                    animate={isPlaying ? { scale: 1.055 } : { scale: 1.0 }}
                    transition={{ duration: 5.4, ease: 'linear' }}
                    className={`max-h-full max-w-full object-contain shadow-[0_20px_60px_rgba(0,0,0,0.75)] ${
                      currentSlide.frameStyle === 'dark-rounded'
                        ? 'rounded-2xl'
                        : currentSlide.frameStyle === 'white-rounded'
                          ? 'rounded-xl'
                          : 'rounded-[2px]'
                    }`}
                    style={{
                      objectPosition: currentSlide.objectPosition,
                      filter: 'contrast(1.03) saturate(0.96) sepia(0.08)',
                    }}
                  />
                </button>
              </motion.div>
            </AnimatePresence>

            {/* Occasional warm amber/crimson film-burn light leak transition */}
            <AnimatePresence>
              {filmBurnKey > 0 && (
                <motion.div
                  key={filmBurnKey}
                  aria-hidden="true"
                  initial={{ opacity: 0, x: '-25%' }}
                  animate={{ opacity: [0, 0.42, 0.18, 0], x: '25%' }}
                  transition={{ duration: 1.15, ease: 'easeInOut' }}
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(108deg, transparent 15%, rgba(226, 128, 62, 0.42) 42%, rgba(246, 198, 126, 0.32) 52%, rgba(132, 24, 46, 0.35) 66%, transparent 86%)',
                    mixBlendMode: 'screen',
                  }}
                />
              )}
            </AnimatePresence>

            {/* Subtle film-gate inner border and edge shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 shadow-[inset_0_0_80px_rgba(5,0,2,0.72)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 rounded-[2px] border border-[#d1b275]/15"
            />
          </div>

          {/* Caption + elegant projector controls */}
          <div className="mt-5 flex flex-col items-center gap-4">
            <div className="flex min-h-[28px] items-center justify-center px-2 text-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentSlide.id}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.45 }}
                  className="font-italic text-lg italic tracking-wide text-[#f5ebd8]/90 sm:text-xl"
                >
                  {currentSlide.caption}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => goToSlide(slideIndex - 1)}
                aria-label="Souvenir précédent"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d1b275]/30 bg-[#18050b]/80 text-[#f5ebd8] transition-colors hover:border-[#d1b275] hover:bg-[#3a0d18] focus-visible:outline-2 focus-visible:outline-[#d1b275]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Mettre le diaporama en pause' : 'Lancer le diaporama'}
                className="flex h-11 min-w-[116px] items-center justify-center gap-2 rounded-full border border-[#d1b275]/45 bg-[#2a0811]/85 px-5 text-[11px] uppercase tracking-[0.24em] text-[#f5ebd8] transition-colors hover:border-[#e6cf9e] hover:bg-[#49101f] focus-visible:outline-2 focus-visible:outline-[#d1b275]"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5 text-[#d1b275]" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 text-[#d1b275]" />
                    <span>Lecture</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => goToSlide(slideIndex + 1)}
                aria-label="Souvenir suivant"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d1b275]/30 bg-[#18050b]/80 text-[#f5ebd8] transition-colors hover:border-[#d1b275] hover:bg-[#3a0d18] focus-visible:outline-2 focus-visible:outline-[#d1b275]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  goToSlide(0);
                  setIsPlaying(true);
                }}
                aria-label="Rejouer le diaporama depuis le début"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d1b275]/25 bg-[#18050b]/70 text-[#e6cf9e]/85 transition-colors hover:border-[#d1b275] hover:bg-[#3a0d18] focus-visible:outline-2 focus-visible:outline-[#d1b275]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => onOpenLightbox(currentSlide.id)}
                aria-label="Voir cette photo en plein écran"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d1b275]/25 bg-[#18050b]/70 text-[#e6cf9e]/85 transition-colors hover:border-[#d1b275] hover:bg-[#3a0d18] focus-visible:outline-2 focus-visible:outline-[#d1b275]"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Frame counter & delicate clickable reel dots */}
            <div className="flex flex-col items-center gap-2.5 pt-1">
              <div className="flex max-w-[320px] flex-wrap items-center justify-center gap-1.5 sm:max-w-lg">
                {slides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    aria-label={`Aller à la diapositive ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-400 ${
                      idx === slideIndex
                        ? 'w-6 bg-[#d1b275]'
                        : 'w-1.5 bg-[#d1b275]/28 hover:bg-[#d1b275]/60'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#d1b275]/65">
                Bobine {String(slideIndex + 1).padStart(2, '0')} /{' '}
                {String(slides.length).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Part B: Uploaded Video Centerpiece — Il nostro film */}
      <div
        id="film"
        className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-4 pb-24 pt-10 sm:px-8 sm:pb-32"
      >
        <div className="gold-rule mb-16 w-full max-w-xs" />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 text-center"
        >
          <p className="mb-2 text-[10px] uppercase tracking-[0.4em] text-[#d1b275]/80">
            Acte II · Projection privée
          </p>
          <h3 className="font-italic text-3xl font-light italic text-[#f5ebd8] sm:text-5xl">
            {STORY_META.videoTitle}
          </h3>
          <p className="mx-auto mt-3 max-w-md text-base text-[#e6d5bc]/78 sm:text-lg">
            {STORY_META.videoCaption}
          </p>
        </motion.div>

        <motion.div
          ref={videoContainerRef}
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full overflow-hidden rounded-[4px] border border-[#d1b275]/40 bg-[#0a0104] p-2 shadow-[0_32px_90px_rgba(0,0,0,0.82)] sm:p-3"
        >
          <div className="relative flex aspect-[9/12] max-h-[72vh] w-full items-center justify-center overflow-hidden rounded-[2px] bg-[#070103] sm:aspect-video">
            <video
              ref={videoRef}
              src={STORY_META.videoSrc}
              poster={STORY_META.videoPoster}
              playsInline
              preload="metadata"
              onClick={() => void toggleVideoPlay()}
              onLoadedMetadata={(e) => {
                setVideoDuration(e.currentTarget.duration || 0);
              }}
              onTimeUpdate={(e) => {
                setVideoTime(e.currentTarget.currentTime || 0);
              }}
              onPlay={() => setVideoPlaying(true)}
              onPause={() => setVideoPlaying(false)}
              onEnded={() => {
                setVideoPlaying(false);
                setVideoEnded(true);
              }}
              className="h-full w-full cursor-pointer object-contain"
            />

            {/* Elegant center play / replay button when paused */}
            <AnimatePresence>
              {!videoPlaying && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  onClick={() => void (videoEnded ? replayVideo() : toggleVideoPlay())}
                  aria-label={videoEnded ? 'Revoir notre film' : 'Lancer notre film'}
                  className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#0c0205]/42 backdrop-blur-[1px] transition-colors hover:bg-[#0c0205]/32 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#d1b275]"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#e6cf9e]/75 bg-[#2a0811]/85 text-[#f5ebd8] shadow-[0_14px_40px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:scale-105 sm:h-20 sm:w-20">
                    {videoEnded ? (
                      <RotateCcw className="h-6 w-6 text-[#e6cf9e]" />
                    ) : (
                      <Play className="ml-1 h-6 w-6 fill-[#e6cf9e] text-[#e6cf9e]" />
                    )}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.3em] text-[#f5ebd8]/90">
                    {videoEnded ? 'Revoir' : 'Lancer le film'}
                  </span>
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          {/* Custom refined cinema control bar */}
          <div className="mt-2.5 flex flex-col gap-2.5 px-1 pb-1 sm:flex-row sm:items-center sm:gap-4 sm:px-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => void toggleVideoPlay()}
                aria-label={videoPlaying ? 'Mettre la vidéo en pause' : 'Lire la vidéo'}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d1b275]/35 bg-[#1e060c] text-[#f5ebd8] transition-colors hover:border-[#d1b275] hover:bg-[#3f0e1a]"
              >
                {videoPlaying ? (
                  <Pause className="h-3.5 w-3.5 text-[#d1b275]" />
                ) : (
                  <Play className="ml-0.5 h-3.5 w-3.5 text-[#d1b275]" />
                )}
              </button>
              <button
                type="button"
                onClick={() => void replayVideo()}
                aria-label="Revoir la vidéo depuis le début"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d1b275]/25 bg-[#1e060c]/80 text-[#e6cf9e]/85 transition-colors hover:border-[#d1b275] hover:bg-[#3f0e1a]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Scrubbable timeline */}
            <div className="flex flex-1 items-center gap-3">
              <span className="w-10 text-right font-mono text-[11px] tabular-nums text-[#d1b275]/80">
                {formatTime(videoTime)}
              </span>
              <div className="relative flex flex-1 items-center">
                <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#d1b275]/20">
                  <div
                    className="h-full bg-gradient-to-r from-[#852236] to-[#e6cf9e]"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <input
                  type="range"
                  min={0}
                  max={videoDuration || 100}
                  step={0.1}
                  value={videoTime}
                  onChange={handleSeek}
                  aria-label="Avancer ou reculer dans la vidéo"
                  className="absolute inset-0 h-8 w-full cursor-pointer opacity-0"
                />
              </div>
              <span className="w-10 font-mono text-[11px] tabular-nums text-[#d1b275]/65">
                {formatTime(videoDuration)}
              </span>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={toggleVideoMute}
                aria-label={videoMuted ? 'Réactiver le son de la vidéo' : 'Couper le son de la vidéo'}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d1b275]/25 bg-[#1e060c]/80 text-[#e6cf9e]/90 transition-colors hover:border-[#d1b275] hover:bg-[#3f0e1a]"
              >
                {videoMuted ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                onClick={handleFullscreen}
                aria-label="Plein écran"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d1b275]/25 bg-[#1e060c]/80 text-[#e6cf9e]/90 transition-colors hover:border-[#d1b275] hover:bg-[#3f0e1a]"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
