export type PhotoOrientation = 'portrait' | 'landscape' | 'square';
export type PhotoFrameStyle = 'clean' | 'dark-rounded' | 'white-rounded';
export type GallerySection = 'filmstrip' | 'polaroids' | 'wall' | 'editorial';

export interface StoryPhoto {
  id: string;
  src: string;
  width: number;
  height: number;
  orientation: PhotoOrientation;
  /** CSS object-position value to keep faces framed properly */
  objectPosition: string;
  /** Helps blend WhatsApp rounded sticker frames seamlessly */
  frameStyle: PhotoFrameStyle;
  /** Optional short poetic caption shown softly in lightbox & prints */
  caption: string;
  /** Subtle Italian or Arabizi tag */
  filmLabel: string;
  /** Which Scene 4 gallery collection displays this print */
  galleryGroup: GallerySection;
  /** Whether this photo is crisp enough for large full-bleed / projector hero slots */
  featured?: boolean;
  /** Subtle rotation angle for overlapping Polaroid prints */
  tilt?: number;
}

export interface LetterSection {
  id: string;
  chapterLabel: string;
  text: string;
  /** Optional accent styling for opening salutation */
  isGreeting?: boolean;
  /** Optional accent styling for closing line */
  isClosing?: boolean;
  /** Photo IDs interleaved immediately after this paragraph */
  afterPhotos: string[];
  /** Visual layout for the interleaved photo pause */
  interludeLayout: 'full-bleed' | 'overlap-pair' | 'quiet-portrait' | 'diptych' | 'single-wide' | 'none';
  /** Quiet cinematic whisper shown below the interlude */
  pauseQuote?: string;
}

/**
 * Editable story configuration for Y & N.
 * Replace any photo path in /public/media/, captions, video path, or letter text here.
 */
export const STORY_META = {
  initials: 'Y & N',
  sender: 'Youssef',
  recipient: 'Nermine',
  envelopeTitle: 'Une lettre pour toi',
  envelopeDate: '31 décembre 2026',
  openButtonLabel: 'Ouvrir ma lettre',
  cinemaTitle: 'Notre projection',
  cinemaSubtitle: 'Nos souvenirs, projetés en lumière',
  videoTitle: 'Notre film',
  videoCaption: 'Un petit montage des instants qui ont rendu 2026 à nous.',
  videoSrc: '/media/our-story.mp4',
  videoPoster: '/media/memory-14.jpg',
  letterHeading: 'Ma lettre',
  letterSubheading: 'Pour Nermine, au passage de l’année',
  galleryHeading: 'Une galerie de nous',
  gallerySubheading: 'Vingt-quatre instants gardés près du cœur',
  finaleLine1: '2026 — L’année que je finis avec toi.',
  finaleLine2: '2027 — L’année que je commence avec toi.',
  finaleClosing: 'Kol 3am w enti 7ob 7yeti. ❤️',
  finaleSignature: 'Pour toujours, Youssef',
  replayLabel: 'Revoir notre histoire',
};

export const STORY_PHOTOS: StoryPhoto[] = [
  {
    id: 'm01',
    src: '/media/memory-01.jpg',
    width: 1200,
    height: 1600,
    orientation: 'portrait',
    objectPosition: '50% 28%',
    frameStyle: 'clean',
    caption: 'Lumière chaude, un café calme, et toi.',
    filmLabel: '01A',
    galleryGroup: 'editorial',
    featured: true,
  },
  {
    id: 'm02',
    src: '/media/memory-02.jpg',
    width: 1600,
    height: 900,
    orientation: 'landscape',
    objectPosition: '50% 18%',
    frameStyle: 'clean',
    caption: 'Un doux sourire au cœur des après-midi simples.',
    filmLabel: '02A',
    galleryGroup: 'wall',
    featured: true,
  },
  {
    id: 'm03',
    src: '/media/memory-03.jpg',
    width: 512,
    height: 512,
    orientation: 'square',
    objectPosition: '50% 32%',
    frameStyle: 'white-rounded',
    caption: 'Nos arrêts devant les miroirs et nos flâneries.',
    filmLabel: '03A',
    galleryGroup: 'polaroids',
    tilt: -3.5,
  },
  {
    id: 'm04',
    src: '/media/memory-04.jpg',
    width: 1200,
    height: 1600,
    orientation: 'portrait',
    objectPosition: '50% 38%',
    frameStyle: 'clean',
    caption: 'Encadrés de noir et d’or, juste à côté de toi.',
    filmLabel: '04A',
    galleryGroup: 'editorial',
    featured: true,
  },
  {
    id: 'm05',
    src: '/media/memory-05.jpg',
    width: 1200,
    height: 1600,
    orientation: 'portrait',
    objectPosition: '50% 55%',
    frameStyle: 'clean',
    caption: 'Notre côté fou qu’on ne cache jamais.',
    filmLabel: '05A',
    galleryGroup: 'polaroids',
    tilt: 2.8,
  },
  {
    id: 'm06',
    src: '/media/memory-06.jpg',
    width: 1200,
    height: 1600,
    orientation: 'portrait',
    objectPosition: '50% 35%',
    frameStyle: 'clean',
    caption: 'Mon rire préféré, juste en face de moi.',
    filmLabel: '06A',
    galleryGroup: 'filmstrip',
    featured: true,
  },
  {
    id: 'm07',
    src: '/media/memory-07.jpg',
    width: 512,
    height: 512,
    orientation: 'square',
    objectPosition: '50% 42%',
    frameStyle: 'dark-rounded',
    caption: 'Assez proches pour flouter le reste du monde.',
    filmLabel: '07A',
    galleryGroup: 'polaroids',
    tilt: -2.2,
  },
  {
    id: 'm08',
    src: '/media/memory-08.jpg',
    width: 512,
    height: 512,
    orientation: 'square',
    objectPosition: '50% 45%',
    frameStyle: 'dark-rounded',
    caption: 'Aucun filtre nécessaire quand c’est nous.',
    filmLabel: '08A',
    galleryGroup: 'filmstrip',
  },
  {
    id: 'm09',
    src: '/media/memory-09.jpg',
    width: 512,
    height: 512,
    orientation: 'square',
    objectPosition: '50% 38%',
    frameStyle: 'dark-rounded',
    caption: 'Tout près de ton épaule.',
    filmLabel: '09A',
    galleryGroup: 'polaroids',
    tilt: 4.1,
  },
  {
    id: 'm10',
    src: '/media/memory-10.jpg',
    width: 960,
    height: 1280,
    orientation: 'portrait',
    objectPosition: '50% 45%',
    frameStyle: 'clean',
    caption: 'Lumières de miroir et un baiser discret.',
    filmLabel: '10A',
    galleryGroup: 'wall',
    featured: true,
  },
  {
    id: 'm11',
    src: '/media/memory-11.jpg',
    width: 1170,
    height: 1170,
    orientation: 'square',
    objectPosition: '50% 36%',
    frameStyle: 'dark-rounded',
    caption: 'Toujours mon reflet préféré.',
    filmLabel: '11A',
    galleryGroup: 'editorial',
    featured: true,
  },
  {
    id: 'm12',
    src: '/media/memory-12.jpg',
    width: 1170,
    height: 1170,
    orientation: 'square',
    objectPosition: '50% 38%',
    frameStyle: 'dark-rounded',
    caption: 'Entre deux regards dans le miroir.',
    filmLabel: '12A',
    galleryGroup: 'filmstrip',
    featured: true,
  },
  {
    id: 'm13',
    src: '/media/memory-13.jpg',
    width: 1200,
    height: 1600,
    orientation: 'portrait',
    objectPosition: '50% 52%',
    frameStyle: 'clean',
    caption: 'Juste nous, serrés dans le même cadre.',
    filmLabel: '13A',
    galleryGroup: 'filmstrip',
  },
  {
    id: 'm14',
    src: '/media/memory-14.jpg',
    width: 1600,
    height: 900,
    orientation: 'landscape',
    objectPosition: '50% 24%',
    frameStyle: 'clean',
    caption: 'L’air de la nuit, suspendu un instant.',
    filmLabel: '14A',
    galleryGroup: 'editorial',
    featured: true,
  },
  {
    id: 'm15',
    src: '/media/memory-15.jpg',
    width: 900,
    height: 1600,
    orientation: 'portrait',
    objectPosition: '50% 35%',
    frameStyle: 'clean',
    caption: 'Marcher doucement sous le ciel du soir.',
    filmLabel: '15A',
    galleryGroup: 'filmstrip',
    featured: true,
  },
  {
    id: 'm16',
    src: '/media/memory-16.jpg',
    width: 900,
    height: 1600,
    orientation: 'portrait',
    objectPosition: '50% 28%',
    frameStyle: 'clean',
    caption: 'Côte à côte, là où est ma place.',
    filmLabel: '16A',
    galleryGroup: 'wall',
    featured: true,
  },
  {
    id: 'm17',
    src: '/media/memory-17.jpg',
    width: 843,
    height: 843,
    orientation: 'square',
    objectPosition: '50% 38%',
    frameStyle: 'white-rounded',
    caption: 'Feuillage vert et rires faciles.',
    filmLabel: '17A',
    galleryGroup: 'polaroids',
    tilt: -4.2,
  },
  {
    id: 'm18',
    src: '/media/memory-18.jpg',
    width: 1200,
    height: 1600,
    orientation: 'portrait',
    objectPosition: '50% 42%',
    frameStyle: 'clean',
    caption: 'Notre propre jardin secret.',
    filmLabel: '18A',
    galleryGroup: 'wall',
    featured: true,
  },
  {
    id: 'm19',
    src: '/media/memory-19.jpg',
    width: 1200,
    height: 1600,
    orientation: 'portrait',
    objectPosition: '50% 28%',
    frameStyle: 'clean',
    caption: 'La lumière que tu apportes à chaque pièce.',
    filmLabel: '19A',
    galleryGroup: 'filmstrip',
    featured: true,
  },
  {
    id: 'm20',
    src: '/media/memory-20.jpg',
    width: 739,
    height: 1318,
    orientation: 'portrait',
    objectPosition: '50% 72%',
    frameStyle: 'clean',
    caption: 'Une fois la nuit tombée, rien que nous deux.',
    filmLabel: '20A',
    galleryGroup: 'wall',
  },
  {
    id: 'm21',
    src: '/media/memory-21.jpg',
    width: 1600,
    height: 1200,
    orientation: 'landscape',
    objectPosition: '50% 42%',
    frameStyle: 'clean',
    caption: 'Chaque rue semble plus douce avec toi.',
    filmLabel: '21A',
    galleryGroup: 'editorial',
    featured: true,
  },
  {
    id: 'm22',
    src: '/media/memory-22.jpg',
    width: 1200,
    height: 1600,
    orientation: 'portrait',
    objectPosition: '50% 28%',
    frameStyle: 'clean',
    caption: 'Les vagues la nuit, comme au cinéma.',
    filmLabel: '22A',
    galleryGroup: 'editorial',
    featured: true,
  },
  {
    id: 'm23',
    src: '/media/memory-23.jpg',
    width: 1200,
    height: 1600,
    orientation: 'portrait',
    objectPosition: '50% 35%',
    frameStyle: 'clean',
    caption: 'Casque sur les oreilles, le cœur calme et plein.',
    filmLabel: '23A',
    galleryGroup: 'filmstrip',
    featured: true,
  },
  {
    id: 'm24',
    src: '/media/memory-24.jpg',
    width: 960,
    height: 1280,
    orientation: 'portrait',
    objectPosition: '50% 30%',
    frameStyle: 'clean',
    caption: 'Soleil, air marin et ta petite moue.',
    filmLabel: '24A',
    galleryGroup: 'polaroids',
    tilt: 2.1,
  },
];

/** Curated sequence for Scene 2 — Our memories, projected in light */
export const PROJECTOR_SLIDES: string[] = [
  'm14',
  'm01',
  'm11',
  'm22',
  'm04',
  'm21',
  'm10',
  'm18',
  'm02',
  'm16',
  'm06',
  'm12',
  'm24',
  'm19',
  'm23',
  'm15',
  'm20',
];

/**
 * Exact love letter in Tunisian dialect & Arabizi — preserved verbatim.
 */
export const LETTER_SECTIONS: LetterSection[] = [
  {
    id: 'p1',
    chapterLabel: 'I · Pour toi',
    text: 'Habibi w 9ort 3ayni, Nermine ya rou7i ❤️',
    isGreeting: true,
    afterPhotos: ['m01'],
    interludeLayout: 'quiet-portrait',
    pauseQuote: 'Dès le premier regard.',
  },
  {
    id: 'p2',
    chapterLabel: 'II · Chaque jour',
    text: 'Mnich bch nji el youm w n9ollek kol 3am w enti m3aya, 5ater tout simplement hedhika omniti kol youm… Kol youm ned3i rabbi bch nkammel m3ak 7yeti lkol lin e5er nhar fi 3omri.',
    afterPhotos: ['m04', 'm11'],
    interludeLayout: 'overlap-pair',
    pauseQuote: 'Une promesse silencieuse.',
  },
  {
    id: 'p3',
    chapterLabel: 'III · Fin et début',
    text: 'A7la nihaya mta3 3am t3addetli fi 7yeti hiya enni kamaltou m3ak, w kif kif a7la bideya mta3 3am jdid hiya enni bch nabdeh m3ak.\u00A0❤️',
    afterPhotos: ['m14'],
    interludeLayout: 'full-bleed',
    pauseQuote: 'Entre 2026 et 2027.',
  },
  {
    id: 'p4',
    chapterLabel: 'IV · Ensemble',
    text: 'Rabbi ysahlelna fi kol ma houwa s3ib ya rou7i, w y5allina dima m3a ba3dhna. Rani n7ebbek barcha barcha, w ma7leha denya m3ak.',
    afterPhotos: ['m18', 'm21'],
    interludeLayout: 'diptych',
    pauseQuote: 'Avec toi, tout est lumière.',
  },
  {
    id: 'p5',
    chapterLabel: 'V · 2027',
    text: 'Inchallah 2027 ykoun 3am m3abbi b barcha 7ob, barcha far7a, w dhikrayet 7lowa lina zouz.',
    afterPhotos: ['m22'],
    interludeLayout: 'single-wide',
    pauseQuote: 'Vers la nouvelle année.',
  },
  {
    id: 'p6',
    chapterLabel: 'VI · Pour toujours',
    text: 'Rabbi y5allik liya ya a8la ma 3andi, w kol 3am w enti 7ob 7yeti, rou7i w 9ort 3ayni.\u00A0❤️♾️',
    isClosing: true,
    afterPhotos: [],
    interludeLayout: 'none',
  },
];

export function getPhotoById(id: string): StoryPhoto | undefined {
  return STORY_PHOTOS.find((p) => p.id === id);
}
