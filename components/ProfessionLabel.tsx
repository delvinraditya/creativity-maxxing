"use client";

import { useProfession } from "@/hooks/useProfession";

/** Label profesi aktif. data-profession juga menyalakan tema di globals.css. */
export default function ProfessionLabel({ className }: { className?: string }) {
  const [{ id, label }] = useProfession();

  return (
    <p key={id} className={className} data-profession={id}>
      Profession: {label}
    </p>
  );
}
