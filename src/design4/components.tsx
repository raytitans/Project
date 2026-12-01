// Komponen gaya "Midnight Gold" (design_4.md). Memakai Scene/Caption/GlassCard dari src/design.
import React from "react";
import { AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { EASE, SPRING } from "../design/tokens";
import { DISCLAIMER, FOIL, NAVY_GOLD as C, PAPER, SANS, SERIF, WATERMARK, foilText } from "./tokens";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const useSpring = (f0: number, cfg: { damping: number; stiffness: number; mass: number } = SPRING.soft) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - f0, fps, config: cfg });
};

/* ------------------------------------------------------------------ */
/* Background: navy + sinar emas redup + kilau satin + grain + vignette */
/* ------------------------------------------------------------------ */
export const Background4: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 1860], [0, -420]);
  const satin = interpolate(frame, [0, 1860], [-30, 130]);
  const streak = (left: number, width: number, opacity: number) => (
    <div
      style={{
        position: "absolute",
        top: -700,
        left: left + drift,
        width,
        height: 3400,
        transform: "rotate(28deg)",
        background: `linear-gradient(90deg, transparent, ${C.blueBright}, transparent)`,
        opacity,
        filter: "blur(70px)",
      }}
    />
  );
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 50% 32%, ${C.navy800} 0%, ${C.navy900} 48%, ${C.black} 100%)`,
        overflow: "hidden",
      }}
    >
      {streak(-60, 240, 0.07)}
      {streak(700, 160, 0.05)}
      {streak(1300, 300, 0.07)}
      {/* kilau satin yang bergeser pelan */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(115deg, transparent ${satin - 25}%, rgba(243,223,168,0.05) ${satin}%, transparent ${satin + 25}%)`,
        }}
      />
      {/* grain halus */}
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0, opacity: 0.06, mixBlendMode: "screen" }}>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={3} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="1080" height="1920" filter="url(#grain)" />
      </svg>
      <AbsoluteFill
        style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 40%, rgba(5,12,22,0.85) 100%)" }}
      />
      {children}
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Bingkai emas tipis dengan ornamen di tengah atas/bawah (Ref 2)       */
/* ------------------------------------------------------------------ */
export const GoldFrame: React.FC = () => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [0, 24], [0, 1], { ...clamp, easing: EASE.out });
  const breathe = 0.42 + 0.1 * Math.sin(frame / 30);
  const inset = 40;
  const W = 1080 - inset * 2;
  const H = 1920 - inset * 2;
  const gap = 150;
  const line = (style: React.CSSProperties) => (
    <div style={{ position: "absolute", background: C.blue, ...style }} />
  );
  const seg = ((W - gap) / 2) * draw;
  const ornament = (top: number) => (
    <div style={{ position: "absolute", top: top - 9, left: 540 - 60, width: 120, height: 18, opacity: draw }}>
      <div style={{ position: "absolute", left: 0, top: 8, width: 44, height: 2, background: C.blue }} />
      <div style={{ position: "absolute", right: 0, top: 8, width: 44, height: 2, background: C.blue }} />
      <div
        style={{
          position: "absolute",
          left: 51,
          top: 0,
          width: 18,
          height: 18,
          transform: "rotate(45deg) scale(0.75)",
          border: `2px solid ${C.blue}`,
        }}
      />
    </div>
  );
  return (
    <AbsoluteFill style={{ opacity: breathe, pointerEvents: "none" }}>
      {/* atas & bawah: dua segmen dari tengah ke tepi */}
      {line({ top: inset, left: 540 - gap / 2 - seg, width: seg, height: 2 })}
      {line({ top: inset, left: 540 + gap / 2, width: seg, height: 2 })}
      {line({ top: inset + H, left: 540 - gap / 2 - seg, width: seg, height: 2 })}
      {line({ top: inset + H, left: 540 + gap / 2, width: seg, height: 2 })}
      {/* kiri & kanan */}
      {line({ top: inset, left: inset, width: 2, height: H * draw })}
      {line({ top: inset + H - H * draw, left: inset + W, width: 2, height: H * draw })}
      {ornament(inset)}
      {ornament(inset + H)}
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Watermark: satu bergerak melintasi tengah, satu tetap di atas        */
/* ------------------------------------------------------------------ */
export const Watermark: React.FC = () => {
  const frame = useCurrentFrame();
  const x = 540 + 250 * Math.sin((2 * Math.PI * frame) / 610);
  const y = 960 + 430 * Math.sin((2 * Math.PI * frame) / 830 + 0.9);
  const rot = -14 + 4 * Math.sin(frame / 90);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          transform: `translate(-50%, -50%) rotate(${rot}deg)`,
          fontFamily: SANS,
          fontWeight: 600,
          fontSize: 32,
          letterSpacing: "0.05em",
          whiteSpace: "nowrap",
          color: "rgba(250,250,245,0.2)",
          textShadow: "0 0 2px rgba(0,0,0,0.25)",
        }}
      >
        {WATERMARK}
      </div>
      <div
        style={{
          position: "absolute",
          top: 236,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: SANS,
          fontWeight: 600,
          fontSize: 24,
          letterSpacing: "0.18em",
          color: "rgba(230,193,122,0.5)",
        }}
      >
        {WATERMARK.toUpperCase()}
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Titik halftone emas di pojok (Ref 1)                                  */
/* ------------------------------------------------------------------ */
export const Halftone: React.FC<{ opacity: number }> = ({ opacity }) => {
  const patch = (pos: React.CSSProperties, at: string) => (
    <div
      style={{
        position: "absolute",
        width: 560,
        height: 560,
        backgroundImage: `radial-gradient(circle, ${C.blueBright} 2.6px, transparent 3px)`,
        backgroundSize: "22px 22px",
        WebkitMaskImage: `radial-gradient(circle at ${at}, black 0%, transparent 68%)`,
        maskImage: `radial-gradient(circle at ${at}, black 0%, transparent 68%)`,
        ...pos,
      }}
    />
  );
  return (
    <AbsoluteFill style={{ opacity, pointerEvents: "none" }}>
      {patch({ right: 0, bottom: 0 }, "100% 100%")}
      {patch({ left: 0, top: 0 }, "0% 0%")}
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Kicker: label kecil emas dengan garis di kiri-kanan                  */
/* ------------------------------------------------------------------ */
export const Kicker: React.FC<{ f0: number; children: React.ReactNode; color?: string }> = ({
  f0,
  children,
  color = C.blueBright,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [f0, f0 + 14], [0, 1], { ...clamp, easing: EASE.out });
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 22, opacity: p }}>
      <div style={{ width: 70 * p, height: 2, background: color }} />
      <div
        style={{
          fontFamily: SANS,
          fontWeight: 600,
          fontSize: 28,
          letterSpacing: "0.3em",
          color,
          whiteSpace: "nowrap",
        }}
      >
        {children}
      </div>
      <div style={{ width: 70 * p, height: 2, background: color }} />
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Kartu berita ivory dengan stabilo emas dan label sumber              */
/* ------------------------------------------------------------------ */
export const NewsCard: React.FC<{
  f0: number;
  /** frame saat kartu-kartu berikutnya masuk (membuat kartu ini mundur ke belakang) */
  later: number[];
  label: string;
  pre?: string;
  stat: React.ReactNode;
  statSize?: number;
  headline: string;
  source: string;
  rotate: number;
  from: "left" | "right";
}> = ({ f0, later, label, pre, stat, statSize = 210, headline, source, rotate, from }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inP = spring({ frame: frame - f0, fps, config: { damping: 16, stiffness: 120, mass: 0.9 } });
  const depth = later.reduce((acc, f) => acc + spring({ frame: frame - f, fps, config: SPRING.soft }), 0);
  const k = from === "left" ? -1 : 1;
  const mark = interpolate(frame, [f0 + 26, f0 + 38], [0, 1], { ...clamp, easing: EASE.out });
  const textP = (d: number) => interpolate(frame, [f0 + d, f0 + d + 10], [0, 1], { ...clamp, easing: EASE.out });
  if (frame < f0 - 1) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 540 - 430,
        top: 560,
        width: 860,
        transformOrigin: "50% 0%",
        transform: `translateX(${k * (1 - inP) * 1150}px) translateY(${-depth * 62}px) rotate(${rotate + k * (1 - inP) * 14}deg) scale(${1 - depth * 0.07})`,
        filter: `brightness(${1 - Math.min(depth, 3) * 0.17})`,
        opacity: Math.max(0, 1 - Math.max(0, depth - 2.2) * 2),
      }}
    >
      <div
        style={{
          background: `linear-gradient(170deg, ${PAPER.ivory} 0%, ${PAPER.beige} 100%)`,
          borderRadius: 22,
          padding: "50px 60px 44px",
          boxShadow: "0 50px 90px rgba(0,0,0,0.5), 0 0 0 1px rgba(203,154,52,0.35) inset",
          fontFamily: SANS,
          color: PAPER.ink,
        }}
      >
        {/* masthead */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
          <div
            style={{
              background: PAPER.ink,
              color: C.blueBright,
              fontWeight: 700,
              fontSize: 24,
              letterSpacing: "0.16em",
              padding: "8px 18px",
              borderRadius: 8,
            }}
          >
            {label}
          </div>
          <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 34, color: PAPER.inkSoft }}>
            Generasi Sandwich
          </div>
        </div>
        <div style={{ height: 3, background: PAPER.ink, opacity: 0.85 }} />
        <div style={{ height: 1, background: PAPER.ink, opacity: 0.4, marginTop: 5 }} />
        {/* angka besar + stabilo */}
        <div style={{ marginTop: 26, opacity: textP(6) }}>
          {pre && <div style={{ fontWeight: 700, fontSize: 46, lineHeight: 1, marginBottom: -6 }}>{pre}</div>}
          <div style={{ position: "relative", display: "inline-block" }}>
            <div
              style={{
                position: "absolute",
                left: -14,
                bottom: "14%",
                height: "40%",
                width: `calc(${mark * 100}% + 28px)`,
                background: C.blueBright,
                opacity: 0.85,
                transform: "skewX(-8deg) rotate(-1.5deg)",
                borderRadius: 6,
              }}
            />
            <div
              style={{
                position: "relative",
                fontWeight: 800,
                fontSize: statSize,
                lineHeight: 1.02,
                letterSpacing: "-0.03em",
                fontVariantNumeric: "tabular-nums",
                whiteSpace: "nowrap",
              }}
            >
              {stat}
            </div>
          </div>
        </div>
        <div
          style={{
            fontWeight: 700,
            fontSize: 54,
            lineHeight: 1.14,
            marginTop: 10,
            opacity: textP(14),
            transform: `translateY(${(1 - textP(14)) * 20}px)`,
          }}
        >
          {headline}
        </div>
        <div style={{ height: 1, background: PAPER.ink, opacity: 0.25, margin: "30px 0 18px" }} />
        <div
          style={{
            fontWeight: 600,
            fontSize: 23,
            letterSpacing: "0.07em",
            color: PAPER.inkSoft,
            textTransform: "uppercase",
            opacity: textP(22),
          }}
        >
          Sumber: {source}
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Ikon sederhana (SVG)                                                  */
/* ------------------------------------------------------------------ */
export const PersonIcon: React.FC<{ size?: number; color?: string }> = ({ size = 60, color = PAPER.ink }) => (
  <svg width={size} height={size} viewBox="0 0 60 60">
    <circle cx="30" cy="17" r="11" fill={color} />
    <path d="M8 58 C8 40 18 32 30 32 C42 32 52 40 52 58 Z" fill={color} />
  </svg>
);

export const ShieldIcon: React.FC<{ size?: number }> = ({ size = 110 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <defs>
      <linearGradient id="foilS" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#F3DFA8" />
        <stop offset="0.6" stopColor="#CB9A34" />
        <stop offset="1" stopColor="#8A6418" />
      </linearGradient>
    </defs>
    <path d="M50 6 L88 20 V48 C88 72 70 88 50 96 C30 88 12 72 12 48 V20 Z" stroke="url(#foilS)" strokeWidth="6" />
    <path d="M32 50 L45 63 L70 37" stroke="url(#foilS)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CoinsIcon: React.FC<{ size?: number }> = ({ size = 110 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <defs>
      <linearGradient id="foilC" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#F3DFA8" />
        <stop offset="0.6" stopColor="#CB9A34" />
        <stop offset="1" stopColor="#8A6418" />
      </linearGradient>
    </defs>
    {[64, 48, 32].map((y, i) => (
      <g key={i}>
        <path d={`M20 ${y} V${y + 12} C20 ${y + 20} 80 ${y + 20} 80 ${y + 12} V${y}`} stroke="url(#foilC)" strokeWidth="5" />
        <ellipse cx="50" cy={y} rx="30" ry="9" stroke="url(#foilC)" strokeWidth="5" />
      </g>
    ))}
  </svg>
);

export const LockIcon: React.FC<{ size?: number; color?: string }> = ({ size = 44, color = C.blueBright }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <rect x="7" y="17" width="26" height="19" rx="4" fill={color} />
    <path d="M12 17 V12 C12 7 16 4 20 4 C24 4 28 7 28 12 V17" stroke={color} strokeWidth="4" />
    <circle cx="20" cy="26" r="3" fill={C.navy900} />
  </svg>
);

export const ChatIcon: React.FC<{ size?: number }> = ({ size = 70 }) => (
  <svg width={size} height={size} viewBox="0 0 70 70" fill="none">
    <path
      d="M35 6 C51 6 64 17 64 32 C64 47 51 58 35 58 C30 58 26 57 22 55 L8 62 L12 49 C8 44 6 38 6 32 C6 17 19 6 35 6 Z"
      fill={C.blue}
    />
    {[24, 35, 46].map((x) => (
      <circle key={x} cx={x} cy="32" r="4" fill={C.navy900} />
    ))}
  </svg>
);

/* ------------------------------------------------------------------ */
/* Nominal buram "Rp•••" dengan gembok kecil                             */
/* ------------------------------------------------------------------ */
export const BlurredAmount: React.FC<{ f0: number; size?: number; text?: string }> = ({
  f0,
  size = 40,
  text = "Rp888.888.888",
}) => {
  const s = useSpring(f0, SPRING.pop);
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 14,
        padding: "10px 22px",
        borderRadius: 999,
        border: `2px solid ${C.blue}`,
        background: "rgba(203,154,52,0.12)",
        opacity: Math.min(1, s * 1.4),
        transform: `scale(${0.6 + 0.4 * s})`,
        transformOrigin: "0% 50%",
      }}
    >
      <LockIcon size={size * 0.8} />
      <span
        style={{
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: size,
          color: C.white,
          filter: `blur(${size * 0.24}px)`,
          letterSpacing: "0.02em",
        }}
      >
        {text}
      </span>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Tumpukan sandwich 3 generasi: lapis tengah tergencet, lalu bergeser   */
/* ------------------------------------------------------------------ */
const LAYERS = [
  { label: "ORANG TUA", people: 2 },
  { label: "ANDA", people: 1 },
  { label: "ANAK", people: 2 },
  { label: "CUCU", people: 2 },
];

export const SandwichStack: React.FC<{ squeeze1: number; shift: number; squeeze2: number }> = ({
  squeeze1,
  shift,
  squeeze2,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = (i: number) => spring({ frame: frame - i * 6, fps, config: SPRING.soft });
  const sq1 = interpolate(frame, [squeeze1, squeeze1 + 24], [0, 1], { ...clamp, easing: EASE.inOut });
  const sh = interpolate(frame, [shift, shift + 22], [0, 1], { ...clamp, easing: EASE.inOut });
  const sq2 = interpolate(frame, [squeeze2, squeeze2 + 24], [0, 1], { ...clamp, easing: EASE.inOut });
  const squeeze = sq1 * (1 - sh) + sq2;
  const pitch = 205;
  const cy = 1010;
  const shake = squeeze > 0.95 ? Math.sin(frame * 2.3) * 3 : 0;
  return (
    <AbsoluteFill>
      {LAYERS.map((L, i) => {
        const pos = i - sh; // 0 atas, 1 tengah, 2 bawah
        const vis = i === 3 ? sh : i === 0 ? 1 - sh : 1;
        const mid = Math.max(0, 1 - Math.abs(pos - 1));
        const toward = pos < 1 ? 1 : -1;
        const press = (1 - mid) * squeeze * 52 * toward * (Math.abs(pos - 1) <= 1 ? 1 : 0);
        const y = cy + (pos - 1) * pitch + press;
        const e = i === 3 ? 1 : enter(i);
        const scaleY = 1 - 0.42 * squeeze * mid;
        return (
          <div
            key={L.label}
            style={{
              position: "absolute",
              left: 540 - 380 + (mid > 0.5 ? shake : 0),
              top: y - 85,
              width: 760,
              height: 170,
              opacity: vis * e,
              transform: `translateY(${(1 - e) * 80}px)`,
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 30,
                transform: `scaleY(${scaleY})`,
                background: mid > 0.5 ? FOIL : `linear-gradient(170deg, ${PAPER.ivory}, ${PAPER.beige})`,
                boxShadow: mid > 0.5 ? `0 0 70px ${C.blue}88` : "0 24px 50px rgba(0,0,0,0.45)",
                border: `2px solid ${mid > 0.5 ? C.blueHighlight : "rgba(203,154,52,0.4)"}`,
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 26,
              }}
            >
              <div style={{ display: "flex", gap: 4 }}>
                {Array.from({ length: L.people }).map((_, k) => (
                  <PersonIcon key={k} size={L.label === "ANAK" || L.label === "CUCU" ? 46 : 58} />
                ))}
              </div>
              <div
                style={{
                  fontFamily: SANS,
                  fontWeight: 800,
                  fontSize: 58,
                  letterSpacing: "0.1em",
                  color: PAPER.ink,
                }}
              >
                {L.label}
              </div>
            </div>
          </div>
        );
      })}
      {/* panah tekanan atas & bawah */}
      {[-1, 1].map((d) => (
        <div
          key={d}
          style={{
            position: "absolute",
            left: 540 - 30,
            top: cy + d * (pitch * 1.5 + 40) - 30,
            width: 60,
            height: 60,
            opacity: squeeze * (0.6 + 0.4 * Math.sin(frame / 3)),
            transform: `rotate(${d < 0 ? 180 : 0}deg) translateY(${-Math.abs(Math.sin(frame / 4)) * 12}px)`,
          }}
        >
          <svg width="60" height="60" viewBox="0 0 60 60">
            <path d="M10 22 L30 8 L50 22 M10 44 L30 30 L50 44" stroke={C.blueBright} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      ))}
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Rantai emas yang patah di tengah, dengan percikan                     */
/* ------------------------------------------------------------------ */
const Link: React.FC<{ vertical: boolean; half?: "left" | "right" }> = ({ vertical, half }) => {
  const w = 150;
  const h = vertical ? 34 : 86;
  const clip = half === "left" ? "inset(0 52% 0 0)" : half === "right" ? "inset(0 0 0 52%)" : undefined;
  const sw = vertical ? 13 : 16;
  return (
    <div style={{ width: w, height: h, clipPath: clip, filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.5))" }}>
      <svg width={w} height={h}>
        <defs>
          <linearGradient id="linkFoil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F3DFA8" />
            <stop offset="0.55" stopColor="#CB9A34" />
            <stop offset="1" stopColor="#8A6418" />
          </linearGradient>
        </defs>
        <rect
          x={sw / 2}
          y={sw / 2}
          width={w - sw}
          height={h - sw}
          rx={(h - sw) / 2}
          fill="none"
          stroke="url(#linkFoil)"
          strokeWidth={sw}
        />
      </svg>
    </div>
  );
};

export const ChainBreak: React.FC<{ snap: number }> = ({ snap }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tension = interpolate(frame, [0, snap], [0, 1], clamp);
  const pre = frame < snap;
  const shake = pre ? Math.sin(frame * 2.7) * tension * tension * 7 : 0;
  const recoil = spring({ frame: frame - snap, fps, config: { damping: 14, stiffness: 90, mass: 1 } });
  const t = Math.max(0, frame - snap);
  const flash = interpolate(frame, [snap, snap + 3, snap + 14], [0, 0.9, 0], clamp);
  const pitch = 116;
  const N = 8;
  const brokenIdx = 3; // mata rantai ke-4 (tengah) yang patah
  const fade = interpolate(frame, [snap + 22, snap + 34], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <div style={{ position: "absolute", top: 960, left: 540, transform: `translateY(${shake}px)` }}>
        {Array.from({ length: N }).map((_, i) => {
          const x = (i - (N - 1) / 2) * pitch;
          const side = i < brokenIdx ? -1 : i > brokenIdx ? 1 : 0;
          if (i === brokenIdx && !pre) {
            // dua pecahan terbang ke kiri-kanan
            return (["left", "right"] as const).map((h, k) => {
              const d = k === 0 ? -1 : 1;
              return (
                <div
                  key={`${i}${h}`}
                  style={{
                    position: "absolute",
                    left: x - 75 + d * t * 14,
                    top: -43 + t * t * 0.9 - t * 9,
                    transform: `rotate(${d * t * 9}deg)`,
                  }}
                >
                  <Link vertical={false} half={h} />
                </div>
              );
            });
          }
          const vertical = i % 2 === 1;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x - 75 + side * recoil * 230 * (pre ? 0 : 1),
                top: vertical ? -17 : -43,
                transform: `rotate(${pre ? 0 : side * recoil * 4}deg)`,
              }}
            >
              <Link vertical={vertical} />
            </div>
          );
        })}
        {/* percikan */}
        {!pre &&
          Array.from({ length: 28 }).map((_, k) => {
            const a = random(`a${k}`) * Math.PI * 2;
            const v = 10 + random(`v${k}`) * 26;
            const life = 18 + random(`l${k}`) * 14;
            const o = interpolate(t, [0, life], [1, 0], clamp);
            return (
              <div
                key={k}
                style={{
                  position: "absolute",
                  left: (brokenIdx - (N - 1) / 2) * pitch + Math.cos(a) * v * t,
                  top: Math.sin(a) * v * t + 0.6 * t * t,
                  width: 9,
                  height: 9,
                  borderRadius: 9,
                  background: k % 3 ? C.blueBright : C.blueHighlight,
                  boxShadow: `0 0 14px ${C.blueBright}`,
                  opacity: o,
                }}
              />
            );
          })}
      </div>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 50%, rgba(255,246,220,${flash}) 0%, rgba(230,193,122,${flash * 0.5}) 30%, transparent 70%)`,
        }}
      />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Sapuan kuas diagonal (Ref 3)                                           */
/* ------------------------------------------------------------------ */
export const BrushWipe: React.FC<{ f0: number; duration?: number }> = ({ f0, duration = 20 }) => {
  const frame = useCurrentFrame();
  const strokes = [
    { color: PAPER.beige, y: -300, w: 460, delay: 0 },
    { color: C.blue, y: 70, w: 380, delay: 3 },
    { color: C.blueBright, y: 400, w: 320, delay: 6 },
  ];
  if (frame < f0 - 2 || frame > f0 + duration + 12) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {strokes.map((s, i) => {
        // tiap sapuan terdiri dari beberapa "bulu kuas" dengan lebar & jeda sedikit berbeda
        const bristles = 7;
        return (
          <div
            key={i}
            style={{ position: "absolute", left: 540, top: 960 + s.y, width: 0, height: 0, transform: "rotate(-28deg)" }}
          >
            {Array.from({ length: bristles }).map((_, k) => {
              const lag = random(`lag${i}${k}`) * 1.5;
              const p = interpolate(frame, [f0 + s.delay + lag, f0 + s.delay + lag + duration], [0, 1], {
                ...clamp,
                easing: EASE.inOut,
              });
              const head = interpolate(p, [0, 1], [-1900, 2300]) + random(`h${i}${k}`) * 60;
              const tail = interpolate(p, [0, 0.38, 1], [-1900, -1900, 2300]) - random(`t${i}${k}`) * 90;
              const bh = s.w / bristles;
              const thick = bh * (1.9 + random(`w${i}${k}`) * 0.6);
              return (
                <div
                  key={k}
                  style={{
                    position: "absolute",
                    left: tail,
                    top: -s.w / 2 + k * bh - (thick - bh) / 2,
                    width: Math.max(0, head - tail),
                    height: thick,
                    borderRadius: thick / 2,
                    background: s.color,
                    opacity: 0.88 + random(`o${i}${k}`) * 0.12,
                    backgroundImage:
                      "repeating-linear-gradient(0deg, rgba(0,0,0,0.07) 0 2px, transparent 2px 7px), repeating-linear-gradient(0deg, rgba(255,255,255,0.08) 0 1px, transparent 1px 11px)",
                  }}
                />
              );
            })}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Judul serif kapital (huruf per huruf, blur-in)                         */
/* ------------------------------------------------------------------ */
export const SerifTitle: React.FC<{
  f0: number;
  lines: { text: string; foil?: boolean }[];
  size?: number;
  stagger?: number;
}> = ({ f0, lines, size = 150, stagger = 2 }) => {
  const frame = useCurrentFrame();
  let k = -1;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", lineHeight: 1 }}>
      {lines.map((ln, li) => (
        <div key={li} style={{ display: "flex", whiteSpace: "nowrap" }}>
          {ln.text.split("").map((ch, ci) => {
            k++;
            const p = interpolate(frame, [f0 + k * stagger, f0 + k * stagger + 12], [0, 1], {
              ...clamp,
              easing: EASE.out,
            });
            const base: React.CSSProperties = {
              fontFamily: SERIF,
              fontSize: size,
              letterSpacing: "0.08em",
              display: "inline-block",
              opacity: p,
              transform: `translateY(${(1 - p) * 30}px)`,
              filter: `blur(${(1 - p) * 10}px)`,
              whiteSpace: "pre",
            };
            return (
              <span key={ci} style={ln.foil ? foilText(base) : { ...base, color: C.white }}>
                {ch}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Disclaimer kecil di bawah                                              */
/* ------------------------------------------------------------------ */
export const Disclaimer: React.FC = () => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 15], [0, 1], clamp);
  return (
    <div
      style={{
        position: "absolute",
        top: 1528,
        left: 0,
        right: 0,
        textAlign: "center",
        fontFamily: SANS,
        fontSize: 25,
        lineHeight: 1.45,
        color: C.gray,
        opacity: o * 0.9,
      }}
    >
      {DISCLAIMER[0]}
      <br />
      {DISCLAIMER[1]}
    </div>
  );
};
