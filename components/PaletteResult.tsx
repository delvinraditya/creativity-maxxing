import type { Palette } from "@/lib/data";
import styles from "./PaletteResult.module.css";

/** Warna terang diberi label gelap, warna gelap diberi label putih. */
function labelColor(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const luma = ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000;
  return luma > 150 ? "var(--bg)" : "#fff";
}

export default function PaletteResult({ palette }: { palette: Palette | null }) {
  return (
    <div key={palette?.name} className={palette ? `${styles.swatches} ${styles.reveal}` : styles.swatches}>
      {palette
        ? palette.hexCodes.map((hex) => (
            <span key={hex} className={styles.swatch} style={{ background: hex, color: labelColor(hex) }}>
              {hex}
            </span>
          ))
        : Array.from({ length: 4 }, (_, i) => <span key={i} className={`${styles.swatch} ${styles.empty}`} />)}
    </div>
  );
}
