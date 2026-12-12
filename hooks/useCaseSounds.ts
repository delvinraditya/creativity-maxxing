import { useCallback, useRef } from "react";

function restart(audio: HTMLAudioElement | null, volume: number) {
  if (!audio) return;
  audio.volume = volume;
  audio.currentTime = 0;
  audio.play().catch(() => {}); // autoplay diblokir browser: abaikan
}

/** Ref untuk dua elemen <audio> plus aksi tick/land. */
export function useCaseSounds() {
  const tickRef = useRef<HTMLAudioElement>(null);
  const landRef = useRef<HTMLAudioElement>(null);

  const playTick = useCallback(() => {
    landRef.current?.pause();
    restart(tickRef.current, 0.5);
  }, []);

  const playLand = useCallback(() => {
    tickRef.current?.pause(); // potong tick yang masih berbunyi
    restart(landRef.current, 0.7);
  }, []);

  return { tickRef, landRef, playTick, playLand };
}
