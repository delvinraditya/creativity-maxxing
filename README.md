# Creativity Maxxing (V 0.3.0)

A Counter-Strike case-opening inspired creative brief and color-palette randomizer built with **Next.js 16**, **React 19**, and **TypeScript**.

Pick a creative profession, spin weighted-rarity reels, and get an instant task prompt + matching color look—complete with synced tick/land audio, dynamic CSS themes, and repeat-prevention memory.

---

## Table of Contents

- [Quick Start (How to Run)](#quick-start-how-to-run)
- [Available Scripts](#available-scripts)
- [What It Does (At a Glance)](#what-it-does-at-a-glance)
- [Interactive Walkthroughs (Click to Expand)](#interactive-walkthroughs-click-to-expand)
- [Project Structure](#project-structure)
- [Customization Cheat Sheet](#customization-cheat-sheet)

---

## Quick Start (How to Run)

**Prerequisites:** [Node.js](https://nodejs.org/) (v20+ recommended for Next.js 16) and `npm`.

### 1. Development Mode (Hot Reload)

```bash
npm install
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### 2. Production Mode

```bash
npm install
npm run build
npm start
```

Serves the optimized Next.js production build at **[http://localhost:3000](http://localhost:3000)**.

---

## Available Scripts

Defined in [`package.json`](package.json):

| Command | Underlying Script | Purpose |
|---|---|---|
| `npm run dev` | `next dev` | Start local development server with fast refresh |
| `npm run build` | `next build` | Build optimized production bundle |
| `npm start` | `next start` | Serve the built production app |
| `npm run lint` | `eslint .` | Run ESLint (`eslint-config-next`) across the repo |
| `npm run typecheck` | `next typegen && tsc --noEmit` | Generate Next.js route/layout types and run strict TypeScript checks |

---

## What It Does (At a Glance)

1. **Choose a Profession** using the switcher at the bottom (`Graphic Designer`, `Photographer`, `Video Editor`, or `Copywriter`).
   - Each profession swaps the app's background colors, accent color, and typography using pure CSS `:has([data-profession="..."])` rules.
2. **Roll a Task / Prompt** on the top reel (`Theme`, `Shoot brief`, `Edit task`, or `Writing task`).
3. **Roll a Look / Palette** on the bottom reel (`Color palette` or `Color grade`), revealing 4 hex swatches and usage notes.
   - *Copywriter* sets `palettes: null`, automatically disabling the second reel.
4. **Weighted Rarity & Anti-Repeat**:
   - Rolls never repeat your immediately preceding result (when more than 1 option exists).
   - Landing on **Gold (`legendary`)** triggers a golden glow burst on the reel band.

---

## Interactive Walkthroughs (Click to Expand)

<details>
<summary><strong>1. How a Spin Works (Step-by-Step Flow + Diagram)</strong></summary>

```mermaid
flowchart LR
  Click["Click Roll Button"] --> Pick["pickWeighted(items, last)"]
  Pick --> Spin["spinReel(): place winner at cards[at]"]
  Spin --> Lock["setBusy(true) + playTick()"]
  Lock --> Anim["CSS .track animates 5s (--from to --at)"]
  Anim --> Land["onAnimationEnd -> handleLanded()"]
  Land --> Save["Save last winner to localStorage + playLand()"]
```

1. **Pre-determined Winner:** As soon as you click **Roll** in [`components/Lane.tsx`](components/Lane.tsx), `pickWeighted(items, last)` picks the winning item *before* the animation starts.
2. **One Reel at a Time:** [`components/Randomizer.tsx`](components/Randomizer.tsx) holds a shared `busy` state so only one lane spins at a time and the profession dropdown locks during a spin (preventing overlapping tick sounds).
3. **Autoplay-Safe Sound:** `playTick()` (`CS_Case_Tick.mp3`) is triggered directly inside the click handler so browsers allow audio playback.
4. **Pure CSS Positioning (No DOM Measurement):** [`components/Lane.module.css`](components/Lane.module.css) centers the winning card under `.marker` using CSS variables `--from` and `--at`:
   ```css
   transform: translateX(calc(var(--at) * var(--step) * -1 - var(--card-w) / 2));
   ```
   The 5-second spin curve (`cubic-bezier(.33, 1, .68, 1)`) is timed to match `CS_Case_Tick.mp3`.
5. **Landing & Persistence:** When `onAnimationEnd` fires, `playLand()` stops the tick audio and plays `CS_Case_Land.mp3`, the rarity tag + result card animate in (`.reveal` after `0.35s`), and the winner is saved to `localStorage`.

</details>

<details>
<summary><strong>2. Rarity Tiers & Weighted RNG Math</strong></summary>

Defined in `RARITIES` ([`lib/data.ts`](lib/data.ts)) and styled in [`app/globals.css`](app/globals.css):

| Tier Key | Display Label | Weight | Default Share | Glow Color |
|---|---|---|---|---|
| `common` | Common | `45` | 45% | `#B8D4EA` |
| `uncommon` | Uncommon | `28` | 28% | `#62BAF2` |
| `rare` | Rare | `16` | 16% | `#3F7BFF` |
| `epic` | Epic | `8` | 8% | `#A064FF` |
| `legendary` | Gold | `3` | 3% | `#FFC83D` |

**How `pickWeighted()` in [`lib/reel.ts`](lib/reel.ts) works:**
1. Excludes the previous winner (`avoid`) if `items.length > 1`.
2. Collects the unique rarity tiers present in the filtered pool and sums their weights.
3. Rolls a random tier using those weights.
4. Picks a random item uniformly within that chosen tier.

> Because tiers are rolled *before* items, adding more `Common` items does not dilute the probability of hitting `Epic` or `Gold`.

</details>

<details>
<summary><strong>3. Built-in Professions & Theme Tokens</strong></summary>

| Profession | ID | Reel 1 Title | Reel 2 Title | Theme Colors (`--bg` / `--accent`) | Fonts (Display / Body) |
|---|---|---|---|---|---|
| **Graphic Designer** | `graphic-designer` | `Theme` (7) | `Color palette` (8) | `#0D3A5C` / `#62BAF2` | `Unbounded` / `Nunito Sans` |
| **Photographer** | `photographer` | `Shoot brief` (8) | `Color grade` (8) | `#3B2416` / `#F2A65A` | `Playfair Display` / `Inter` |
| **Video Editor** | `video-editor` | `Edit task` (8) | `Color grade` (8) | `#43143F` / `#FF6FB5` | `Space Grotesk` / `DM Sans` |
| **Copywriter** | `copywriter` | `Writing task` (8) | *Disabled (`palettes: null`)* | `#23402F` / `#B4D66F` | `Courier Prime` / `Karla` |

Only `Unbounded` and `Nunito Sans` preload on initial load in [`app/layout.tsx`](app/layout.tsx); the other 6 fonts use `preload: false` and download only when their profession is selected.

</details>

<details>
<summary><strong>4. Key Architectural & Accessibility Details</strong></summary>

- **Server + Client Split:** [`app/page.tsx`](app/page.tsx) is a Server Component; only interactive pieces (`<Randomizer />`, `<ProfessionLabel />`, `<Lane />`, `<ProfessionSwitcher />`) run on the client.
- **Zero Hydration Mismatch:** [`hooks/useIsClient.ts`](hooks/useIsClient.ts) uses `useSyncExternalStore` so randomized reel cards only render on the client after hydration.
- **Private-Mode Safe Storage:** [`hooks/useStoredValue.ts`](hooks/useStoredValue.ts) wraps `localStorage` with an in-memory `Map` fallback if storage is blocked. Graphic Designer uses legacy keys (`lastPrompt`, `lastPaletteName`), while other professions append `:${id}` (e.g. `lastPrompt:photographer`).
- **Keyboard & Screen-Reader Friendly:** The **Roll** button uses `aria-disabled` instead of HTML `disabled` during spins so keyboard focus is preserved, results announce via `aria-live="polite"`, and `prefers-reduced-motion: reduce` collapses decorative transitions while keeping the audio-synced spin.

</details>

---

## Project Structure

```text
├── app/
│   ├── globals.css          # Design tokens, profession :has() themes, rarity colors
│   ├── layout.tsx           # Root HTML, metadata, viewport, and Google Fonts
│   ├── page.module.css      # Backdrop wash, header typography, footer layout
│   └── page.tsx             # Server Component page shell
├── components/
│   ├── Lane.tsx / .css      # Reusable spinning reel strip + result plate
│   ├── PaletteResult.tsx    # 4-swatch hex display with automatic text contrast
│   ├── ProfessionLabel.tsx  # Active profession subtitle + data-profession hook
│   ├── ProfessionSwitcher.tsx # Floating profession dropdown selector
│   ├── Randomizer.tsx       # Coordinates shared spin lock & audio elements
│   └── ReelCard.tsx / .css  # Memoized theme and palette card templates
├── hooks/
│   ├── useCaseSounds.ts     # Tick & land <audio> playback controller
│   ├── useIsClient.ts       # SSR-safe client detection
│   ├── useProfession.ts     # Shared active profession state
│   └── useStoredValue.ts    # SSR-safe localStorage + in-memory Map fallback
├── lib/
│   ├── data.ts              # Rarities, prompts, palettes, and profession registry
│   └── reel.ts              # Pure weighted RNG + reel strip state transitions
└── public/
    └── sounds/              # CS_Case_Tick.mp3 and CS_Case_Land.mp3
```

---

## Customization Cheat Sheet

| What You Want to Change | File(s) to Edit | Notes |
|---|---|---|
| Prompts, palettes, rarity weights, or professions | [`lib/data.ts`](lib/data.ts) | Edit `RARITIES` or `PROFESSIONS`. Set `palettes: null` to disable the 2nd reel. |
| Theme colors, fonts, card size, or rarity colors | [`app/globals.css`](app/globals.css) & [`app/layout.tsx`](app/layout.tsx) | Add `:root:has([data-profession="..."])` in `globals.css` and register new fonts in `layout.tsx`. |
| Cards traveled per spin & buffer size | [`lib/reel.ts`](lib/reel.ts) | Adjust `CARDS_TO_TRAVEL` (default `24`) and `EDGE_CARDS` (default `12`). |
| Spin duration & sound sync | [`components/Lane.module.css`](components/Lane.module.css) & `public/sounds/` | Keep the `.track` animation duration (`5s`) aligned with `CS_Case_Tick.mp3`. |
| Sound volume & storage key format | [`hooks/useCaseSounds.ts`](hooks/useCaseSounds.ts) & [`components/Randomizer.tsx`](components/Randomizer.tsx) | Tick volume is `0.5`, land volume is `0.7`; keys use `lastPrompt` / `lastPaletteName`. |
