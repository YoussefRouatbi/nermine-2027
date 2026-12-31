import { Volume2, VolumeX } from 'lucide-react';
import { STORY_META } from '../data/storyData';

interface StoryChromeProps {
  visible: boolean;
  audioActive: boolean;
  onToggleAudio: () => void;
  activeScene: string;
  onJump: (sectionId: string) => void;
}

const CHAPTERS = [
  { id: 'cinema', numeral: 'I', label: 'Projection' },
  { id: 'film', numeral: 'II', label: 'Notre film' },
  { id: 'letter', numeral: 'III', label: 'La lettre' },
  { id: 'gallery', numeral: 'IV', label: 'Galerie' },
  { id: 'finale', numeral: 'V', label: '2027' },
];

export function StoryChrome({
  visible,
  audioActive,
  onToggleAudio,
  activeScene,
  onJump,
}: StoryChromeProps) {
  return (
    <>
      {/* Subtle always-accessible top bar once the story begins */}
      <header
        className={`fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4 py-3 transition-all duration-700 sm:px-8 sm:py-4 ${
          visible
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-3 opacity-0'
        }`}
      >
        <a
          href="#cinema"
          onClick={(e) => {
            e.preventDefault();
            onJump('cinema');
          }}
          className="rounded-full border border-[#d1b275]/20 bg-[#140409]/70 px-3.5 py-1.5 font-italic text-sm italic tracking-[0.2em] text-[#e6cf9e] backdrop-blur-md transition-colors hover:border-[#d1b275]/55"
        >
          {STORY_META.initials}
        </a>

        <button
          type="button"
          onClick={onToggleAudio}
          aria-pressed={audioActive}
          aria-label={audioActive ? 'Couper le piano' : 'Activer le piano'}
          className="flex min-h-[42px] items-center gap-2 rounded-full border border-[#d1b275]/30 bg-[#140409]/75 px-3.5 py-2 text-[11px] uppercase tracking-[0.2em] text-[#f5ebd8] shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all hover:border-[#d1b275] hover:bg-[#2a0912] focus-visible:outline-2 focus-visible:outline-[#d1b275]"
        >
          {audioActive ? (
            <>
              <Volume2 className="h-3.5 w-3.5 text-[#d1b275]" />
              <span className="hidden sm:inline">Piano</span>
              <span className="flex h-2.5 items-end gap-[2px]" aria-hidden="true">
                <span className="h-1.5 w-[2px] animate-pulse bg-[#d1b275]" />
                <span className="h-2.5 w-[2px] animate-pulse bg-[#d1b275] [animation-delay:150ms]" />
                <span className="h-1 w-[2px] animate-pulse bg-[#d1b275] [animation-delay:300ms]" />
              </span>
            </>
          ) : (
            <>
              <VolumeX className="h-3.5 w-3.5 text-[#d1b275]/75" />
              <span className="hidden sm:inline">Muet</span>
            </>
          )}
        </button>
      </header>

      {/* Delicate right-side chapter rail on desktop — minimal ticks, labels on hover */}
      <nav
        aria-label="Chapitres de l’histoire"
        className={`fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-4 transition-opacity duration-700 lg:flex ${
          visible ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        {CHAPTERS.map((ch) => {
          const isActive = activeScene === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => onJump(ch.id)}
              aria-label={`Aller à ${ch.label}`}
              className="group flex items-center gap-2 rounded-full py-0.5 pl-2 focus-visible:outline-2 focus-visible:outline-[#d1b275]"
            >
              <span
                className={`rounded-full bg-[#120307]/85 px-2 py-0.5 text-[10px] uppercase tracking-[0.24em] text-[#e6cf9e] opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 ${
                  isActive ? 'translate-x-0' : 'translate-x-1'
                }`}
              >
                {ch.label}
              </span>
              <span
                className={`block transition-all duration-500 ${
                  isActive
                    ? 'h-[1.5px] w-6 bg-[#e6cf9e] shadow-[0_0_8px_rgba(230,207,158,0.6)]'
                    : 'h-px w-2.5 bg-[#d1b275]/38 group-hover:w-4 group-hover:bg-[#d1b275]/80'
                }`}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
}
