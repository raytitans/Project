// Design tokens: gaya "Midnight Gold" (design_4.md).
// Turunan dari design.md ("Midnight Electric"): key Palette sama, `blue*` = warna aksen (emas).
import "@fontsource/poppins/800.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import type React from "react";
import { Palette } from "../design/tokens";

export const NAVY_GOLD: Palette = {
  black: "#0D1B2A", // background terdalam, vignette
  navy900: "#021D3C", // background utama (brand)
  navy800: "#0A2647",
  navy700: "#1B365D", // sinar diagonal, kartu kaca
  navy600: "#1F2A44",
  blue: "#CB9A34", // aksen emas (brand)
  blueBright: "#E6C17A", // champagne gold
  blueHighlight: "#F3DFA8", // rim light, stabilo
  blueDeep: "#1B365D", // glow navy
  blueGlow: "#8A6418", // emas gelap untuk gradasi
  white: "#FAFAF5", // krem brand
  gray: "#A8B0BE",
  glassStroke: "rgba(243,223,168,0.85)",
  glassFill: "rgba(2,22,46,0.72)",
  grid: "rgba(243,223,168,0.06)",
};

export const PAPER = {
  ivory: "#F5EBDD",
  beige: "#E8DCC8",
  ink: "#0D1B2A",
  inkSoft: "rgba(13,27,42,0.62)",
};

export const SANS = "Poppins, sans-serif";
export const SERIF = "'Instrument Serif', serif";

/** gradasi emas foil untuk angka hero dan garis */
export const FOIL = "linear-gradient(180deg, #F3DFA8 0%, #E6C17A 30%, #CB9A34 62%, #8A6418 100%)";

/** teks bergradasi emas */
export const foilText = (extra: React.CSSProperties = {}): React.CSSProperties => ({
  background: FOIL,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
  ...extra,
});

export const WATERMARK = "Raymon · 0812 8909 0202";
export const DISCLAIMER = [
  "Ilustrasi usia 40 tahun. Bukan penawaran resmi.",
  "Nilai aktual sesuai ketentuan polis.",
];

/** area aman (design_4.md bagian 6) */
export const SAFE = { top: 230, bottom: 1500, right: 960 } as const;
