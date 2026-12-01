import { Easing } from "remotion";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/700.css";

export const VIDEO = { width: 1080, height: 1920, fps: 30 } as const;

export const MONO = {
  paper: "#FEFCF6",
  paperShade: "#FAF8F2",
  grid: "rgba(40,36,30,0.14)",
  ink: "#141311",
  inkSoft: "#2B2926",
  petal: "#2F2F2F",
  petalRim: "#5A5856",
  gray900: "#3D3B39",
  gray700: "#5F5E5C",
  gray600: "#707070",
  gray400: "#9B9B99",
  gray300: "#B5B3B1",
  arc: "#D9D8D5",
  shadow: "rgba(20,18,16,0.28)",
  // outro
  maroon: "#885F5A",
  coral: "#F09C82",
  peach: "#FDB18E",
  amber: "#97592D",
  amberDeep: "#593B27",
  outroBg: "#1E1E1E",
  outroBgDeep: "#1A1A1A",
  white: "#FFFFFF",
};

export const GRAD = {
  ghost: "linear-gradient(180deg, #5F5E5C 0%, #9B9B99 100%)",
  number: "linear-gradient(90deg, #2E2C2A 0%, #B5B3B1 100%)",
};

export const FONT = "Montserrat, sans-serif";

export const EASE = {
  enter: Easing.bezier(0.22, 1, 0.36, 1),
  exit: Easing.bezier(0.64, 0, 0.78, 0),
  slide: Easing.bezier(0.16, 1, 0.3, 1),
  count: Easing.bezier(0.33, 1, 0.68, 1),
};

export const T = {
  wordIn: 9,
  wordOut: 5,
  wordGap: 10,
  objIn: 15,
  objOut: 5,
  gap: 2,
  counter: 45,
  petalSpeed: 0.33,
};
