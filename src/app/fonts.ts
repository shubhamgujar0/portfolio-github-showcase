import {
  Space_Grotesk,
  Plus_Jakarta_Sans,
  Anton,
  Syne,
  Cormorant_Garamond,
  Sora,
  JetBrains_Mono,
  Unbounded,
  Manrope,
} from "next/font/google";

export const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--next-font-space-grotesk",
  display: "swap",
});

export const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--next-font-plus-jakarta",
  display: "swap",
});

export const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--next-font-anton",
  display: "swap",
});

export const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--next-font-syne",
  display: "swap",
});

export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["italic"],
  variable: "--next-font-cormorant",
  display: "swap",
});

export const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--next-font-sora",
  display: "swap",
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--next-font-jetbrains-mono",
  display: "swap",
});

export const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--next-font-unbounded",
  display: "swap",
});

export const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--next-font-manrope",
  display: "swap",
});
