import { memo } from "react";
import type { Palette, Theme } from "@/lib/data";
import styles from "./ReelCard.module.css";

const ThemeCard = memo(function ThemeCard({ theme }: { theme: Theme }) {
  return (
    <div className={styles.card} data-initial={theme.name[0]}>
      {theme.name}
    </div>
  );
});

const PaletteCard = memo(function PaletteCard({ palette }: { palette: Palette }) {
  return (
    <div className={`${styles.card} ${styles.palette}`}>
      <div className={styles.chips}>
        {palette.hexCodes.map((hex) => (
          <i key={hex} style={{ background: hex }} />
        ))}
      </div>
      <span>{palette.name}</span>
    </div>
  );
});

const ReelCard = { Theme: ThemeCard, Palette: PaletteCard };
export default ReelCard;
