import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { STORY_PHOTOS } from './data/storyData';
import { ambientPiano } from './utils/ambientPiano';
import { AtmosphereOverlay } from './components/AtmosphereOverlay';
import { Lightbox } from './components/Lightbox';
import { Scene1SealedLetter } from './components/Scene1SealedLetter';
import { Scene2CinemaProjection } from './components/Scene2CinemaProjection';
import { Scene3LoveLetter } from './components/Scene3LoveLetter';
import { Scene4Gallery } from './components/Scene4Gallery';
import { Scene5Finale } from './components/Scene5Finale';
import { StoryChrome } from './components/StoryChrome';

const SECTION_IDS = ['cinema', 'film', 'letter', 'gallery', 'finale'];

export function App() {
  const [letterOpened, setLetterOpened] = useState(false);
  const [envelopeKey, setEnvelopeKey] = useState(0);
  const [audioActive, setAudioActive] = useState(false);
  const [audioChosen, setAudioChosen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeScene, setActiveScene] = useState<string>('cinema');

  // Track the single chapter closest to the middle of the viewport
  useEffect(() => {
    if (!letterOpened) return;

    const updateActive = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.42;
      let current = SECTION_IDS[0];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (scrollMarker >= top) {
          current = id;
        }
      }
      // Always snap to finale when scrolled very near the bottom
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        current = 'finale';
      }
      setActiveScene(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [letterOpened]);

  // Clean up audio on unmount
  useEffect(() => {
    return () => ambientPiano.stop();
  }, []);

  const handleToggleAudio = useCallback(() => {
    setAudioChosen(true);
    const active = ambientPiano.toggle();
    setAudioActive(active);
  }, []);

  const handleStartAudioOnOpen = useCallback(() => {
    // Only auto-start on the open-letter gesture if the user hasn't explicitly muted it
    if (!audioChosen) {
      void ambientPiano.start();
      setAudioActive(true);
      setAudioChosen(true);
    }
  }, [audioChosen]);

  const handleOpenComplete = useCallback(() => {
    setLetterOpened(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleReplayStory = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => {
      setLetterOpened(false);
      setEnvelopeKey((k) => k + 1);
      setActiveScene('cinema');
    }, 350);
  }, []);

  const handleJump = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleOpenLightbox = useCallback((photoId: string) => {
    const idx = STORY_PHOTOS.findIndex((p) => p.id === photoId);
    if (idx >= 0) setLightboxIndex(idx);
  }, []);

  const handleVideoPlayStateChange = useCallback((playingWithSound: boolean) => {
    ambientPiano.setDucked(playingWithSound);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-dvh w-full bg-[#0c0205] text-[#f5ebd8]">
        {/* Persistent film grain, vignette & drifting rose petals */}
        <AtmosphereOverlay />

        {/* Subtle audio pill & chapter rail after the envelope opens */}
        <StoryChrome
          visible={letterOpened}
          audioActive={audioActive}
          onToggleAudio={handleToggleAudio}
          activeScene={activeScene}
          onJump={handleJump}
        />

        <main className="relative z-10 w-full">
          <AnimatePresence mode="wait">
            {!letterOpened ? (
              <Scene1SealedLetter
                key={`envelope-${envelopeKey}`}
                onOpenComplete={handleOpenComplete}
                audioActive={audioActive}
                onToggleAudio={handleToggleAudio}
                onStartAudioOnOpen={handleStartAudioOnOpen}
              />
            ) : (
              <motion.div
                key="story-flow"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                className="w-full"
              >
                <Scene2CinemaProjection
                  onOpenLightbox={handleOpenLightbox}
                  onVideoPlayStateChange={handleVideoPlayStateChange}
                />
                <Scene3LoveLetter onOpenLightbox={handleOpenLightbox} />
                <Scene4Gallery onOpenLightbox={handleOpenLightbox} />
                <Scene5Finale onReplay={handleReplayStory} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Full-screen exhibition lightbox for every photo */}
        <Lightbox
          photos={STORY_PHOTOS}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={setLightboxIndex}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
