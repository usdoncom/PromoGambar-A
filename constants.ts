import { PromoStyle, AspectRatio, StyleOption, PromoBackground, BackgroundOption } from './types';

export const STYLE_OPTIONS: StyleOption[] = [
  {
    id: PromoStyle.CLEAN_STUDIO,
    name: 'Clean Studio',
    description: 'Background putih, soft light, high-end e-commerce look.',
    emoji: '📸'
  },
  {
    id: PromoStyle.AESTHETIC_BEIGE,
    name: 'Aesthetic Beige',
    description: 'Background krem/warm, lifestyle feel, minimal props.',
    emoji: '🧸'
  },
  {
    id: PromoStyle.DARK_PREMIUM,
    name: 'Dark Premium',
    description: 'Background gelap, lighting dramatis, mewah.',
    emoji: '💎'
  },
  {
    id: PromoStyle.STREET_OUTDOOR,
    name: 'Street Outdoor',
    description: 'Vibe urban/outdoor, bokeh city background.',
    emoji: '🏙️'
  },
  {
    id: PromoStyle.TIKTOK_VIRAL,
    name: 'TikTok Viral',
    description: 'Warna cerah, kontras tinggi, shadow halus.',
    emoji: '🔥'
  },
];

export const BACKGROUND_OPTIONS: BackgroundOption[] = [
  { id: PromoBackground.DEFAULT, name: 'Auto / Sesuai Gaya', emoji: '✨' },
  { id: PromoBackground.MARBLE, name: 'Marmer Mewah', emoji: '🏛️' },
  { id: PromoBackground.WOOD, name: 'Kayu Hangat', emoji: '🪵' },
  { id: PromoBackground.NATURE, name: 'Alam / Daun', emoji: '🌿' },
  { id: PromoBackground.CONCRETE, name: 'Beton Minimalis', emoji: '🧱' },
  { id: PromoBackground.SOLID, name: 'Warna Solid Polos', emoji: '🎨' },
  { id: PromoBackground.MIXED, name: 'Campuran (Beda-beda)', emoji: '🔀' },
];

export const RATIO_OPTIONS = [
  { id: AspectRatio.SQUARE, label: '1:1 (Square - Feed)' },
  { id: AspectRatio.PORTRAIT, label: '3:4 (Portrait)' },
  { id: AspectRatio.VERTICAL, label: '9:16 (Story/TikTok)' },
];

export const STYLE_PROMPTS: Record<PromoStyle, string> = {
  [PromoStyle.CLEAN_STUDIO]: "Product photography of a single item, clean white studio background, soft even lighting, subtle realistic shadow under the product, ultra sharp, high-end e-commerce catalog photo, no text, no watermark.",
  [PromoStyle.AESTHETIC_BEIGE]: "Aesthetic product photo on a beige and warm neutral background, soft natural light, lifestyle feel, minimal props, Instagram-ready, trendy, no text, no watermark.",
  [PromoStyle.DARK_PREMIUM]: "Premium dramatic product shot on a dark gradient background, spotlight-style lighting, strong contrast, cinematic look, luxury brand mood, no text, no watermark.",
  [PromoStyle.STREET_OUTDOOR]: "Outdoor street fashion product photo, subtle city background blurred (bokeh), natural daylight, modern masculine style, no human face, no text, no watermark.",
  [PromoStyle.TIKTOK_VIRAL]: "Clean and bright product photo for TikTok thumbnail, simple solid background with a light color, soft drop shadow, bold contrast, optimized for mobile vertical video thumbnail, no text, no watermark.",
};

export const BACKGROUND_PROMPTS: Record<PromoBackground, string> = {
  [PromoBackground.DEFAULT]: "",
  [PromoBackground.MARBLE]: "Place the product on a luxurious white marble surface with elegant grey veining. High-end interior vibe.",
  [PromoBackground.WOOD]: "Place the product on a warm, natural wooden table or surface. Wood texture visible, cozy and organic feel.",
  [PromoBackground.NATURE]: "Surround the product with natural elements like green leaves, plants, or soft sunlight filtering through trees. Fresh and organic.",
  [PromoBackground.CONCRETE]: "Place the product on a raw, smooth concrete or cement surface. Industrial minimalist aesthetic, grey tones.",
  [PromoBackground.SOLID]: "Use a completely solid, matte single-color background that complements the product color. Minimalist studio backdrop.",
  [PromoBackground.MIXED]: "", // Handled dynamically in service
};