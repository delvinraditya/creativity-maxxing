/* Edit isi aplikasi di sini. Rarity ditulis langsung di tiap item. */

export type Rarity = "common" | "uncommon" | "rare" | "epic" | "legendary";

export type Theme = { name: string; rarity: Rarity };
export type Palette = Theme & { hexCodes: string[]; description: string };

// weight = peluang tier (tier diundi dulu, lalu item di dalamnya).
// Tidak harus berjumlah 100. Warna tiap tier ada di app/globals.css.
export const RARITIES: Record<Rarity, { label: string; weight: number }> = {
  common: { label: "Common", weight: 45 },
  uncommon: { label: "Uncommon", weight: 28 },
  rare: { label: "Rare", weight: 16 },
  epic: { label: "Epic", weight: 8 },
  legendary: { label: "Gold", weight: 3 },
};

export const THEMES: Theme[] = [
  { name: "Poster", rarity: "common" },
  { name: "Album Cover", rarity: "rare" },
  { name: "Business Card", rarity: "uncommon" },
  { name: "Social Media Post", rarity: "common" },
  { name: "Book Cover", rarity: "rare" },
  { name: "Logo Concept", rarity: "epic" },
  { name: "Camera Roll", rarity: "legendary" },
];

export const PALETTES: Palette[] = [
  {
    name: "Terracotta Morning",
    rarity: "uncommon",
    hexCodes: ["#E07A5F", "#F2CC8F", "#81B29A", "#3D405B"],
    description: "A warm, earthy palette built on complementary contrast, softened by sage and sand.",
  },
  {
    name: "Neon Nightlife",
    rarity: "epic",
    hexCodes: ["#0D0221", "#FF2E63", "#08D9D6", "#EAEAEA"],
    description: "High-contrast dark mode with electric accents, inspired by signage and screens.",
  },
  {
    name: "Soft Botanical",
    rarity: "uncommon",
    hexCodes: ["#F1FAEE", "#A8DADC", "#457B9D", "#1D3557"],
    description: "A cool, analogous palette moving from near-white through teal into deep navy calm, trustworthy, and clean.",
  },
  {
    name: "Retro Diner",
    rarity: "rare",
    hexCodes: ["#FFF3B0", "#E09F3E", "#9E2A2B", "#335C67"],
    description: "Mustard, rust, and brick red evoke mid-century print and diner signage, grounded by a dusty teal for balance.",
  },
  {
    name: "Monochrome Ink",
    rarity: "common",
    hexCodes: ["#FFFFFF", "#CCCCCC", "#666666", "#111111"],
    description: "A pure grayscale ramp. Removing hue entirely forces attention onto contrast, shape, and typography.",
  },
  {
    name: "Coastal Pastel",
    rarity: "common",
    hexCodes: ["#CDECFF", "#FFD6E0", "#FFF6BD", "#B8E0D2"],
    description: "Low-saturation analogous pastels drawn from beach and sky. Friendly and gentle, good for lifestyle branding.",
  },
  {
    name: "Brutalist Primary",
    rarity: "epic",
    hexCodes: ["#F94144", "#F9C74F", "#277DA1", "#000000"],
    description: "Bold primary colors on black, referencing constructivist posters. Direct, graphic, and unapologetically loud.",
  },
  {
    name: "Frutiger Aero",
    rarity: "legendary",
    hexCodes: ["#A8DFF0", "#5DBB63", "#FFFFFF", "#1E90FF"],
    description: "A glossy, optimistic palette from mid-2000s tech UI design, evoking clean water, nature, and polished glass interfaces.",
  },
];
