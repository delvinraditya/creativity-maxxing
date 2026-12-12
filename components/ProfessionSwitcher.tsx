"use client";

import { useProfession } from "@/hooks/useProfession";
import { PROFESSIONS } from "@/lib/data";
import styles from "./ProfessionSwitcher.module.css";

/** Floating card berisi dropdown profesi. Dikunci saat reel berputar. */
export default function ProfessionSwitcher({ disabled }: { disabled: boolean }) {
  const [profession, setProfession] = useProfession();

  return (
    <div className={styles.card}>
      <label className={styles.label} htmlFor="profession">
        Switch profession
      </label>
      <select
        id="profession"
        className={styles.select}
        value={profession.id}
        onChange={(event) => setProfession(event.target.value)}
        disabled={disabled}
      >
        {PROFESSIONS.map(({ id, label }) => (
          <option key={id} value={id}>
            {label}
          </option>
        ))}
      </select>
    </div>
  );
}
