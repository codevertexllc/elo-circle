import { ChakraId, ChakraState } from './types';

export const CHAKRAS: ChakraState[] = [
  { id: ChakraId.ROOT, name: 'Root', color: '#FF0000', image: 'https://i.ibb.co/L50HkY0/root.png' },
  { id: ChakraId.SACRAL, name: 'Sacral', color: '#FF7F00', image: 'https://i.ibb.co/3sX8M8H/sacral.png' },
  { id: ChakraId.SOLAR_PLEXUS, name: 'Solar Plexus', color: '#FFFF00', image: 'https://i.ibb.co/jHqYyXv/solar.png' },
  { id: ChakraId.HEART, name: 'Heart', color: '#00FF00', image: 'https://i.ibb.co/K50HkY0/heart.png' },
  { id: ChakraId.THROAT, name: 'Throat', color: '#00FFFF', image: 'https://i.ibb.co/L50HkY0/throat.png' },
  { id: ChakraId.THIRD_EYE, name: 'Third Eye', color: '#0000FF', image: 'https://i.ibb.co/3sX8M8H/third-eye.png' },
  { id: ChakraId.CROWN, name: 'Crown', color: '#8B00FF', image: 'https://i.ibb.co/jHqYyXv/crown.png' },
];

export const SPECIALTIES = [
  "Reiki", "ThetaHealing", "Aromatherapy", "Crystal Healing", "Vibrational Therapy", "Apometry", "Sound Healing"
];

export const INITIAL_CHAKRA_STATES = ["Balanced", "Blocked", "Slow", "Accelerated"];

export const LOGO_URL = "https://elo-app-cdn.b-cdn.net/app/logos/logo.png";
export const BUNNY_CDN_URL = "https://elo-assets.b-cdn.net";