import React from "react";
import { AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ACCENT, EASE, SANS, SERIF, SPRING, THEME, ThemeName, TIMING } from "./tokens";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Background per tema + glow hijau (gelap) + header/footer diam */
export const Frame: React.FC<{
  theme: ThemeName;
  index: number;
  total: number;
  series?: string;
  handle: string;
  hashtag: string;
  glow?: boolean;
  children: React.ReactNode;
}> = ({ theme, index, total, series = "life insurance series", handle, hashtag, glow = true, children }) => {
  const t = THEME[theme];
  const bg = theme === "light" ? `linear-gradient(180deg, ${THEME.light.bgTop}, ${THEME.light.bgBottom})` : t.bg;
  const chrome: React.CSSProperties = {
    position: "absolute", left: 80, right: 80, display: "flex", justifyContent: "space-between",
    fontFamily: SANS, color: t.muted, letterSpacing: "0.01em",
  };
  return (
    <AbsoluteFill style={{ background: bg }}>
      {theme === "dark" && glow && (
        <AbsoluteFill
          style={{ background: `radial-gradient(70% 28% at 50% 100%, ${THEME.dark.glow} 0%, ${THEME.dark.glowMid} 45%, transparent 100%)` }}
        />
      )}
      {children}
      <div style={{ ...chrome, top: 70, fontSize: 26 }}>
        <span>{series}</span>
        <span>
          {String(index).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>
      <div style={{ ...chrome, bottom: 40, fontSize: 28 }}>
        <span>{handle}</span>
        <span>{hashtag}</span>
      </div>
    </AbsoluteFill>
  );
};

/** Layer konten dengan push-in pelan 1 -> 1.03 */
export const Drift: React.FC<{ duration: number; children: React.ReactNode }> = ({ duration, children }) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, duration], [1, 1.03], clamp);
  return <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: "50% 25%" }}>{children}</AbsoluteFill>;
};

const Typed: React.FC<{ text: string; start: number; style: React.CSSProperties }> = ({ text, start, style }) => {
  const f = useCurrentFrame();
  const n = Math.max(0, Math.floor((f - start) * TIMING.charsPerFrame));
  const typing = n > 0 && n < text.length;
  const cursorOn = f >= start && (typing || Math.floor(f / 15) % 2 === 0);
  return (
    <div style={{ whiteSpace: "pre-wrap", ...style }}>
      {text.slice(0, n)}
      {cursorOn && (
        <span
          style={{ display: "inline-block", width: 4, height: "0.95em", marginLeft: 4, verticalAlign: "-0.1em", background: ACCENT.greenLine }}
        />
      )}
    </div>
  );
};

/** frame selesai mengetik judul dan subjudul (untuk SFX ketik) */
export const typingSpan = (title: string, serif: string | undefined, start: number) => {
  const titleDone = start + title.length / TIMING.charsPerFrame;
  const serifStart = Math.min(titleDone, start + TIMING.serifDelay + title.length * 0.6);
  return { titleDone, serifStart, serifDone: serif ? serifStart + serif.length : titleDone };
};

/** Judul ketik + subjudul serif + garis hijau vertikal */
export const TitleBlock: React.FC<{
  theme: ThemeName;
  title: string;
  serif?: string;
  tone?: "positive" | "negative" | "neutral";
  start?: number;
}> = ({ theme, title, serif, tone = "neutral", start = 0 }) => {
  const t = THEME[theme];
  const serifColor =
    tone === "positive" ? t.serif : tone === "negative" ? ACCENT.coral : theme === "dark" ? "#E9E9E9" : "#3A3D3F";
  const { serifStart } = typingSpan(title, serif, start);
  const f = useCurrentFrame();
  const line = interpolate(f, [start - 4, start + 12], [0, 1], { ...clamp, easing: EASE.out });
  return (
    <div style={{ position: "absolute", left: 58, top: 195, right: 60 }}>
      <div
        style={{
          position: "absolute", left: 0, top: 0, width: 3, height: 230 * line,
          background: `linear-gradient(${ACCENT.greenLine}, ${ACCENT.greenLine}55)`,
        }}
      />
      <div style={{ position: "absolute", left: -5, top: 20, width: 13, height: 13, borderRadius: 7, background: ACCENT.greenLine, transform: `scale(${line})` }} />
      <div style={{ paddingLeft: 47, paddingTop: 30 }}>
        <Typed text={title} start={start} style={{ fontFamily: SANS, fontWeight: 500, fontSize: 72, color: t.text, lineHeight: 1.15, letterSpacing: "-0.01em" }} />
        {serif && (
          <Typed
            text={serif}
            start={serifStart}
            style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 60, color: serifColor, marginTop: 12, lineHeight: 1.1 }}
          />
        )}
      </div>
    </div>
  );
};

/** Pill caption karaoke: kata yang belum diucapkan tampak blur */
export type CapWord = { w: string; at: number }; // at = frame relatif (dari `from`) saat kata diucapkan
export const CaptionPill: React.FC<{ theme: ThemeName; words: CapWord[]; from: number; to: number; y?: number }> = ({
  theme, words, from, to, y = 1150,
}) => {
  const f = useCurrentFrame();
  if (f < from || f > to) return null;
  const t = THEME[theme];
  const appear = interpolate(f, [from, from + 6], [0, 1], { ...clamp, easing: EASE.out });
  return (
    <div
      style={{
        position: "absolute", top: y, left: 0, right: 0, display: "flex", justifyContent: "center",
        opacity: appear, transform: `translateY(${(1 - appear) * 12}px)`,
      }}
    >
      <div
        style={{
          height: 78, padding: "0 36px", borderRadius: 999, display: "flex", alignItems: "center", gap: 12,
          background: t.surface, border: `1.5px solid ${t.border}`,
          boxShadow: theme === "light" ? "0 10px 30px rgba(20,30,40,0.08)" : "none",
          fontFamily: SANS, fontWeight: 600, fontSize: 34, color: t.text, whiteSpace: "nowrap",
        }}
      >
        {words.map((x, i) => {
          const k = interpolate(f, [from + x.at - 2, from + x.at + 3], [0, 1], clamp);
          return (
            <span key={i} style={{ filter: `blur(${(1 - k) * 7}px)`, opacity: 0.35 + 0.65 * k }}>
              {x.w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/** Objek muncul dari blur */
export const BlurIn: React.FC<{ start: number; dur?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({
  start, dur = TIMING.blurIn, style, children,
}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [start, start + dur], [0, 1], { ...clamp, easing: EASE.out });
  return (
    <div style={{ ...style, opacity: p, filter: `blur(${(1 - p) * 20}px)`, transform: `${style?.transform ?? ""} scale(${0.92 + 0.08 * p})` }}>
      {children}
    </div>
  );
};

/** Stempel pop (DIBEKUKAN / APPROVED) */
export const Stamp: React.FC<{ start: number; label: string; color?: string; rotate?: number; size?: number; style?: React.CSSProperties }> = ({
  start, label, color = ACCENT.red, rotate = -8, size = 40, style,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - start, fps, config: SPRING.stamp });
  if (f < start) return null;
  return (
    <div
      style={{
        position: "absolute", ...style, transform: `rotate(${rotate}deg) scale(${1.6 - 0.6 * s})`, opacity: Math.min(1, s * 1.5),
        padding: "8px 22px", border: `4px solid ${color}`, borderRadius: 10, color, background: "rgba(255,255,255,0.92)",
        fontFamily: SANS, fontWeight: 800, fontSize: size, letterSpacing: "0.12em", whiteSpace: "nowrap",
      }}
    >
      {label}
    </div>
  );
};

/** Baris checklist (nomor atau centang) yang masuk berurutan */
export const ChecklistRow: React.FC<{
  theme: ThemeName; start: number; label: React.ReactNode; num?: number; check?: boolean; right?: React.ReactNode; width?: number;
}> = ({ theme, start, label, num, check, right, width = 870 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = THEME[theme];
  const p = interpolate(f, [start, start + 10], [0, 1], { ...clamp, easing: EASE.out });
  const pop = spring({ frame: f - start - 4, fps, config: SPRING.stamp });
  return (
    <div
      style={{
        opacity: p, transform: `translateY(${(1 - p) * 24}px)`, width, height: 72, borderRadius: 20, boxSizing: "border-box",
        background: t.surface, border: `1.5px solid ${t.border}`, display: "flex", alignItems: "center", gap: 22, padding: "0 26px",
        fontFamily: SANS, fontWeight: 600, fontSize: 28, color: t.text,
        boxShadow: theme === "light" ? "0 8px 24px rgba(20,30,40,0.06)" : "none",
      }}
    >
      {check ? (
        <div style={{ width: 44, height: 44, borderRadius: 22, background: ACCENT.check, color: "#fff", display: "grid", placeItems: "center", fontSize: 26, fontWeight: 800, transform: `scale(${pop})`, flexShrink: 0 }}>
          ✓
        </div>
      ) : (
        <div style={{ width: 40, height: 40, borderRadius: 20, border: `2px solid ${ACCENT.green}`, color: ACCENT.green, display: "grid", placeItems: "center", fontSize: 22, flexShrink: 0 }}>
          {num}
        </div>
      )}
      <div style={{ flex: 1 }}>{label}</div>
      {right && <div style={{ fontVariantNumeric: "tabular-nums", fontWeight: 700 }}>{right}</div>}
    </div>
  );
};

/** Pembungkus segmen dengan transisi blur-dissolve atau flash putih */
export const Segment: React.FC<{ duration: number; enter?: "dissolve" | "flash" | "none"; exit?: boolean; children: React.ReactNode }> = ({
  duration, enter = "dissolve", exit = true, children,
}) => {
  const f = useCurrentFrame();
  const D = TIMING.dissolve;
  let blur = 0;
  let opacity = 1;
  let flash = 0;
  let sat = 1;
  if (enter === "dissolve") {
    const p = interpolate(f, [0, D], [0, 1], { ...clamp, easing: EASE.inOut });
    blur += (1 - p) * 24;
    opacity *= p;
  }
  if (enter === "flash") {
    flash = interpolate(f, [0, TIMING.flash], [0.8, 0], clamp);
    sat = interpolate(f, [0, TIMING.flash], [0, 1], clamp);
  }
  if (exit) {
    const q = interpolate(f, [duration - D, duration], [0, 1], { ...clamp, easing: EASE.inOut });
    blur += q * 24;
    opacity *= 1 - q;
  }
  return (
    <AbsoluteFill style={{ opacity, filter: blur > 0.01 || sat < 1 ? `blur(${blur}px) saturate(${sat})` : undefined }}>
      {children}
      {flash > 0 && <AbsoluteFill style={{ background: "#FFFFFF", opacity: flash }} />}
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Tambahan (dibutuhkan oleh pola segmen di design_2.md)                */
/* ------------------------------------------------------------------ */

/** Lampu sorot + kerucut cahaya + alas (segmen 01-02) */
export const Spotlight: React.FC<{ lampY?: number; floorY?: number }> = ({ lampY = 470, floorY = 1000 }) => {
  const f = useCurrentFrame();
  const breath = 0.95 + 0.05 * Math.sin((f / 90) * Math.PI * 2); // siklus 3 dtk
  const h = floorY - lampY;
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute", left: 540 - 380, top: lampY, width: 760, height: h + 40, opacity: 0.55 * breath,
          background: `linear-gradient(180deg, ${ACCENT.cone}cc, ${ACCENT.cone}22 85%, transparent)`,
          clipPath: "polygon(44% 0, 56% 0, 100% 100%, 0 100%)", filter: "blur(18px)",
        }}
      />
      <div
        style={{
          position: "absolute", left: 540 - 70, top: lampY - 20, width: 140, height: 40, borderRadius: "50%",
          background: ACCENT.lamp, boxShadow: `0 0 60px 20px ${ACCENT.lamp}88`, opacity: breath,
        }}
      />
      <div
        style={{
          position: "absolute", left: 540 - 330, top: floorY - 50, width: 660, height: 100, borderRadius: "50%",
          background: `radial-gradient(closest-side, ${ACCENT.pedestal}, #141310 70%, transparent)`,
        }}
      />
    </AbsoluteFill>
  );
};

/** Objek melayang naik-turun ±6 px (siklus 2,5 dtk) */
export const Float: React.FC<{ phase?: number; amp?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({
  phase = 0, amp = 6, style, children,
}) => {
  const f = useCurrentFrame();
  const y = Math.sin((f / 75) * Math.PI * 2 + phase) * amp;
  return <div style={{ ...style, transform: `${style?.transform ?? ""} translateY(${y}px)` }}>{children}</div>;
};

/** Disclaimer kecil di bawah pill (y 1300) */
export const Disclaimer: React.FC<{ theme: ThemeName; text: string; start?: number; y?: number }> = ({ theme, text, start = 0, y = 1300 }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [start, start + 12], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", top: y, left: 80, right: 80, textAlign: "center", fontFamily: SANS, fontSize: 17, color: THEME[theme].faint, opacity: o }}>
      {text}
    </div>
  );
};

/** Hujan uang (segmen 08): lembaran jatuh dengan rotasi 3D acak + motion blur */
export const MoneyRain: React.FC<{ start?: number; count?: number; color?: string }> = ({ start = 0, count = 26, color = ACCENT.green }) => {
  const f = useCurrentFrame() - start;
  if (f < 0) return null;
  return (
    <AbsoluteFill style={{ perspective: 1200, overflow: "hidden" }}>
      {Array.from({ length: count }).map((_, i) => {
        const speed = 7 + random(`s${i}`) * 7;
        const delay = random(`d${i}`) * 90;
        const period = (1920 + 400) / speed;
        const tt = ((f + delay * 3) % period) * speed - 300;
        const x = random(`x${i}`) * 1080;
        const rot = (f + delay) * (2 + random(`r${i}`) * 4);
        const scale = 0.7 + random(`z${i}`) * 0.6;
        const appear = interpolate(f, [0, 20], [0, 1], clamp);
        return (
          <div
            key={i}
            style={{
              position: "absolute", left: x - 70, top: tt, width: 140, height: 66, borderRadius: 6, opacity: 0.85 * appear,
              background: `linear-gradient(135deg, ${color}, #1E7A55)`, border: "2px solid #B8F0D4",
              transform: `scale(${scale}) rotateX(${rot}deg) rotateZ(${rot * 0.4}deg)`,
              filter: `blur(${speed > 11 ? 2 : 0.6}px)`, boxShadow: "0 6px 16px rgba(0,0,0,0.4)",
            }}
          >
            <div style={{ position: "absolute", inset: 8, border: "1.5px solid rgba(255,255,255,0.45)", borderRadius: 4 }} />
            <div style={{ position: "absolute", left: 52, top: 16, width: 34, height: 34, borderRadius: 17, border: "2px solid rgba(255,255,255,0.6)" }} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
