import React, { CSSProperties, ReactNode } from "react";
import {
  AbsoluteFill, Audio, Img, Sequence, interpolate, interpolateColors, staticFile, useCurrentFrame,
} from "remotion";
import { EASE, FONT, GRAD, MONO, T } from "./tokens";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* ---------- Background: kertas + sinar + grid + bunga + logo ---------- */

const PETAL =
  "M0 0 C 20 -40, 120 -75, 175 -38 C 215 -10, 200 45, 150 55 C 95 66, 35 35, 0 0 Z";

const Flower: React.FC<{ x: number; y: number; rot: number; scale?: number }> = ({ x, y, rot, scale = 1.55 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${rot})`}>
    {[0, 90, 180, 270].map((a) => (
      <path key={a} d={PETAL} transform={`rotate(${a})`} fill="url(#d3petal)"
        stroke={MONO.petalRim} strokeOpacity={0.45} strokeWidth={1.5} />
    ))}
  </g>
);

export const Petals: React.FC<{ tint?: string }> = ({ tint }) => {
  const f = useCurrentFrame();
  const rot = f * T.petalSpeed;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <radialGradient id="d3petal" cx="35%" cy="40%" r="75%">
          <stop offset="0%" stopColor={tint ?? MONO.petal} />
          <stop offset="85%" stopColor={tint ?? MONO.petal} />
          <stop offset="100%" stopColor={tint ?? "#3C3B3A"} />
        </radialGradient>
      </defs>
      <Flower x={-8} y={-8} rot={rot} />
      <Flower x={1088} y={1928} rot={rot + 45} />
    </svg>
  );
};

export const DashedGrid: React.FC<{ cell?: number; cy?: string }> = ({ cell = 142, cy = "48%" }) => {
  const mask = `radial-gradient(ellipse 45% 30% at 50% ${cy}, #000 30%, transparent 100%)`;
  return (
    <svg width={1080} height={1920}
      style={{ position: "absolute", inset: 0, WebkitMaskImage: mask, maskImage: mask }}>
      <defs>
        <pattern id="d3grid" width={cell} height={cell} patternUnits="userSpaceOnUse" x={540 % cell}>
          <path d={`M 0 0 L 0 ${cell} M 0 0 L ${cell} 0`} stroke={MONO.grid}
            strokeWidth={2} strokeDasharray="10 10" fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#d3grid)" />
    </svg>
  );
};

export const PaperBackground: React.FC<{
  children?: ReactNode;
  logo?: string | ReactNode; // path gambar di public/ (mis. "logo.png") atau elemen JSX
  showGrid?: boolean;
  petalTint?: string;
}> = ({ children, logo, showGrid = true, petalTint }) => {
  const f = useCurrentFrame();
  const d = (f * 0.3) % 700; // pita cahaya bergeser sangat pelan
  return (
    <AbsoluteFill style={{ backgroundColor: MONO.paper, fontFamily: FONT }}>
      <AbsoluteFill
        style={{
          background: `repeating-linear-gradient(40deg, ${MONO.paper} ${d}px, ${MONO.paperShade} ${d + 350}px, ${MONO.paper} ${d + 700}px)`,
        }}
      />
      {showGrid && <DashedGrid />}
      <Petals tint={petalTint} />
      {typeof logo === "string" ? (
        <Img src={staticFile(logo)}
          style={{ position: "absolute", top: 110, left: 390, width: 300 }} />
      ) : logo ? (
        <div style={{ position: "absolute", top: 110, width: "100%", display: "flex", justifyContent: "center" }}>
          {logo}
        </div>
      ) : null}
      {children}
    </AbsoluteFill>
  );
};

/* ---------- Teks: kata per kata dengan blur-in ---------- */

export type Variant = "label" | "mid" | "key" | "ghost" | "hero" | "heroGhost" | "phrase" | "phraseBold";
export type W = { t: string; v: Variant; at: number };

const gradText = (g: string): CSSProperties => ({
  backgroundImage: g, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
});

export const VARIANT: Record<Variant, CSSProperties> = {
  label: { fontSize: 44, fontWeight: 500, color: MONO.inkSoft, letterSpacing: "-0.01em" },
  mid: { fontSize: 64, fontWeight: 500, color: MONO.ink, letterSpacing: "-0.01em" },
  key: { fontSize: 112, fontWeight: 700, color: MONO.ink, letterSpacing: "-0.02em" },
  ghost: { fontSize: 112, fontWeight: 700, letterSpacing: "-0.02em", ...gradText(GRAD.ghost) },
  hero: { fontSize: 150, fontWeight: 700, color: MONO.ink, letterSpacing: "-0.02em" },
  heroGhost: { fontSize: 150, fontWeight: 700, letterSpacing: "-0.02em", ...gradText(GRAD.ghost) },
  phrase: { fontSize: 56, fontWeight: 500, color: MONO.ink },
  phraseBold: { fontSize: 56, fontWeight: 700, color: MONO.ink },
};

/** Animasi masuk/keluar standar (blur dissolve). Dipakai teks dan objek. */
export const useBlurInOut = (at: number, exitAt?: number, inDur = T.wordIn, outDur = T.wordOut) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + inDur], [0, 1], { ...clamp, easing: EASE.enter });
  const q = exitAt === undefined ? 0
    : interpolate(f, [exitAt, exitAt + outDur], [0, 1], { ...clamp, easing: EASE.exit });
  return {
    p, q,
    opacity: p * (1 - q),
    blur: (1 - p) * 14 + q * 18,
    scale: (1.06 - 0.06 * p) * (1 + 0.04 * q),
  };
};

export const Word: React.FC<{ w: W; exitAt?: number }> = ({ w, exitAt }) => {
  const a = useBlurInOut(w.at, exitAt);
  return (
    <span style={{
      display: "inline-block", opacity: a.opacity, filter: `blur(${a.blur}px)`,
      transform: `scale(${a.scale})`, lineHeight: 0.95, whiteSpace: "pre",
      marginInline: "0.12em", // spasi antar-kata, ikut ukuran font kata itu sendiri
      ...VARIANT[w.v],
    }}>
      {w.t}
    </span>
  );
};

/**
 * Buat daftar kata. Spasi memisah kata, "~" = spasi di dalam 1 kata.
 * line("They never", 0, "label")  → 2 kata, muncul di frame 0 dan 10.
 * line("Nothing~happens", 30, "key") → 1 blok.
 * Untuk sinkron VO, berikan array frame: line("Build the", [42, 50], ...).
 */
export const line = (text: string, at: number | number[], v: Variant, gap = T.wordGap): W[] =>
  text.split(" ").map((t, i) => ({
    t: t.replace(/~/g, " "),
    v,
    at: Array.isArray(at) ? at[Math.min(i, at.length - 1)] : at + i * gap,
  }));

export const Headline: React.FC<{
  lines: W[][];
  exitAt?: number;
  top?: number; // px dari atas; undefined = tengah layar
  align?: "center" | "flex-start";
  style?: CSSProperties;
}> = ({ lines, exitAt, top, align = "center", style }) => (
  <AbsoluteFill style={{
    justifyContent: top === undefined ? "center" : "flex-start",
    alignItems: "center", paddingTop: top, ...style,
  }}>
    <div style={{ display: "flex", flexDirection: "column", alignItems: align, gap: 6 }}>
      {lines.map((ws, i) => (
        <div key={i} style={{ display: "flex", alignItems: "baseline" }}>
          {ws.map((w, j) => <Word key={j} w={w} exitAt={exitAt} />)}
        </div>
      ))}
    </div>
  </AbsoluteFill>
);

/* ---------- Counter (hook "10,000k" / views) ---------- */

export const Counter: React.FC<{
  from: number; to: number; at?: number; dur?: number; exitAt?: number;
  prefix?: string; suffix?: string; size?: number; linear?: boolean; gradient?: boolean;
}> = ({ from, to, at = 0, dur = T.counter, exitAt, prefix = "", suffix = "", size = 150, linear, gradient = true }) => {
  const f = useCurrentFrame();
  const a = useBlurInOut(at, exitAt, 12);
  const v = interpolate(f, [at, at + dur], [from, to], { ...clamp, easing: linear ? undefined : EASE.count });
  const pop = interpolate(f, [at, at + 12], [1.15, 1], { ...clamp, easing: EASE.enter });
  return (
    <span style={{
      display: "inline-block", fontSize: size, fontWeight: 700, letterSpacing: "-0.03em",
      fontVariantNumeric: "tabular-nums", opacity: a.opacity, filter: `blur(${a.blur}px)`,
      transform: `scale(${pop * (1 + 0.04 * a.q)})`,
      ...(gradient ? gradText(GRAD.number) : { color: MONO.ink }),
    }}>
      {prefix}{Math.round(v).toLocaleString("en-US")}{suffix}
    </span>
  );
};

/* ---------- Objek / gambar masuk ---------- */

export type Enter = "fade" | "left" | "right" | "up" | "down" | "white" | "zoom";

export const MediaIn: React.FC<{
  src?: string; // file di public/ (otomatis grayscale)
  children?: ReactNode;
  at?: number; exitAt?: number; enter?: Enter;
  x?: number; y?: number; width?: number; // posisi pusat & lebar (px)
  dof?: number; // blur permanen untuk objek depan (px)
  push?: boolean; // micro push-in 1,00 → 1,03
  shadow?: boolean;
  style?: CSSProperties;
}> = ({ src, children, at = 0, exitAt, enter = "fade", x = 540, y = 1150, width = 760,
        dof = 0, push = true, shadow = true, style }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + T.objIn], [0, 1], { ...clamp, easing: EASE.slide });
  const a = useBlurInOut(at, exitAt, T.objIn, T.objOut);
  const dist = { left: [-600, 0], right: [600, 0], up: [0, 450], down: [0, -450] } as const;
  const [dx, dy] = enter in dist ? dist[enter as keyof typeof dist] : [0, 0];
  const isSlide = enter in dist;
  const pushS = push ? interpolate(f, [at, at + 90], [1, 1.03], clamp) : 1;
  const zoomS = enter === "zoom" ? 1.15 - 0.15 * p : 1;
  const white = enter === "white" ? 1 - p : 0;
  const blur = (isSlide ? (1 - p) * 16 : a.blur) + a.q * 18 + dof;
  const opacity = enter === "white" ? Math.max(0.3, p) * (1 - a.q) : isSlide ? Math.min(1, p * 2) * (1 - a.q) : a.opacity;
  const filters = [
    "grayscale(1)",
    `blur(${blur}px)`,
    white > 0 ? `brightness(${1 + 0.9 * white}) contrast(${1 - 0.4 * white})` : "",
    shadow ? `drop-shadow(0 40px 50px ${MONO.shadow})` : "",
  ].join(" ");
  return (
    <div style={{
      position: "absolute", left: x - width / 2, top: y, width,
      transform: `translate(${dx * (1 - p)}px, ${dy * (1 - p)}px) translateY(-50%) scale(${pushS * zoomS * (isSlide ? 1 : a.scale)})`,
      opacity, filter: filters, ...style,
    }}>
      {src ? <Img src={staticFile(src)} style={{ width: "100%" }} /> : children}
    </div>
  );
};

/* ---------- Transisi outro: tint → flash putih ---------- */

/** Taruh di atas scene terakhir. Mulai `at` ±10 frame sebelum scene berakhir. */
export const TintFlash: React.FC<{ at: number; to?: string }> = ({ at, to = MONO.coral }) => {
  const f = useCurrentFrame() - at;
  if (f < 0) return null;
  // mix-blend "screen": hitam → warna overlay, krem tetap terang. Di frame 9 overlay putih = flash.
  const bg = interpolateColors(f, [0, 4, 6, 8, 9], ["#000000", "#5A2A20", to, MONO.peach, "#FFFFFF"]);
  return <AbsoluteFill style={{ backgroundColor: bg, mixBlendMode: "screen" }} />;
};

/* ---------- Outro gelap: denyut oranye + logo slice reveal ---------- */

export const Outro: React.FC<{
  logo: ReactNode; tagline?: string; url?: string; accent?: string;
}> = ({ logo, tagline, url, accent = MONO.amber }) => {
  const f = useCurrentFrame();
  const pulse = interpolate(f, [0, 2, 5, 7, 9, 10], [0, 0.25, 1, 0.8, 0.2, 0], clamp);
  const reveal = interpolate(f, [1, 11], [0, 100], { ...clamp, easing: EASE.slide });
  const jitter = f < 10 ? [((f * 37) % 7) - 3, ((f * 53) % 9) - 4, ((f * 71) % 5) - 2] : [0, 0, 0];
  const late = interpolate(f, [10, 22], [0, 1], { ...clamp, easing: EASE.enter });
  return (
    <AbsoluteFill style={{ backgroundColor: MONO.outroBg, fontFamily: FONT, alignItems: "center", justifyContent: "center" }}>
      <AbsoluteFill style={{
        background: `repeating-radial-gradient(circle at 50% 35%, ${MONO.outroBg} 0 90px, ${MONO.outroBgDeep} 90px 180px)`,
        opacity: 0.6, filter: "blur(18px)",
      }} />
      <AbsoluteFill style={{ background: `radial-gradient(circle at 40% 55%, ${accent}, ${MONO.amberDeep} 60%, ${MONO.outroBg})`, opacity: pulse }} />
      <div style={{ position: "relative", clipPath: `inset(0 ${100 - reveal}% 0 0)` }}>
        {jitter.map((j, k) => (
          <div key={k} style={{
            position: k === 0 ? "relative" : "absolute", inset: 0,
            clipPath: `inset(${k * 33}% 0 ${100 - (k + 1) * 33.4}% 0)`, transform: `translateX(${j * 6}px)`,
          }}>{logo}</div>
        ))}
      </div>
      {tagline && <div style={{ marginTop: 18, fontSize: 38, fontWeight: 500, color: "#CFCFCF", opacity: late }}>{tagline}</div>}
      {url && <div style={{ position: "absolute", bottom: 90, fontSize: 30, fontWeight: 500, color: "#9A9A9A", opacity: late }}>{url}</div>}
    </AbsoluteFill>
  );
};

/* ---------- SFX ---------- */

export const Sfx: React.FC<{ at: number; src: string; volume?: number }> = ({ at, src, volume = 0.3 }) => (
  <Sequence from={Math.max(0, at)} layout="none">
    <Audio src={staticFile(src)} volume={volume} />
  </Sequence>
);
