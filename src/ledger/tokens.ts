// Design tokens "Ledger Green" (design_2.md). Kanvas 1080x1920 @ 30fps.
// Font dimuat dari @fontsource (lokal, aman di-render offline), setara dengan
// @remotion/google-fonts yang disebut di design_2.md.
import { Easing } from "remotion";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/800.css";
import "@fontsource/instrument-serif/400-italic.css";

export const SANS = "Inter, sans-serif";
export const SERIF = "'Instrument Serif', serif";

export const THEME = {
  dark: {
    bg: "#000000", surface: "#0B0D0D", chip: "#191E1D", border: "#2E2E2E",
    text: "#FFFFFF", muted: "#B3B6B6", faint: "#8C8F8F", serif: "#5CC794",
    glow: "#338B47", glowMid: "#13431F", divider: "#232727",
  },
  light: {
    bg: "#F7F8FD", bgTop: "#FAF9FC", bgBottom: "#F2F3F8", surface: "#FDFDFD",
    chip: "#EEF0F3", border: "#E4E5E8", text: "#060708", muted: "#515655",
    faint: "#9A9EA3", serif: "#3BAD7E", divider: "#E4E5E8",
  },
} as const;
export type ThemeName = keyof typeof THEME;

export const ACCENT = {
  green: "#42C28E", greenGlow: "#52BF91", greenLine: "#5CC295", check: "#25C58C",
  cardFrom: "#4DCE9D", cardTo: "#17A96F", stamp: "#21AB5F",
  coral: "#C9817D", red: "#DB7166", navy: "#1E3458", tape: "#F2C230",
  lamp: "#FEF9E3", cone: "#8A857E", pedestal: "#282722",
};

export const EASE = {
  out: Easing.bezier(0.22, 1, 0.36, 1),
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  linear: Easing.linear,
};
export const SPRING = {
  stamp: { damping: 11, stiffness: 220, mass: 0.7 },
  card: { damping: 18, stiffness: 140, mass: 1 },
};
export const TIMING = {
  dissolve: 10, // frame transisi blur antar-segmen
  flash: 14, // frame fade flash putih
  blurIn: 14, // frame objek muncul dari blur
  charsPerFrame: 1, // kecepatan ketik
  serifDelay: 6, // subjudul mulai diketik sekian frame setelah judul
  rowGap: 24, // jeda antar baris checklist
};
