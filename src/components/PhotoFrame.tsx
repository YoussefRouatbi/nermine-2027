import type { CSSProperties } from 'react';
import type { StoryPhoto } from '../data/storyData';

interface PhotoFrameProps {
  photo: StoryPhoto;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** 'cover' crops cleanly inside an aspect container; 'contain' shows full frame */
  fit?: 'cover' | 'contain';
  style?: CSSProperties;
}

/**
 * Renders a real memory photo while protecting faces (`objectPosition`)
 * and gently tucking WhatsApp rounded sticker borders out of sight when framed.
 */
export function PhotoFrame({
  photo,
  className = '',
  imgClassName = '',
  priority = false,
  fit = 'cover',
  style,
}: PhotoFrameProps) {
  const needsInnerCrop =
    fit === 'cover' && (photo.frameStyle === 'white-rounded' || photo.frameStyle === 'dark-rounded');

  // Crop cleanly past the 8.8% pre-baked WhatsApp rounded corner cutouts
  const innerTransform = needsInnerCrop ? 'scale(1.25)' : undefined;

  return (
    <div
      className={`relative overflow-hidden bg-[#16050a] ${className}`}
      style={style}
    >
      <img
        src={photo.src}
        alt={photo.caption}
        width={photo.width}
        height={photo.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        draggable={false}
        className={`h-full w-full transition-transform duration-700 ease-out ${
          fit === 'contain' ? 'object-contain' : 'object-cover'
        } ${imgClassName}`}
        style={{
          objectPosition: photo.objectPosition,
          transform: innerTransform,
        }}
      />
      {/* Subtle warm antique glaze so all photos feel cohesive under one film stock */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(255, 224, 178, 0.04) 0%, rgba(26, 4, 10, 0.22) 100%)',
        }}
      />
    </div>
  );
}
