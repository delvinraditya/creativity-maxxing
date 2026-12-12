import Image from "next/image";
import ProfessionLabel from "@/components/ProfessionLabel";
import Randomizer from "@/components/Randomizer";
import styles from "./page.module.css";

// Server Component: hanya <Randomizer /> yang mengirim JavaScript interaktif.
export default function Page() {
  return (
    <>
      <div className={styles.backdrop}>
        <Image
          src="/images/Cs2_italy.webp"
          alt=""
          fill
          sizes="100vw"
          preload
          className={styles.backdropImage}
        />
      </div>

      <header className={styles.top}>
        <h1>Creativity Maxxing</h1>
        <ProfessionLabel className={styles.subtitle} />
      </header>

      <Randomizer />

      <footer className={styles.footer}>
        <p>V 0.3.0</p>
      </footer>
      <noscript>
        <p className={styles.noscript}>This page needs JavaScript to roll.</p>
      </noscript>
    </>
  );
}
