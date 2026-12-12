import { PROFESSIONS } from "@/lib/data";
import { useStoredValue } from "./useStoredValue";

/** Profesi aktif, tersimpan di localStorage dan dibagi ke semua komponen. */
export function useProfession() {
  const [stored, setProfession] = useStoredValue("profession");
  const profession = PROFESSIONS.find((p) => p.id === stored) ?? PROFESSIONS[0];
  return [profession, setProfession] as const;
}
