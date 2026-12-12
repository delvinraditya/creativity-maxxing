"use client";

import { useState } from "react";
import { useCaseSounds } from "@/hooks/useCaseSounds";
import { useProfession } from "@/hooks/useProfession";
import { FALLBACK_PALETTES, type Palette, type Theme } from "@/lib/data";
import Lane from "./Lane";
import PaletteResult from "./PaletteResult";
import ProfessionSwitcher from "./ProfessionSwitcher";
import ReelCard from "./ReelCard";

const TICK_SRC = "/sounds/CS_Case_Tick.mp3";
const LAND_SRC = "/sounds/CS_Case_Land.mp3";

const renderThemeCard = (theme: Theme) => <ReelCard.Theme theme={theme} />;
const renderPaletteCard = (palette: Palette) => <ReelCard.Palette palette={palette} />;

export default function Randomizer() {
  // Hanya satu reel boleh berputar: keduanya berbagi satu suara tick.
  const [busy, setBusy] = useState(false);
  const { tickRef, landRef, playTick, playLand } = useCaseSounds();
  const [profession] = useProfession();
  const { id, label, themeTitle, themes, paletteTitle, palettes } = profession;
  // Graphic Designer memakai key lama agar riwayat "Last time" tetap terbaca
  const suffix = id === "graphic-designer" ? "" : `:${id}`;

  const start = () => {
    setBusy(true);
    playTick(); // dipanggil langsung dari klik agar lolos aturan autoplay
  };

  const land = () => {
    setBusy(false);
    playLand();
  };

  return (
    <main>
      {/* key: ganti profesi = reel dibuat ulang dengan data baru */}
      <Lane
        key={`theme-${id}`}
        id="theme"
        title={themeTitle}
        storeKey={`lastPrompt${suffix}`}
        items={themes}
        emptyResult="Nothing selected yet."
        emptyHint={'Press "Roll" to get a task.'}
        renderCard={renderThemeCard}
        hint={() => "Roll again if you want a different one."}
        busy={busy}
        onStart={start}
        onLand={land}
      />
      <Lane
        key={`palette-${id}`}
        id="palette"
        title={paletteTitle}
        storeKey={`lastPaletteName${suffix}`}
        items={palettes ?? FALLBACK_PALETTES}
        disabled={!palettes}
        emptyResult={palettes ? "Nothing selected yet." : `Not needed for ${label}.`}
        emptyHint={palettes ? 'Press "Roll" to get a look.' : "This profession only uses the first reel."}
        renderCard={renderPaletteCard}
        renderExtra={(palette) => <PaletteResult palette={palette} />}
        hint={(palette) => palette.description}
        busy={busy}
        onStart={start}
        onLand={land}
        wide
      />
      <ProfessionSwitcher disabled={busy} />
      <audio ref={tickRef} src={TICK_SRC} preload="auto" />
      <audio ref={landRef} src={LAND_SRC} preload="auto" />
    </main>
  );
}
