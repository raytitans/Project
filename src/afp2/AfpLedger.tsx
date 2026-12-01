import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BlurIn, CaptionPill, ChecklistRow, Disclaimer, Drift, Float, Frame, MoneyRain, Segment, Spotlight, Stamp, TitleBlock, typingSpan,
} from "../ledger/components";
import { ACCENT, EASE, SANS, SPRING, THEME, ThemeName, TIMING } from "../ledger/tokens";
import { BRAND, DISCLAIMER, SEGMENTS } from "./script";
import { HAS_VO, P, SEG_START, TOTAL, pillsFor, seqDur, seqFrom } from "./timeline";

export const LEDGER_TOTAL = TOTAL;
const D = TIMING.dissolve;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* ------------------------------------------------------------------ */
/* Judul per segmen                                                     */
/* ------------------------------------------------------------------ */
type TitleDef = { title: string; serif: string; tone: "positive" | "negative" | "neutral" };
const TITLES: TitleDef[] = [
  { title: "Asset Rp2,5 M", serif: "tanpa biaya?", tone: "neutral" },
  { title: "Kedengarannya scam?", serif: "too good to be true…", tone: "negative" },
  { title: "1. New LLP", serif: "bayar 5 tahun, aman sampai 100.", tone: "positive" },
  { title: "2. AFP", serif: "modal balik dua kali.", tone: "positive" },
  { title: "That's why", serif: "New LLP jadi praktis gratis.", tone: "positive" },
  { title: "Kalau terjadi risiko", serif: "keluarga tetap aman.", tone: "positive" },
  { title: "Modal Rp644 jt", serif: "total cair Rp3,15 M.", tone: "positive" },
  { title: "Valid atau scam?", serif: "tulis di komentar.", tone: "neutral" },
];
const titleStart = (i: number) => (i === 0 ? 6 : D);

/* ------------------------------------------------------------------ */
/* Komponen kecil                                                       */
/* ------------------------------------------------------------------ */
const CapsLabel: React.FC<{ children: React.ReactNode; color: string; size?: number }> = ({ children, color, size = 16 }) => (
  <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: size, letterSpacing: "0.12em", textTransform: "uppercase", color }}>{children}</div>
);
const Num: React.FC<{ children: React.ReactNode; size?: number; color: string; weight?: number }> = ({ children, size = 44, color, weight = 700 }) => (
  <div style={{ fontFamily: SANS, fontWeight: weight, fontSize: size, color, fontVariantNumeric: "tabular-nums", letterSpacing: "-0.01em", lineHeight: 1.1 }}>{children}</div>
);
const Card: React.FC<{ theme: ThemeName; style?: React.CSSProperties; children: React.ReactNode }> = ({ theme, style, children }) => {
  const t = THEME[theme];
  return (
    <div
      style={{
        borderRadius: 28, background: t.surface, border: `1.5px solid ${t.border}`, boxSizing: "border-box",
        boxShadow: theme === "light" ? "0 18px 50px rgba(20,30,40,0.10)" : "none", ...style,
      }}
    >
      {children}
    </div>
  );
};
const ShieldIcon: React.FC<{ size?: number }> = ({ size = 90 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <defs>
      <linearGradient id="sh" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={ACCENT.cardFrom} />
        <stop offset="1" stopColor={ACCENT.cardTo} />
      </linearGradient>
    </defs>
    <path d="M50 6 L88 20 V48 C88 72 70 88 50 95 C30 88 12 72 12 48 V20 Z" fill="url(#sh)" />
    <path d="M33 50 L46 63 L69 38" stroke="#fff" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Coin: React.FC<{ size?: number }> = ({ size = 84 }) => (
  <div
    style={{
      width: size, height: size, borderRadius: size / 2, display: "grid", placeItems: "center",
      background: "radial-gradient(circle at 35% 30%, #F7E7A6, #D9B44A 55%, #A07A1E)", boxShadow: "0 10px 24px rgba(0,0,0,0.45)",
      fontFamily: SANS, fontWeight: 800, fontSize: size * 0.32, color: "#6E5212",
    }}
  >
    Rp
  </div>
);

/** kartu rekening navy (objek fisik) */
const AccountCard: React.FC<{ label: string; amount: string; sub?: React.ReactNode; width?: number; height?: number }> = ({
  label, amount, sub, width = 520, height = 300,
}) => (
  <div
    style={{
      width, height, borderRadius: 28, boxSizing: "border-box", padding: "36px 40px", position: "relative", overflow: "hidden",
      background: `linear-gradient(135deg, #2A4775, ${ACCENT.navy} 55%, #12213A)`, boxShadow: "0 24px 60px rgba(0,0,0,0.55)",
      border: "1.5px solid rgba(255,255,255,0.12)",
    }}
  >
    <div style={{ position: "absolute", right: -60, top: -60, width: 220, height: 220, borderRadius: 110, background: "rgba(255,255,255,0.06)" }} />
    <CapsLabel color="rgba(255,255,255,0.7)">{label}</CapsLabel>
    <div style={{ width: 64, height: 46, borderRadius: 8, margin: "22px 0", background: "linear-gradient(135deg, #E9D9A0, #B8964A)" }} />
    <Num size={44} color="#FFFFFF">{amount}</Num>
    {sub && <div style={{ marginTop: 10, fontFamily: SANS, fontSize: 24, color: "rgba(255,255,255,0.75)" }}>{sub}</div>}
  </div>
);

/** muncul pada frame tertentu (fade + naik sedikit) */
const Show: React.FC<{ at: number; children: React.ReactNode; dy?: number; style?: React.CSSProperties }> = ({ at, children, dy = 16, style }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: EASE.out });
  return <div style={{ ...style, opacity: p, transform: `translateY(${(1 - p) * dy}px)`, filter: `blur(${(1 - p) * 6}px)` }}>{children}</div>;
};

/* ------------------------------------------------------------------ */
/* Isi segmen. `r(abs)` mengubah frame absolut -> relatif ke Sequence   */
/* ------------------------------------------------------------------ */
type Ctx = { r: (abs: number) => number; i: number };

const BODIES: ((c: Ctx) => React.ReactNode)[] = [
  // 01 HOOK: aset di bawah lampu sorot
  ({ r }) => (
    <>
      <Spotlight lampY={470} floorY={1010} />
      <BlurIn start={r(P(0, 0, 0.4))} style={{ position: "absolute", left: 280, top: 640 }}>
        <Float>
          <AccountCard label="Uang pertanggungan" amount="Rp2.500.000.000" sub="New LLP · cair di usia 100" />
        </Float>
      </BlurIn>
      <BlurIn start={r(P(0, 1))} style={{ position: "absolute", left: 130, top: 700 }}>
        <Float phase={1.3}>
          <ShieldIcon />
        </Float>
      </BlurIn>
      <BlurIn start={r(P(0, 1, 0.3))} style={{ position: "absolute", left: 860, top: 690 }}>
        <Float phase={2.4}>
          <Coin />
        </Float>
      </BlurIn>
    </>
  ),
  // 02 MASALAH: kedengarannya scam
  ({ r }) => (
    <>
      <Spotlight lampY={450} floorY={850} />
      <BlurIn start={4} dur={8} style={{ position: "absolute", left: 300, top: 520, transform: "scale(0.86)", transformOrigin: "50% 50%" }}>
        <Float>
          <AccountCard label="Uang pertanggungan" amount="Rp2.500.000.000" sub="tanpa biaya?" />
        </Float>
      </BlurIn>
      <Stamp start={r(P(1, 0, 0.55))} label="SCAM?" style={{ left: 560, top: 650 }} />
      <div style={{ position: "absolute", top: 870, left: 105, display: "flex", flexDirection: "column", gap: 10 }}>
        <ChecklistRow theme="dark" start={r(P(1, 1))} num={1} label="Premi cuma 5 tahun?" />
        <ChecklistRow theme="dark" start={r(P(1, 2))} num={2} label="Modal balik semua?" />
        <ChecklistRow theme="dark" start={r(P(1, 3))} num={3} label="Warisannya miliaran?" />
      </div>
    </>
  ),
  // 03 POIN 1: New LLP
  ({ r }) => {
    const t = THEME.light;
    return (
      <>
        <BlurIn start={r(P(2, 0, 0.5))} style={{ position: "absolute", left: 120, top: 480 }}>
          <Card theme="light" style={{ width: 840, height: 360, padding: "34px 44px" }}>
            <CapsLabel color={t.muted}>Premi New LLP · 5 tahun</CapsLabel>
            <Show at={r(P(2, 1))}>
              <Num size={44} color={t.text} weight={600}>Rp57.425.000 × 5</Num>
            </Show>
            <div style={{ height: 1.5, background: t.divider, margin: "22px 0" }} />
            <Show at={r(P(2, 2, 0.3))} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <div style={{ fontFamily: SANS, fontSize: 26, color: t.muted }}>Total premi</div>
              <Num size={48} color={t.text}>Rp287.125.000</Num>
            </Show>
            <Show at={r(P(2, 3))} style={{ marginTop: 30 }}>
              <AgeBar start={r(P(2, 3))} />
            </Show>
          </Card>
        </BlurIn>
        <BlurIn start={r(P(2, 4))} style={{ position: "absolute", left: 120, top: 875 }}>
          <div
            style={{
              width: 840, height: 190, borderRadius: 28, padding: "30px 44px", boxSizing: "border-box", display: "flex",
              justifyContent: "space-between", alignItems: "center",
              background: `linear-gradient(135deg, ${ACCENT.cardFrom}, ${ACCENT.cardTo})`, boxShadow: "0 18px 50px rgba(23,169,111,0.35)",
            }}
          >
            <div>
              <CapsLabel color="rgba(255,255,255,0.85)">Uang pertanggungan</CapsLabel>
              <Num size={72} color="#FFFFFF">Rp2,5 M</Num>
            </div>
            <div style={{ fontFamily: SANS, fontSize: 24, fontWeight: 500, color: "rgba(255,255,255,0.92)", textAlign: "right", lineHeight: 1.35 }}>
              cair 100%
              <br />
              di usia 100
            </div>
          </div>
        </BlurIn>
        <Disclaimer theme="light" text={DISCLAIMER} start={D} />
      </>
    );
  },
  // 04 POIN 2: AFP
  ({ r }) => (
    <>
      <BlurIn start={r(P(3, 0, 0.5))} style={{ position: "absolute", left: 120, top: 470 }}>
        <Float amp={4}>
          <AccountCard
            label="Polis AFP · premi 5 tahun"
            amount="Rp71.409.000 × 5"
            sub={
              <Show at={r(P(3, 2, 0.3))}>
                Total premi <b style={{ color: "#fff" }}>Rp357.045.000</b>
              </Show>
            }
            width={840}
            height={320}
          />
        </Float>
      </BlurIn>
      <Stamp start={r(P(3, 3, 0.55))} label="CAIR 2×" color={ACCENT.stamp} rotate={-8} style={{ left: 640, top: 720 }} />
      <div style={{ position: "absolute", top: 860, left: 105, display: "flex", flexDirection: "column", gap: 14 }}>
        <ChecklistRow theme="dark" start={r(P(3, 3))} check label="Akhir tahun ke-15 · usia 55" right={<span style={{ color: ACCENT.green }}>Rp325 jt</span>} />
        <ChecklistRow theme="dark" start={r(P(3, 4))} check label="Akhir tahun ke-25 · usia 65" right={<span style={{ color: ACCENT.green }}>Rp325 jt</span>} />
      </div>
      <Disclaimer theme="dark" text={DISCLAIMER} start={D} />
    </>
  ),
  // 05 SOLUSI: hitungan
  ({ r }) => {
    const t = THEME.light;
    return (
      <>
        <BlurIn start={r(P(4, 0, 0.5))} style={{ position: "absolute", left: 105, top: 480 }}>
          <div
            style={{
              width: 870, height: 92, borderRadius: 20, background: ACCENT.stamp, display: "flex", alignItems: "center",
              justifyContent: "space-between", padding: "0 32px", boxSizing: "border-box", boxShadow: "0 14px 36px rgba(33,171,95,0.3)",
            }}
          >
            <CapsLabel color="#FFFFFF" size={24}>Total modal balik</CapsLabel>
            <Show at={r(P(4, 2, 0.5))}>
              <Num size={40} color="#FFFFFF">Rp650 jt</Num>
            </Show>
          </div>
        </BlurIn>
        <div style={{ position: "absolute", top: 600, left: 105, display: "flex", flexDirection: "column", gap: 14 }}>
          <ChecklistRow theme="light" start={r(P(4, 1))} num={1} label="Modal 5 tahun (LLP + AFP)" right="Rp644,17 jt" />
          <ChecklistRow theme="light" start={r(P(4, 2))} num={2} label="Balik dari AFP (th 15 + 25)" right="Rp650 jt" />
          <ChecklistRow theme="light" start={r(P(4, 3))} check label="Sisa di tangan" right={<span style={{ color: t.serif }}>+Rp5,83 jt</span>} />
          <ChecklistRow theme="light" start={r(P(4, 4))} check label="New LLP Rp2,5 M" right={<span style={{ color: t.serif }}>praktis gratis</span>} />
        </div>
        <Stamp start={r(P(4, 4, 0.75))} label="LUNAS" color={ACCENT.stamp} rotate={-8} style={{ left: 690, top: 950 }} />
        <Disclaimer theme="light" text={DISCLAIMER} start={D} />
      </>
    );
  },
  // 06 PROTEKSI: dua kartu
  ({ r }) => {
    const t = THEME.dark;
    return (
      <>
        <BlurIn start={r(P(5, 1))} style={{ position: "absolute", left: 100, top: 480 }}>
          <div
            style={{
              width: 430, height: 380, borderRadius: 28, padding: "36px 34px", boxSizing: "border-box",
              background: `linear-gradient(160deg, ${ACCENT.cardFrom}, ${ACCENT.cardTo})`, boxShadow: "0 24px 60px rgba(23,169,111,0.35)",
            }}
          >
            <CapsLabel color="rgba(255,255,255,0.85)">Tahun 1–15</CapsLabel>
            <div style={{ height: 120 }} />
            <Num size={66} color="#FFFFFF">Rp3,15 M</Num>
            <div style={{ fontFamily: SANS, fontSize: 22, color: "rgba(255,255,255,0.9)", marginTop: 12 }}>AFP 100% + New LLP</div>
          </div>
        </BlurIn>
        <SlideFromRight start={r(P(5, 2))} style={{ position: "absolute", left: 550, top: 480 }}>
          <Card theme="dark" style={{ width: 430, height: 380, padding: "36px 34px" }}>
            <CapsLabel color={t.muted}>Tahun 16–25</CapsLabel>
            <div style={{ height: 120 }} />
            <Num size={66} color="#FFFFFF">Rp3,475 M</Num>
            <div style={{ fontFamily: SANS, fontSize: 22, color: t.muted, marginTop: 12 }}>AFP 150% + New LLP</div>
          </Card>
        </SlideFromRight>
        <div style={{ position: "absolute", top: 900, left: 105 }}>
          <ChecklistRow theme="dark" start={r(P(5, 3))} check label="Tahun 26 dst · New LLP" right={<span style={{ color: ACCENT.green }}>Rp2,5 M</span>} />
        </div>
        <Disclaimer theme="dark" text={DISCLAIMER} start={D} />
      </>
    );
  },
  // 07 BUKTI: ringkasan ilustrasi
  ({ r }) => {
    const t = THEME.light;
    const rows: [string, string, number][] = [
      ["Akhir tahun 15 (AFP)", "Rp325.000.000", r(P(6, 0, 0.3))],
      ["Akhir tahun 25 (AFP)", "Rp325.000.000", r(P(6, 0, 0.7))],
      ["Usia 100 (New LLP)", "Rp2.500.000.000", r(P(6, 1, 0.2))],
    ];
    return (
      <>
        <BlurIn start={r(P(6, 0))} style={{ position: "absolute", left: 120, top: 470 }}>
          <Card theme="light" style={{ width: 840, height: 520, padding: "36px 44px" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <CapsLabel color={t.muted}>Ringkasan ilustrasi</CapsLabel>
              <CapsLabel color={t.faint}>usia 40 · modal Rp644,17 jt</CapsLabel>
            </div>
            <div style={{ height: 1.5, background: t.divider, margin: "24px 0 10px" }} />
            {rows.map(([k, v, at]) => (
              <Show key={k} at={at} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 74, borderBottom: `1.5px solid ${t.divider}` }}>
                <div style={{ fontFamily: SANS, fontSize: 28, color: t.muted }}>{k}</div>
                <Num size={32} color={t.text} weight={600}>{v}</Num>
              </Show>
            ))}
            <Show at={r(P(6, 1, 0.6))} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 110 }}>
              <div style={{ fontFamily: SANS, fontSize: 30, fontWeight: 600, color: t.text }}>Total pencairan</div>
              <Num size={48} color={t.serif}>Rp3.150.000.000</Num>
            </Show>
          </Card>
        </BlurIn>
        <Stamp start={r(P(6, 2, 0.3))} label="±4,89×" color={ACCENT.stamp} rotate={-8} size={48} style={{ left: 660, top: 950 }} />
        <Disclaimer theme="light" text={DISCLAIMER} start={D} />
      </>
    );
  },
  // 08 CTA: kartu profil + chip usia + tombol
  ({ r }) => <CtaBody r={r} />,
];

const AgeBar: React.FC<{ start: number }> = ({ start }) => {
  const f = useCurrentFrame();
  const t = THEME.light;
  const p = interpolate(f, [start, start + 40], [0, 1], { ...clamp, easing: EASE.inOut });
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: SANS, fontSize: 24, color: t.muted, marginBottom: 12 }}>
        <span>Usia 40</span>
        <span style={{ color: t.text, fontWeight: 600 }}>Proteksi sampai usia {Math.round(40 + 60 * p)}</span>
      </div>
      <div style={{ height: 16, borderRadius: 8, background: t.chip, overflow: "hidden" }}>
        <div style={{ width: `${p * 100}%`, height: "100%", borderRadius: 8, background: `linear-gradient(90deg, ${ACCENT.cardFrom}, ${ACCENT.cardTo})` }} />
      </div>
    </div>
  );
};

const SlideFromRight: React.FC<{ start: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ start, style, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - start, fps, config: SPRING.card });
  return <div style={{ ...style, opacity: Math.min(1, s * 1.4), transform: `translateX(${(1 - s) * 260}px)`, filter: `blur(${(1 - Math.min(1, s)) * 12}px)` }}>{children}</div>;
};

const CtaBody: React.FC<{ r: (abs: number) => number }> = ({ r }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = THEME.dark;
  const chipAt = r(P(7, 1, 0.6));
  const active = spring({ frame: f - chipAt, fps, config: SPRING.stamp });
  const btnAt = r(P(7, 2));
  const btn = spring({ frame: f - btnAt, fps, config: SPRING.stamp });
  const pulse = f > btnAt + 20 ? 1 + 0.02 * Math.sin(((f - btnAt) / 30) * Math.PI * 2) : 1;
  return (
    <>
      <MoneyRain start={D} count={18} />
      <BlurIn start={r(P(7, 0, 0.5))} style={{ position: "absolute", left: 120, top: 500 }}>
        <Card theme="dark" style={{ width: 840, height: 560, padding: "40px 44px", background: "rgba(11,13,13,0.94)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
            <div
              style={{
                width: 120, height: 120, borderRadius: 60, display: "grid", placeItems: "center",
                background: `linear-gradient(135deg, ${ACCENT.cardFrom}, ${ACCENT.cardTo})`, fontFamily: SANS, fontWeight: 700, fontSize: 56, color: "#fff",
              }}
            >
              R
            </div>
            <div>
              <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 48, color: t.text }}>Raymon</div>
              <div style={{ fontFamily: SANS, fontSize: 26, color: t.muted, marginTop: 4 }}>Konsultan asuransi jiwa</div>
            </div>
          </div>
          <div style={{ height: 1.5, background: t.divider, margin: "34px 0 26px" }} />
          <CapsLabel color={t.muted}>Pilih usia kamu</CapsLabel>
          <div style={{ display: "flex", gap: 14, marginTop: 18 }}>
            {["30", "35", "40", "45", "50"].map((a) => {
              const on = a === "40";
              return (
                <div
                  key={a}
                  style={{
                    width: 136, height: 68, borderRadius: 34, display: "grid", placeItems: "center", fontFamily: SANS, fontWeight: 600, fontSize: 28,
                    background: on ? ACCENT.green : t.chip, color: on ? "#06140D" : t.muted,
                    transform: on ? `scale(${0.9 + 0.1 * active})` : undefined,
                    opacity: on ? 0.5 + 0.5 * active : 1,
                  }}
                >
                  usia {a}
                </div>
              );
            })}
          </div>
          <div
            style={{
              marginTop: 40, height: 100, borderRadius: 50, background: ACCENT.greenGlow, display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: SANS, fontWeight: 700, fontSize: 32, color: "#06140D", boxShadow: `0 0 50px ${ACCENT.greenGlow}66`,
              opacity: Math.min(1, btn * 1.4), transform: `scale(${(0.85 + 0.15 * btn) * pulse})`,
            }}
          >
            Chat 0812 8909 0202 · ketik ILUSTRASI
          </div>
        </Card>
      </BlurIn>
      <Disclaimer theme="dark" text={DISCLAIMER} start={D} y={1340} />
    </>
  );
};

/* ------------------------------------------------------------------ */
/* Audio: musik bed + SFX halus (+ VO bila sudah ada)                   */
/* ------------------------------------------------------------------ */
type Sfx = [file: string, frame: number, volume: number];
const sfxList = (): Sfx[] => {
  const out: Sfx[] = [];
  // transisi
  SEGMENTS.forEach((s, i) => {
    if (s.enter === "flash") out.push(["sweep", SEG_START[i] - 2, 0.25]);
    if (s.enter === "dissolve") out.push(["air", seqFrom(i), 0.1]);
  });
  // ketikan judul + subjudul: 1 tik per 3 huruf
  TITLES.forEach((tt, i) => {
    const base = seqFrom(i);
    const { titleDone, serifStart, serifDone } = typingSpan(tt.title, tt.serif, titleStart(i));
    let k = 0;
    for (let f = titleStart(i); f < titleDone; f += 3) out.push([`key${k++ % 3}`, base + f, 0.063]);
    for (let f = serifStart; f < serifDone; f += 3) out.push([`key${k++ % 3}`, base + f, 0.05]);
  });
  // stempel
  [P(1, 0, 0.55), P(3, 3, 0.55), P(4, 4, 0.75), P(6, 2, 0.3)].forEach((f) => out.push(["stamp", f, 0.32]));
  // baris, kartu, chip, tombol
  [
    P(0, 0, 0.4), P(0, 1), P(1, 1), P(1, 2), P(1, 3), P(2, 0, 0.5), P(2, 4), P(3, 0, 0.5), P(3, 3), P(3, 4),
    P(4, 0, 0.5), P(4, 1), P(4, 2), P(4, 3), P(4, 4), P(5, 1), P(5, 2), P(5, 3), P(6, 0), P(6, 1, 0.6),
    P(7, 0, 0.5), P(7, 1, 0.6), P(7, 2),
  ].forEach((f) => out.push(["click", f, 0.16]));
  return out;
};
const SFX = sfxList();

const flashAt = SEG_START[SEGMENTS.findIndex((s) => s.enter === "flash")];
const musicVol = (f: number) => {
  const base = interpolate(f, [0, 10, TOTAL - 30, TOTAL], [0, 0.18, 0.18, 0], clamp);
  const duck = interpolate(f, [flashAt - 2, flashAt, flashAt + 12, flashAt + 18], [1, 0.35, 0.35, 1], clamp);
  return base * duck;
};

const SoundTrack: React.FC = () => (
  <>
    <Audio src={staticFile("music2.wav")} volume={musicVol} />
    {HAS_VO && <Audio src={staticFile("vo2.wav")} />}
    {SFX.map(([file, f, v], i) => (
      <Sequence key={i} from={Math.max(0, f)} durationInFrames={45}>
        <Audio src={staticFile(`sfx2/${file}.wav`)} volume={v} />
      </Sequence>
    ))}
    <Sequence from={seqFrom(7) + D}>
      <Audio src={staticFile("sfx2/rustle.wav")} volume={0.08} loop />
    </Sequence>
  </>
);

/* ------------------------------------------------------------------ */
export const AfpLedger: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SEGMENTS.map((seg, i) => {
      const from = seqFrom(i);
      const dur = seqDur(i);
      const r = (abs: number) => abs - from;
      const tt = TITLES[i];
      const glow = seg.theme === "dark" && i >= 3; // glow hijau hanya saat sudah mengarah ke solusi
      return (
        <Sequence key={i} from={from} durationInFrames={dur}>
          <Segment duration={dur} enter={seg.enter} exit={i < SEGMENTS.length - 1}>
            <Frame theme={seg.theme} index={i + 1} total={SEGMENTS.length} series={BRAND.series} handle={BRAND.handle} hashtag={BRAND.hashtag} glow={glow}>
              <Drift duration={dur}>
                <TitleBlock theme={seg.theme} title={tt.title} serif={tt.serif} tone={tt.tone} start={titleStart(i)} />
                {BODIES[i]({ r, i })}
              </Drift>
              {pillsFor(i).map((p, k) => (
                <CaptionPill key={k} theme={seg.theme} from={p.from} to={p.to} words={p.words} />
              ))}
            </Frame>
          </Segment>
        </Sequence>
      );
    })}
    <SoundTrack />
  </AbsoluteFill>
);
