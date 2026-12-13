/* Edit isi aplikasi di sini. Rarity ditulis langsung di tiap item.
   Profesi didaftarkan di PROFESSIONS (paling bawah). */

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

/* ---------- GRAPHIC DESIGNER ---------- */

const DESIGN_THEMES: Theme[] = [
  { name: "Poster", rarity: "common" },
  { name: "Album Cover", rarity: "rare" },
  { name: "Business Card", rarity: "uncommon" },
  { name: "Social Media Post", rarity: "common" },
  { name: "Book Cover", rarity: "rare" },
  { name: "Logo Concept", rarity: "epic" },
  { name: "Brand Guideline", rarity: "legendary" },
];

const DESIGN_PALETTES: Palette[] = [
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

/* ---------- PHOTOGRAPHER ---------- */

const PHOTO_BRIEFS: Theme[] = [
  { name: "Street Portrait", rarity: "common" },
  { name: "Still Life", rarity: "common" },
  { name: "Food Flat Lay", rarity: "uncommon" },
  { name: "Architecture Lines", rarity: "uncommon" },
  { name: "Golden Hour Landscape", rarity: "rare" },
  { name: "Candid Documentary", rarity: "rare" },
  { name: "Night Long Exposure", rarity: "epic" },
  { name: "Double Exposure", rarity: "legendary" },
];

const PHOTO_GRADES: Palette[] = [
  {
    name: "Clean Neutral",
    rarity: "common",
    hexCodes: ["#F5F5F2", "#C9C6BF", "#7A766E", "#23211E"],
    description: "True-to-life whites and soft contrast. Let light and subject carry the frame.",
  },
  {
    name: "Warm Film",
    rarity: "common",
    hexCodes: ["#F4E1C1", "#D99A5B", "#8C4A2F", "#2E2A26"],
    description: "Lifted blacks, creamy highlights, and amber midtones like consumer color negative.",
  },
  {
    name: "Cool Matte",
    rarity: "uncommon",
    hexCodes: ["#DCE6EC", "#8FA7B5", "#4E6472", "#1F2A33"],
    description: "Faded blacks with a blue cast. Quiet and editorial, good for overcast days.",
  },
  {
    name: "Moody Forest",
    rarity: "uncommon",
    hexCodes: ["#C9B79C", "#6B7F4E", "#2F4A39", "#141C17"],
    description: "Deep greens and muted earth, with highlights held back for atmosphere.",
  },
  {
    name: "Teal and Orange",
    rarity: "rare",
    hexCodes: ["#FFB56B", "#E86A33", "#1D7A85", "#0B2E36"],
    description: "Warm skin against cool shadows. The classic cinematic separation.",
  },
  {
    name: "Silver Gelatin",
    rarity: "rare",
    hexCodes: ["#EDEDED", "#A6A6A6", "#555555", "#0C0C0C"],
    description: "Black and white with rich tonal range. Shoot for shape, texture, and gesture.",
  },
  {
    name: "Bleach Bypass",
    rarity: "epic",
    hexCodes: ["#E6E2D8", "#9C9A8B", "#5A5F58", "#101211"],
    description: "Desaturated color with hard contrast and dense shadows.",
  },
  {
    name: "Tungsten Night",
    rarity: "legendary",
    hexCodes: ["#FF5A4E", "#FFB199", "#2B6CB0", "#08152B"],
    description: "Tungsten-balanced night color with red halation around practical lights.",
  },
];

/* ---------- VIDEO EDITOR ---------- */

const EDIT_TASKS: Theme[] = [
  { name: "Social Reel", rarity: "common" },
  { name: "Product Teaser", rarity: "common" },
  { name: "Talking Head Cut", rarity: "uncommon" },
  { name: "Travel Montage", rarity: "uncommon" },
  { name: "Music Video", rarity: "rare" },
  { name: "Event Aftermovie", rarity: "rare" },
  { name: "Motion Title Sequence", rarity: "epic" },
  { name: "One Minute Short Film", rarity: "legendary" },
];

const VIDEO_GRADES: Palette[] = [
  {
    name: "Natural 709",
    rarity: "common",
    hexCodes: ["#F2F0EC", "#B9A58F", "#5F7A8A", "#1B1D20"],
    description: "A faithful broadcast look. Balance exposure and skin first, style second.",
  },
  {
    name: "Pastel Daydream",
    rarity: "common",
    hexCodes: ["#FDE2E4", "#CDB4DB", "#BDE0FE", "#6D6A8A"],
    description: "Soft, bright, and low contrast. Suits lifestyle and beauty edits.",
  },
  {
    name: "Blockbuster Teal",
    rarity: "uncommon",
    hexCodes: ["#FFC08A", "#D9642C", "#14606B", "#061F26"],
    description: "Orange subjects over teal shadows for instant cinematic depth.",
  },
  {
    name: "Retro VHS",
    rarity: "uncommon",
    hexCodes: ["#F6E7B4", "#E4572E", "#2E86AB", "#2D1E2F"],
    description: "Warm bleed, raised blacks, and scan-line nostalgia.",
  },
  {
    name: "Noir Contrast",
    rarity: "rare",
    hexCodes: ["#FAFAFA", "#8D8D8D", "#3A3A3A", "#000000"],
    description: "Monochrome with crushed blacks. Cut on light and silhouette.",
  },
  {
    name: "Day for Night",
    rarity: "rare",
    hexCodes: ["#9FB8D8", "#4A6491", "#23355A", "#0A1128"],
    description: "Underexposed, blue-shifted footage that reads as moonlight.",
  },
  {
    name: "Cyberpunk Neon",
    rarity: "epic",
    hexCodes: ["#00F5D4", "#F15BB5", "#7B2CBF", "#10002B"],
    description: "Magenta and cyan accents over violet shadows.",
  },
  {
    name: "Print Film Gold",
    rarity: "legendary",
    hexCodes: ["#F7D9A0", "#C98A3D", "#3F6B5E", "#14211F"],
    description: "Dense, warm highlights and green-leaning shadows inspired by cinema print stock.",
  },
];

/* ---------- COPYWRITER (tanpa reel kedua) ---------- */

const WRITING_TASKS: Theme[] = [
  { name: "Instagram Caption", rarity: "common" },
  { name: "Product Description", rarity: "common" },
  { name: "Email Subject Lines", rarity: "uncommon" },
  { name: "Campaign Tagline", rarity: "uncommon" },
  { name: "Landing Page Hero", rarity: "rare" },
  { name: "Radio Ad Script", rarity: "rare" },
  { name: "Brand Manifesto", rarity: "epic" },
  { name: "Six Word Story", rarity: "legendary" },
];

/* ---------- DAFTAR PROFESI ----------
   Tambah profesi: tambah entri di sini, lalu tema warnanya di app/globals.css.
   palettes: null = reel kedua dinonaktifkan. */

export type Profession = {
  id: string;
  label: string;
  themeTitle: string;
  themes: Theme[];
  paletteTitle: string;
  palettes: Palette[] | null;
};

export const PROFESSIONS: Profession[] = [
  {
    id: "graphic-designer",
    label: "Graphic Designer",
    themeTitle: "Theme",
    themes: DESIGN_THEMES,
    paletteTitle: "Color palette",
    palettes: DESIGN_PALETTES,
  },
  {
    id: "photographer",
    label: "Photographer",
    themeTitle: "Shoot brief",
    themes: PHOTO_BRIEFS,
    paletteTitle: "Color grade",
    palettes: PHOTO_GRADES,
  },
  {
    id: "video-editor",
    label: "Video Editor",
    themeTitle: "Edit task",
    themes: EDIT_TASKS,
    paletteTitle: "Color grade",
    palettes: VIDEO_GRADES,
  },
  {
    id: "copywriter",
    label: "Copywriter",
    themeTitle: "Writing task",
    themes: WRITING_TASKS,
    paletteTitle: "Color palette",
    palettes: null,
  },
];

// Dipakai untuk strip abu-abu saat reel kedua dinonaktifkan
export const FALLBACK_PALETTES = DESIGN_PALETTES;
