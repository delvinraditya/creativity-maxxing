import type { Metadata, Viewport } from "next";
import { Courier_Prime, DM_Sans, Inter, Karla, Nunito_Sans, Playfair_Display, Space_Grotesk, Unbounded } from "next/font/google";
import "./globals.css";

const unbounded = Unbounded({ subsets: ["latin"], weight: ["500", "700", "800"], variable: "--font-unbounded" });
const nunito = Nunito_Sans({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-nunito" });

// Font tema lain: preload: false, baru diunduh saat profesinya dipilih
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", preload: false });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", preload: false });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", preload: false });
const dm = DM_Sans({ subsets: ["latin"], variable: "--font-dm", preload: false });
const courier = Courier_Prime({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-courier", preload: false });
const karla = Karla({ subsets: ["latin"], variable: "--font-karla", preload: false });

const fontVariables = [unbounded, nunito, playfair, inter, space, dm, courier, karla]
  .map((font) => font.variable)
  .join(" ");

export const metadata: Metadata = { title: "Creativity Maxxing" };
export const viewport: Viewport = { themeColor: "#0D3A5C", viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
