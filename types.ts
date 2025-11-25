export enum PromoStyle {
  CLEAN_STUDIO = 'clean_studio',
  AESTHETIC_BEIGE = 'aesthetic_beige',
  DARK_PREMIUM = 'dark_premium',
  STREET_OUTDOOR = 'street_outdoor',
  TIKTOK_VIRAL = 'tiktok_viral',
}

export enum PromoBackground {
  DEFAULT = 'default',
  MARBLE = 'marble',
  WOOD = 'wood',
  NATURE = 'nature',
  CONCRETE = 'concrete',
  SOLID = 'solid',
  MIXED = 'mixed',
}

export enum AspectRatio {
  SQUARE = '1:1',
  PORTRAIT = '3:4', // Gemini 2.5 supports 3:4/4:3 better than 4:5 usually, but UI label can say 4:5
  VERTICAL = '9:16',
}

export interface StyleOption {
  id: PromoStyle;
  name: string;
  description: string;
  emoji: string;
}

export interface BackgroundOption {
  id: PromoBackground;
  name: string;
  emoji: string;
}

export interface GeneratedResult {
  imageUrl: string;
  timestamp: number;
}

export interface HistoryItem {
  id: string;
  sourceImage: string;
  generatedImage: string;
  variations?: string[]; // Store all variations
  style: PromoStyle;
  background?: PromoBackground; // Added
  ratio: AspectRatio;
  timestamp: number;
}

export type WatermarkPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center';

export interface WatermarkSettings {
  enabled: boolean;
  type: 'text' | 'image';
  text: string;
  image: string | null; // base64
  opacity: number; // 0-1
  position: WatermarkPosition;
}

export interface FilterSettings {
  brightness: number;
  contrast: number;
  grayscale: number;
  sepia: number;
}