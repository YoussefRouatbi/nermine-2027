import { useMemo } from 'react';

interface PetalConfig {
  id: number;
  left: string;
  size: number;
  delay: string;
  duration: string;
  driftX: string;
  rot: string;
  opacity: number;
}

export function AtmosphereOverlay() {
  const petals = useMemo<PetalConfig[]>(
    () =>
      Array.from({ length: 9 }, (_, i) => ({
        id: i,
        left: `${6 + ((i * 11.7) % 88)}%`,
        size: 14 + (i % 4) * 6,
        delay: `${(i * 3.4) % 18}s`,
        duration: `${18 + (i % 5) * 4.5}s`,
        driftX: `${i % 2 === 0 ? 48 : -42}px`,
        rot: `${i % 2 === 0 ? 190 : -165}deg`,
        opacity: 0.14 + (i % 3) * 0.05,
      })),
    []
  );

  return (
    <>
      {/* Organic animated film grain */}
      <div className="film-grain" aria-hidden="true" />

      {/* Subtle warm edge vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, transparent 52%, rgba(8, 1, 4, 0.56) 100%)',
        }}
      />

      {/* Faded burgundy rose petals drifting softly */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      >
        {petals.map((petal) => (
          <svg
            key={petal.id}
            viewBox="0 0 32 40"
            className="motion-ambient absolute -top-10 will-change-transform"
            style={{
              left: petal.left,
              width: petal.size,
              height: petal.size * 1.25,
              opacity: 0,
              ['--petal-opacity' as string]: String(petal.opacity),
              ['--petal-drift-x' as string]: petal.driftX,
              ['--petal-rot' as string]: petal.rot,
              animation: `petalDrift ${petal.duration} ${petal.delay} linear infinite`,
            }}
          >
            <path
              d="M16 2 C24 6, 30 15, 27 27 C24 35, 18 38, 16 38 C14 38, 6 34, 4 24 C2 14, 9 5, 16 2 Z"
              fill={petal.id % 2 === 0 ? '#6e1628' : '#4f0f1d'}
            />
            <path
              d="M16 6 C21 10, 23 18, 20 27"
              stroke="rgba(230, 198, 150, 0.2)"
              strokeWidth="0.8"
              fill="none"
            />
          </svg>
        ))}
      </div>
    </>
  );
}
