import type { SFSymbol } from 'sf-symbols-typescript';

export type Track = {
  title: string;
  artist: string;
};

export type Station = {
  id: string;
  name: string;
  frequency: string;
  genre: string;
  tagline: string;
  host: string;
  description: string;
  nowPlaying: Track;
  upNext: Track[];
  listeners: number;
  isLive: boolean;
  /** [from, to] colors for the artwork gradient */
  gradient: [string, string];
  /** SF Symbol shown on the artwork */
  symbol: SFSymbol;
};

export const STATIONS: Station[] = [
  {
    id: 'midnight-drive',
    name: 'Midnight Drive',
    frequency: '98.5 FM',
    genre: 'Synthwave',
    tagline: 'Neon-lit nights, endless highways',
    host: 'Vega Ortiz',
    description:
      'A late-night ride through retro synths, analog drum machines, and city-pop. The signal everyone tunes into after midnight.',
    nowPlaying: { title: 'Vector Hold', artist: 'Neon Highway' },
    upNext: [
      { title: 'Afterglow', artist: 'Cassette Club' },
      { title: 'Chrome Skyline', artist: 'PRISMA' },
    ],
    listeners: 18230,
    isLive: true,
    gradient: ['#7C3AED', '#2563EB'],
    symbol: 'waveform.path',
  },
  {
    id: 'golden-hour',
    name: 'Golden Hour',
    frequency: '101.3 FM',
    genre: 'Indie',
    tagline: 'Sun-soaked indie for the slow afternoon',
    host: 'Marlo Quinn',
    description:
      'Jangly guitars, warm vocals, and the kind of songs that make a Tuesday feel like a holiday. Curated for the golden hour.',
    nowPlaying: { title: 'Paper Boats', artist: 'The Wilder' },
    upNext: [
      { title: 'Honey Light', artist: 'Coastlines' },
      { title: 'Slow Parade', artist: 'Junior Atlas' },
    ],
    listeners: 9420,
    isLive: true,
    gradient: ['#F97316', '#EC4899'],
    symbol: 'sun.max.fill',
  },
  {
    id: 'blue-note',
    name: 'Blue Note Radio',
    frequency: '90.1 FM',
    genre: 'Jazz',
    tagline: 'Smoke, brass, and a standing bass',
    host: 'Dexter Hale',
    description:
      'Hard bop to cool jazz, spun on vinyl from a basement studio. Pour something dark and stay a while.',
    nowPlaying: { title: 'Two for the Road', artist: 'Ella Voss Trio' },
    upNext: [
      { title: 'Blue in Green', artist: 'The Hale Quartet' },
      { title: 'Midnight Sun', artist: 'Cy Brooks' },
    ],
    listeners: 6110,
    isLive: true,
    gradient: ['#1E3A8A', '#0EA5E9'],
    symbol: 'music.quarternote.3',
  },
  {
    id: 'pulse-fm',
    name: 'Pulse FM',
    frequency: '104.7 FM',
    genre: 'Electronic',
    tagline: 'Four on the floor, all night long',
    host: 'KAI',
    description:
      'House, techno, and the occasional rave throwback. The dancefloor never closes on Pulse.',
    nowPlaying: { title: 'Strobe Memory', artist: 'Aoki Field' },
    upNext: [
      { title: 'Basinski', artist: 'Null Object' },
      { title: 'Hyperreal', artist: 'KAI' },
    ],
    listeners: 24890,
    isLive: true,
    gradient: ['#06B6D4', '#3B82F6'],
    symbol: 'bolt.fill',
  },
  {
    id: 'static-vinyl',
    name: 'Static & Vinyl',
    frequency: '88.9 FM',
    genre: 'Lo-Fi',
    tagline: 'Crackle, hiss, and study beats',
    host: 'Pim',
    description:
      'Dusty loops and rainy-window beats to read, work, or do absolutely nothing to.',
    nowPlaying: { title: 'Window Seat', artist: 'soracle' },
    upNext: [
      { title: 'Tape Warmth', artist: 'idlewild' },
      { title: '3am Library', artist: 'Pim' },
    ],
    listeners: 31570,
    isLive: false,
    gradient: ['#475569', '#9333EA'],
    symbol: 'cup.and.saucer.fill',
  },
  {
    id: 'cosmic-drift',
    name: 'Cosmic Drift',
    frequency: '95.5 FM',
    genre: 'Ambient',
    tagline: 'Transmissions from deep space',
    host: 'Orion Reyes',
    description:
      'Slow-moving pads, field recordings, and generative drones. Float for a few light years.',
    nowPlaying: { title: 'Oort Cloud', artist: 'Hollow Sun' },
    upNext: [
      { title: 'Parsec', artist: 'Reverie Engine' },
      { title: 'Silent Belt', artist: 'Orion Reyes' },
    ],
    listeners: 4380,
    isLive: true,
    gradient: ['#0F172A', '#6366F1'],
    symbol: 'sparkles',
  },
  {
    id: 'heatwave',
    name: 'Heatwave',
    frequency: '107.1 FM',
    genre: 'Hip-Hop',
    tagline: 'The block is always hot',
    host: 'DJ Cinder',
    description:
      'Boom-bap classics next to the freshest drops. If it knocks, it plays on Heatwave.',
    nowPlaying: { title: 'Cornerstone', artist: 'Ada Mars' },
    upNext: [
      { title: 'Goldteeth', artist: 'Lo Pulse' },
      { title: 'Eastbound', artist: 'DJ Cinder' },
    ],
    listeners: 41200,
    isLive: true,
    gradient: ['#DC2626', '#F59E0B'],
    symbol: 'flame.fill',
  },
  {
    id: 'the-cabin',
    name: 'The Cabin',
    frequency: '93.7 FM',
    genre: 'Folk',
    tagline: 'Acoustic songs by the fire',
    host: 'Wren Holloway',
    description:
      'Fingerpicked guitars, close harmonies, and stories from the trail. Pull up a chair.',
    nowPlaying: { title: 'Pinecone Road', artist: 'The Ledger' },
    upNext: [
      { title: 'Cedar & Smoke', artist: 'Hollow Pines' },
      { title: 'Lantern', artist: 'Wren Holloway' },
    ],
    listeners: 5240,
    isLive: false,
    gradient: ['#166534', '#65A30D'],
    symbol: 'leaf.fill',
  },
  {
    id: 'voltage',
    name: 'Voltage',
    frequency: '102.9 FM',
    genre: 'Rock',
    tagline: 'Loud guitars, louder hearts',
    host: 'Sid Raye',
    description:
      'Garage, post-punk, and stadium anthems. Turn it up until the neighbors complain.',
    nowPlaying: { title: 'Hairline Crack', artist: 'The Filaments' },
    upNext: [
      { title: 'Overdrive', artist: 'Saint Volt' },
      { title: 'Dead Air', artist: 'Sid Raye' },
    ],
    listeners: 15780,
    isLive: true,
    gradient: ['#9F1239', '#7C3AED'],
    symbol: 'guitars.fill',
  },
  {
    id: 'sunset-blvd',
    name: 'Sunset Boulevard',
    frequency: '99.9 FM',
    genre: 'Soul',
    tagline: 'Funk, soul, and a little groove',
    host: 'Coco Banks',
    description:
      'Wah-wah guitars, horn sections, and basslines that walk you home. Pure Sunset soul.',
    nowPlaying: { title: 'Velvet Avenue', artist: 'The Tangerines' },
    upNext: [
      { title: 'Moonshine Funk', artist: 'Bobby Crest' },
      { title: 'Backseat Soul', artist: 'Coco Banks' },
    ],
    listeners: 12640,
    isLive: true,
    gradient: ['#BE185D', '#F59E0B'],
    symbol: 'music.mic',
  },
];

export const FEATURED_STATION_ID = 'midnight-drive';

export function getStation(id: string | undefined): Station | undefined {
  return STATIONS.find((station) => station.id === id);
}

export const GENRES = Array.from(new Set(STATIONS.map((s) => s.genre)));

export function stationsByGenre(): { genre: string; stations: Station[] }[] {
  return GENRES.map((genre) => ({
    genre,
    stations: STATIONS.filter((s) => s.genre === genre),
  }));
}

export function totalListeners(): number {
  return STATIONS.reduce((sum, s) => sum + s.listeners, 0);
}

/** Format a count like 1.4k / 41k / 1.2M */
export function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 10_000) return `${Math.round(n / 1000)}k`;
  if (n >= 1_000) return `${(n / 1000).toFixed(1)}k`;
  return `${n}`;
}
