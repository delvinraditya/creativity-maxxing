"use client";

import { useState } from "react";
import { useCaseSounds } from "@/hooks/useCaseSounds";
import { PALETTES, THEMES, type Palette, type Theme } from "@/lib/data";
import Lane from "./Lane";
import PaletteResult from "./PaletteResult";
import ReelCard from "./ReelCard";

const TICK_SRC = "/sounds/CS_Case_Tick.mp3";
const LAND_SRC = "/sounds/CS_Case_Land.mp3";

const renderThemeCard = (theme: Theme) => <ReelCard.Theme theme={theme} />;
const renderPaletteCard = (palette: Palette) => <ReelCard.Palette palette={palette} />;

export default function Randomizer() {
  // Hanya satu reel boleh berputar: keduanya berbagi satu suara tick.
  const [busy, setBusy] = useState(false);
  const { tickRef, landRef, playTick, playLand } = useCaseSounds();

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
      <Lane
        id="theme"
        title="Theme"
        storeKey="lastPrompt"
        items={THEMES}
        emptyResult="No theme selected yet."
        emptyHint={'Press "Roll" to get a theme.'}
        renderCard={renderThemeCard}
        hint={() => "Roll again if you want a different theme."}
        busy={busy}
        onStart={start}
        onLand={land}
      />
      <Lane
        id="palette"
        title="Color palette"
        storeKey="lastPaletteName"
        items={PALETTES}
        emptyResult="No palette selected yet."
        emptyHint={'Press "Roll" to get a color palette.'}
        renderCard={renderPaletteCard}
        renderExtra={(palette) => <PaletteResult palette={palette} />}
        hint={(palette) => palette.description}
        busy={busy}
        onStart={start}
        onLand={land}
        wide
      />
      <audio ref={tickRef} src={TICK_SRC} preload="auto" />
      <audio ref={landRef} src={LAND_SRC} preload="auto" />
    </main>
  );
}
