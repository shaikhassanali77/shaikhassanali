import { Track } from './types';

export const TRACKS: Track[] = [
  {
    id: '1',
    title: 'Cyber Pulse',
    artist: 'AI Virtuoso',
    duration: 185,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // Using public domain placeholders
    color: '#00f2ff', // Cyan
  },
  {
    id: '2',
    title: 'Neon Drifter',
    artist: 'Synth Mind',
    duration: 210,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    color: '#ff00ff', // Magenta
  },
  {
    id: '3',
    title: 'Synthwave Horizon',
    artist: 'Digital Dreamer',
    duration: 154,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    color: '#39ff14', // Lime
  },
];

export const GAME_SPEED = 100;
export const GRID_SIZE = 20;
