"use client";

import { useState, type AnimationEvent, type CSSProperties, type ReactNode } from "react";
import { useIsClient } from "@/hooks/useIsClient";
import { useStoredValue } from "@/hooks/useStoredValue";
import { RARITIES, type Theme } from "@/lib/data";
import { createReel, pickWeighted, spinReel } from "@/lib/reel";
import styles from "./Lane.module.css";

type LaneProps<T extends Theme> = {
  id: string;
  title: string;
  storeKey: string;
  items: T[];
  emptyResult: string;
  emptyHint: string;
  renderCard: (item: T) => ReactNode;
  renderExtra?: (item: T | null) => ReactNode;
  hint: (item: T) => string;
  busy: boolean;
  onStart: () => void;
  onLand: () => void;
  wide?: boolean;
  disabled?: boolean;
};

export default function Lane<T extends Theme>({
  id, title, storeKey, items, emptyResult, emptyHint,
  renderCard, renderExtra, hint, busy, onStart, onLand, wide = false, disabled = false,
}: LaneProps<T>) {
  const isClient = useIsClient();
  const [last, setLast] = useStoredValue(storeKey);
  const [reel, setReel] = useState(() => createReel(items));
  const [status, setStatus] = useState<"idle" | "spinning" | "done">("idle");
  const [winner, setWinner] = useState<T | null>(null); // hasil terakhir yang sudah mendarat

  const roll = () => {
    if (busy || disabled) return;
    // Pemenang ditentukan di awal dan tidak berubah selama spin.
    const next = pickWeighted(items, last);
    setReel(spinReel(reel, items, next));
    setStatus("spinning");
    onStart();
  };

  const handleLanded = (event: AnimationEvent<HTMLDivElement>) => {
    // Abaikan event animasi yang naik dari kartu di dalam strip
    if (event.target !== event.currentTarget) return;
    const { item } = reel.cards[reel.at];
    setWinner(() => item);
    setLast(item.name);
    setStatus("done");
    onLand();
  };

  const done = status === "done";
  const rarity = done ? winner?.rarity : undefined;
  const titleId = `${id}Title`;

  return (
    <section className={styles.lane} data-state={status} data-rarity={rarity} data-disabled={disabled} aria-labelledby={titleId}>
      <div className={styles.band}>
        <div className={styles.reel} aria-hidden="true">
          {/* Posisi dihitung CSS dari indeks: tanpa mengukur DOM, aman saat resize */}
          <div
            className={styles.track}
            style={{ "--at": reel.at, "--from": reel.from } as CSSProperties}
            onAnimationEnd={handleLanded}
          >
            {/* Strip acak dibuat di client agar tidak terjadi hydration mismatch */}
            {isClient &&
              reel.cards.map(({ id: cardId, item }, i) => (
                <div
                  key={cardId}
                  className={styles.slot}
                  data-rarity={item.rarity}
                  data-winner={done && i === reel.at}
                >
                  {renderCard(item)}
                </div>
              ))}
          </div>
        </div>
        <span className={styles.marker} aria-hidden="true" />
      </div>

      <div className={wide ? `${styles.plate} ${styles.wide}` : styles.plate}>
        {rarity && <span className={`${styles.tag} ${styles.reveal}`}>{RARITIES[rarity].label}</span>}
        <h2 id={titleId}>{title}</h2>
        {renderExtra?.(winner)}

        {/* Elemen aria-live tetap terpasang; isinya di-remount untuk animasi */}
        <p className={winner ? styles.result : `${styles.result} ${styles.empty}`} aria-live="polite">
          {winner ? (
            <span key={winner.name} className={styles.reveal}>
              {winner.name}
            </span>
          ) : (
            emptyResult
          )}
        </p>
        <p key={winner?.name} className={winner ? `${styles.hint} ${styles.reveal}` : styles.hint}>
          {winner ? hint(winner) : emptyHint}
        </p>

        <div className={styles.foot}>
          {/* aria-disabled (bukan disabled) agar fokus keyboard tetap di tombol */}
          <button className={styles.button} type="button" onClick={roll} aria-disabled={busy || disabled}>
            Roll
          </button>
          <p className={styles.last}>{!disabled && last && `Last time: ${last}`}</p>
        </div>
      </div>
    </section>
  );
}
