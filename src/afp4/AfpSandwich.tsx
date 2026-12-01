// Video teaser "Putuskan Rantai Sandwich" (gaya "Midnight Gold", design_4.md). Versi tanpa VO.
import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Counter, GlassCard, Scene, ThemeProvider, Transition } from "../design/components";
import { EASE, SPRING } from "../design/tokens";
import {
  Background4,
  BlurredAmount,
  BrushWipe,
  ChainBreak,
  ChatIcon,
  CoinsIcon,
  Disclaimer,
  GoldFrame,
  Halftone,
  Kicker,
  LockIcon,
  NewsCard,
  SandwichStack,
  SerifTitle,
  ShieldIcon,
  Watermark,
} from "../design4/components";
import { FOIL, NAVY_GOLD as C, SANS, SERIF, foilText } from "../design4/tokens";

const FPS = 30;
const sec = (s: number) => Math.round(s * FPS);
export const SANDWICH_TOTAL = sec(60.5);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* Batas scene (detik): hook | 4 kartu berita | sandwich | rantai | 2 polis | garis waktu | Rp2,5 M | hitungan | CTA */
// disinkronkan dengan VO (vo4.wav, lihat vo-words.json)
const B = [0, 7.3, 24.75, 30.6, 33.85, 36.95, 41.2, 48.2, 51.85, 60.5].map(sec);
const OV = 10; // overlap transisi (frame)
/** frame lokal (di dalam Sequence scene i) untuk detik absolut s */
const startOf = (i: number) => Math.max(0, B[i] - (i === 0 ? 0 : OV));

/* ------------------------------------------------------------------ */
/* Caption kata per kata                                                */
/*   *kata* = emas tebal, ^kata^ = serif italic emas, _kata_ = kecil abu */
/*   | = baris baru, ~ = spasi di dalam satu "kata"                     */
/* ------------------------------------------------------------------ */
const Cap: React.FC<{
  text: string;
  start: number;
  y: number;
  size?: number;
  stagger?: number;
  out?: number;
}> = ({ text, start, y, size = 72, stagger = 5, out }) => {
  const frame = useCurrentFrame();
  const fadeOut = out === undefined ? 1 : interpolate(frame, [out, out + 8], [1, 0], clamp);
  const lines: { t: string; kind: "n" | "g" | "s" | "x" }[][] = [[]];
  text.split(" ").forEach((raw) => {
    let w = raw;
    if (w.startsWith("|")) {
      lines.push([]);
      w = w.slice(1);
    }
    if (!w) return;
    let kind: "n" | "g" | "s" | "x" = "n";
    if (/^\*.*\*[.,?!…]*$/.test(w)) kind = "g";
    else if (/^\^.*\^[.,?!…]*$/.test(w)) kind = "s";
    else if (/^_.*_[.,?!…]*$/.test(w)) kind = "x";
    if (kind !== "n") w = w.replace(/^[*^_]/, "").replace(/[*^_]([.,?!…]*)$/, "$1");
    lines[lines.length - 1].push({ t: w.replace(/~/g, " "), kind });
  });
  let i = -1;
  return (
    <div
      style={{
        position: "absolute",
        top: y,
        left: 70,
        right: 70,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: fadeOut,
      }}
    >
      {lines.map((ln, li) => (
        <div key={li} style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "baseline" }}>
          {ln.map((w) => {
            i++;
            const t0 = start + i * stagger;
            const p = interpolate(frame, [t0, t0 + 9], [0, 1], { ...clamp, easing: EASE.out });
            const base: React.CSSProperties = {
              display: "inline-block",
              marginRight: "0.24em",
              opacity: p,
              transform: `translateY(${(1 - p) * 36}px) scale(${0.86 + 0.14 * p})`,
              filter: `blur(${(1 - p) * 8}px)`,
              lineHeight: 1.18,
              whiteSpace: "pre",
            };
            if (w.kind === "s")
              return (
                <span key={i} style={foilText({ ...base, fontFamily: SERIF, fontStyle: "italic", fontSize: size * 1.32, paddingRight: 8 })}>
                  {w.t}
                </span>
              );
            return (
              <span
                key={i}
                style={{
                  ...base,
                  fontFamily: SANS,
                  fontWeight: w.kind === "g" ? 700 : w.kind === "x" ? 500 : 600,
                  fontSize: w.kind === "x" ? size * 0.72 : size,
                  color: w.kind === "g" ? C.blueBright : w.kind === "x" ? C.gray : C.white,
                  textShadow: w.kind === "g" ? `0 0 36px ${C.blue}66` : undefined,
                }}
              >
                {w.t}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

const Center: React.FC<{ y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ y, children, style }) => (
  <div style={{ position: "absolute", top: y, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", ...style }}>
    {children}
  </div>
);

const Appear: React.FC<{ f0: number; children: React.ReactNode; dy?: number; style?: React.CSSProperties }> = ({
  f0,
  children,
  dy = 34,
  style,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [f0, f0 + 11], [0, 1], { ...clamp, easing: EASE.out });
  return (
    <div style={{ opacity: p, transform: `translateY(${(1 - p) * dy}px)`, filter: `blur(${(1 - p) * 7}px)`, ...style }}>
      {children}
    </div>
  );
};

/** cap "SCAM?" yang menghantam layar */
const Stamp: React.FC<{ f0: number; text: string; size?: number }> = ({ f0, text, size = 140 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - f0, fps, config: { damping: 9, stiffness: 220, mass: 0.7 } });
  const shake = frame >= f0 && frame < f0 + 9 ? Math.sin((frame - f0) * 3) * (9 - (frame - f0)) * 2.2 : 0;
  if (frame < f0) return null;
  return (
    <div
      style={{
        opacity: Math.min(1, s * 2),
        transform: `rotate(-9deg) scale(${2.3 - 1.3 * s}) translateX(${shake}px)`,
        border: `8px solid ${C.blue}`,
        borderRadius: 22,
        padding: "6px 44px",
        fontFamily: SANS,
        fontWeight: 800,
        fontSize: size,
        letterSpacing: "0.04em",
        color: C.blueBright,
        background: "rgba(2,29,60,0.55)",
        boxShadow: `0 0 50px ${C.blue}66, inset 0 0 40px ${C.blue}33`,
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </div>
  );
};

const GoldRule: React.FC<{ f0: number; width?: number }> = ({ f0, width = 420 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [f0, f0 + 18], [0, 1], { ...clamp, easing: EASE.out });
  return (
    <div style={{ position: "relative", width, height: 18, opacity: p }}>
      <div style={{ position: "absolute", left: width / 2 - 20 - (width / 2 - 20) * p, top: 8, width: (width / 2 - 20) * p, height: 2, background: C.blue }} />
      <div style={{ position: "absolute", left: width / 2 + 20, top: 8, width: (width / 2 - 20) * p, height: 2, background: C.blue }} />
      <div style={{ position: "absolute", left: width / 2 - 7, top: 2, width: 14, height: 14, transform: "rotate(45deg)", background: C.blue }} />
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Scene 1: Hook                                                        */
/* ------------------------------------------------------------------ */
const Hook: React.FC = () => {
  const foil = foilText({ fontFamily: SANS, fontWeight: 800, fontSize: 180, letterSpacing: "-0.02em", lineHeight: 1 });
  return (
    <AbsoluteFill>
      <Cap text="Generasi *sandwich* |bisa wariskan" start={8} y={400} size={78} />
      <Center y={660}>
        <Appear f0={66}>
          <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 96, color: C.white, lineHeight: 1 }}>Aset</div>
        </Appear>
        <Appear f0={70} dy={50}>
          <div style={{ display: "flex", alignItems: "baseline" }}>
            <span style={foil}>Rp</span>
            <Counter from={0} to={2.5} startFrame={72} duration={28} decimals={1} locale="id-ID" style={foil} />
            <span style={{ ...foil, marginLeft: 22 }}>M</span>
          </div>
        </Appear>
        <Appear f0={128} style={{ marginTop: 10 }}>
          <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 92, color: C.gray, transform: "rotate(-3deg)" }}>
            …tanpa biaya?
          </div>
        </Appear>
      </Center>
      <Center y={1085}>
        <Stamp f0={189} text="SCAM?" size={126} />
      </Center>
      <Cap text="Kedengarannya *scam,* kan?" start={167} y={1415} size={64} stagger={4} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Scene 2: 4 kartu berita yang menumpuk                                */
/* ------------------------------------------------------------------ */
const CARD_F0 = [14, 205, 321, 392];
const later = (k: number) => CARD_F0.slice(k + 1);

const News: React.FC = () => (
  <AbsoluteFill>
    <Center y={300}>
      <Kicker f0={12}>FAKTA GENERASI SANDWICH</Kicker>
    </Center>
    <NewsCard
      f0={CARD_F0[0]}
      later={later(0)}
      label="FAKTA 01"
      pre="Hampir"
      stat={<Counter from={0} to={50} startFrame={CARD_F0[0] + 6} duration={30} suffix="%" />}
      headline="usia 25–45 tahun adalah generasi sandwich"
      source="Katadata Insight Center × Astra Life, 2021"
      rotate={-2}
      from="right"
    />
    <NewsCard
      f0={CARD_F0[1]}
      later={later(1)}
      label="FAKTA 02"
      stat={
        <>
          9<span style={{ fontSize: 100, fontWeight: 700, letterSpacing: 0 }}> dari </span>10
        </>
      }
      headline="pekerja menanggung hidup 2 generasi sekaligus"
      source="Survei Sun Life Indonesia, 2026"
      rotate={1.6}
      from="left"
    />
    <NewsCard
      f0={CARD_F0[2]}
      later={later(2)}
      label="FAKTA 03"
      stat={<Counter from={0} to={62} startFrame={CARD_F0[2] + 6} duration={30} suffix="%" />}
      headline="generasi sandwich berutang dalam 12 bulan terakhir"
      source="YouGov, Indonesia Personal Finance Outlook 2025"
      rotate={-1.3}
      from="right"
    />
    <NewsCard
      f0={CARD_F0[3]}
      later={later(3)}
      label="FAKTA 04"
      pre="Hanya"
      stat={<Counter from={0} to={5.43} startFrame={CARD_F0[3] + 6} duration={30} decimals={2} locale="id-ID" suffix="%" />}
      headline="rumah tangga lansia hidup dari dana pensiun"
      source="BPS, Statistik Penduduk Lanjut Usia 2025"
      rotate={2}
      from="left"
    />
  </AbsoluteFill>
);

/* ------------------------------------------------------------------ */
/* Scene 3: tumpukan sandwich 3 generasi                                */
/* ------------------------------------------------------------------ */
const Sandwich: React.FC = () => (
  <AbsoluteFill>
    <Cap text="Anda *terjepit* di~tengah." start={14} y={380} size={76} out={66} />
    <Cap text="Kalau tidak disiapkan…" start={72} y={350} size={70} stagger={7} />
    <Cap text="*anak~Anda* _berikutnya._" start={134} y={436} size={70} stagger={6} />
    <SandwichStack squeeze1={25} shift={128} squeeze2={150} />
  </AbsoluteFill>
);

/* ------------------------------------------------------------------ */
/* Scene 4: rantai patah -> sapuan kuas -> PUTUSKAN RANTAINYA           */
/* ------------------------------------------------------------------ */
const CHAIN_SNAP = 43;
const BRUSH = 52;
const TITLE = 62;
const Turn: React.FC = () => (
  <AbsoluteFill>
    <ChainBreak snap={CHAIN_SNAP} />
    <Center y={700}>
      <Kicker f0={TITLE - 4}>SAATNYA</Kicker>
      <div style={{ height: 40 }} />
      <SerifTitle f0={TITLE} lines={[{ text: "PUTUSKAN" }, { text: "RANTAINYA", foil: true }]} size={148} stagger={2} />
      <div style={{ height: 34 }} />
      <GoldRule f0={TITLE + 18} />
    </Center>
    <BrushWipe f0={BRUSH} duration={20} />
  </AbsoluteFill>
);

/* ------------------------------------------------------------------ */
/* Scene 5: 2 polis tanpa nama, mengunci jadi satu                      */
/* ------------------------------------------------------------------ */
const POLICY_LOCK = 52;
const PolicyCard: React.FC<{ n: string; title: string; sub: string; icon: React.ReactNode; f0: number }> = ({ n, title, sub, icon, f0 }) => (
  <GlassCard width={390} height={540} startFrame={f0} grid={false}>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 60, gap: 18, textAlign: "center" }}>
      {icon}
      <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 26, letterSpacing: "0.28em", color: C.blueBright, marginTop: 8 }}>{n}</div>
      <div style={{ fontFamily: SERIF, fontSize: 70, color: C.white, lineHeight: 1 }}>{title}</div>
      <div style={{ width: 60, height: 2, background: C.blue, margin: "6px 0" }} />
      <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: 30, color: C.gray, lineHeight: 1.3, padding: "0 34px" }}>{sub}</div>
    </div>
  </GlassCard>
);

const Policies: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inL = spring({ frame: frame - 16, fps, config: SPRING.soft });
  const inR = spring({ frame: frame - 24, fps, config: SPRING.soft });
  const lock = spring({ frame: frame - POLICY_LOCK, fps, config: { damping: 13, stiffness: 160, mass: 0.8 } });
  const plus = spring({ frame: frame - POLICY_LOCK - 4, fps, config: SPRING.pop });
  const xL = 315 + 30 * lock - (1 - inL) * 700;
  const xR = 765 - 30 * lock + (1 - inR) * 700;
  const seg = (k: number) => interpolate(frame, [62 + k * 7, 68 + k * 7], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Cap text="Caranya? Cukup *2~polis.*" start={6} y={360} size={76} />
      <div style={{ position: "absolute", left: xL - 195, top: 560 }}>
        <PolicyCard n="POLIS 1" title="Proteksi jiwa" sub="Warisan untuk keluarga" icon={<ShieldIcon />} f0={16} />
      </div>
      <div style={{ position: "absolute", left: xR - 195, top: 560 }}>
        <PolicyCard n="POLIS 2" title="Dana hari tua" sub="Cair saat Anda masih hidup" icon={<CoinsIcon />} f0={24} />
      </div>
      {/* lencana penyatu */}
      <div
        style={{
          position: "absolute",
          left: 540 - 46,
          top: 830 - 46,
          width: 92,
          height: 92,
          borderRadius: 92,
          background: FOIL,
          boxShadow: `0 0 50px ${C.blue}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: Math.min(1, plus * 1.5),
          transform: `scale(${0.3 + 0.7 * plus}) rotate(${(1 - plus) * -90}deg)`,
          fontFamily: SANS,
          fontWeight: 800,
          fontSize: 64,
          color: C.navy900,
        }}
      >
        +
      </div>
      <Center y={1190}>
        <Appear f0={56}>
          <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 52, color: C.white }}>
            Bayar cukup <span style={{ color: C.blueBright, fontWeight: 700 }}>5 tahun</span>
          </div>
        </Appear>
        <div style={{ display: "flex", gap: 14, marginTop: 30 }}>
          {[0, 1, 2, 3, 4].map((k) => (
            <div key={k} style={{ width: 104, height: 22, borderRadius: 11, background: "rgba(243,223,168,0.12)", overflow: "hidden", opacity: interpolate(frame, [56, 64], [0, 1], clamp) }}>
              <div style={{ width: `${seg(k) * 100}%`, height: "100%", background: FOIL, boxShadow: `0 0 14px ${C.blue}` }} />
            </div>
          ))}
        </div>
      </Center>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Scene 6: garis waktu usia, nominal cair dibuat buram                 */
/* ------------------------------------------------------------------ */
const NODES = [
  { age: 40, y: 480, title: "Mulai", at: 12 },
  { age: 45, y: 630, title: "Selesai bayar", at: 23, note: "5 tahun" },
  { age: 55, y: 800, title: "Dana cair #1", at: 35, cash: true },
  { age: 65, y: 990, title: "Dana cair #2", at: 48, cash: true },
  { age: 100, y: 1330, title: "Warisan untuk keluarga", at: 72 },
];
const LINE_X = 200;
const Timeline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lineY = interpolate(frame, [12, 72], [NODES[0].y, NODES[4].y], clamp);
  const badge = spring({ frame: frame - 104, fps, config: SPRING.pop });
  return (
    <AbsoluteFill>
      <Cap text="Dana hari tua *cair~2~kali.*" start={10} y={340} size={74} />
      {/* garis dasar + garis progres */}
      <div style={{ position: "absolute", left: LINE_X - 2, top: NODES[0].y, width: 4, height: NODES[4].y - NODES[0].y, background: "rgba(243,223,168,0.15)" }} />
      <div style={{ position: "absolute", left: LINE_X - 3, top: NODES[0].y, width: 6, height: lineY - NODES[0].y, background: FOIL, boxShadow: `0 0 16px ${C.blue}` }} />
      {/* pita 5 tahun bayar */}
      <div
        style={{
          position: "absolute",
          left: LINE_X - 14,
          top: NODES[0].y,
          width: 28,
          height: Math.max(0, Math.min(lineY, NODES[1].y) - NODES[0].y),
          borderRadius: 14,
          background: "rgba(203,154,52,0.35)",
        }}
      />
      {NODES.map((n) => {
        const s = spring({ frame: frame - n.at, fps, config: SPRING.pop });
        return (
          <React.Fragment key={n.age}>
            <div
              style={{
                position: "absolute",
                left: LINE_X - 20,
                top: n.y - 20,
                width: 40,
                height: 40,
                borderRadius: 40,
                background: n.cash || n.age === 100 ? FOIL : C.navy900,
                border: `4px solid ${C.blueBright}`,
                boxShadow: n.cash ? `0 0 30px ${C.blue}` : undefined,
                transform: `scale(${s})`,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: LINE_X + 56,
                top: n.y - 46,
                opacity: Math.min(1, s * 1.4),
                transform: `translateX(${(1 - s) * 40}px)`,
              }}
            >
              <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 26, letterSpacing: "0.22em", color: C.blueBright }}>USIA {n.age}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 4 }}>
                <div style={{ fontFamily: n.cash ? SANS : SERIF, fontWeight: n.cash ? 700 : 400, fontSize: n.cash ? 50 : 58, color: C.white, lineHeight: 1.05 }}>
                  {n.title}
                </div>
                {n.note && <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: 30, color: C.gray }}>· {n.note}</div>}
              </div>
              {n.cash && (
                <div style={{ marginTop: 12 }}>
                  <BlurredAmount f0={n.at + 8} size={38} />
                </div>
              )}
            </div>
          </React.Fragment>
        );
      })}
      {/* lencana modal balik */}
      <div
        style={{
          position: "absolute",
          left: LINE_X + 56,
          top: 1150,
          opacity: Math.min(1, badge * 1.4),
          transform: `scale(${0.5 + 0.5 * badge})`,
          transformOrigin: "0% 50%",
          padding: "16px 34px",
          borderRadius: 16,
          background: FOIL,
          boxShadow: `0 0 50px ${C.blue}88`,
          fontFamily: SANS,
          fontWeight: 800,
          fontSize: 44,
          letterSpacing: "0.06em",
          color: C.navy900,
        }}
      >
        MODAL BALIK ✓
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Scene 7: Aset Rp2,5 M, praktis gratis                                */
/* ------------------------------------------------------------------ */
const PRAKTIS = 121;
const Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const foil = foilText({ fontFamily: SANS, fontWeight: 800, fontSize: 210, letterSpacing: "-0.02em", lineHeight: 1 });
  const glow = interpolate(frame, [PRAKTIS, PRAKTIS + 6, PRAKTIS + 30], [0, 0.55, 0], clamp);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, rgba(230,193,122,${glow}) 0%, transparent 55%)` }} />
      <Center y={430}>
        <Kicker f0={10}>UNTUK KELUARGA</Kicker>
      </Center>
      <Center y={560}>
        <Appear f0={66}>
          <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 104, color: C.white, lineHeight: 1 }}>Aset</div>
        </Appear>
        <Appear f0={70} dy={50}>
          <div style={{ display: "flex", alignItems: "baseline" }}>
            <span style={foil}>Rp</span>
            <Counter from={0} to={2.5} startFrame={72} duration={30} decimals={1} locale="id-ID" style={foil} />
            <span style={{ ...foil, marginLeft: 24 }}>M</span>
          </div>
        </Appear>
      </Center>
      <Center y={930}>
        <SerifTitle f0={PRAKTIS} lines={[{ text: "praktis gratis", foil: true }]} size={150} stagger={1} />
      </Center>
      <Cap text="_Bukan~sulap._ _Cuma~hitungan._" start={165} y={1200} size={66} stagger={12} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Scene 8: hitungan lengkap dikunci (pemancing pertanyaan)             */
/* ------------------------------------------------------------------ */
const ROWS = ["Premi per tahun", "Total modal 5 tahun", "Total dana cair", "Sisa lebih (surplus)", "Bila risiko terjadi"];
const Locked: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + 0.12 * Math.max(0, Math.sin((frame - 70) / 5)) * (frame > 70 ? 1 : 0);
  return (
    <AbsoluteFill>
      <Cap text="Hitungannya? *Ada.*" start={12} y={330} size={76} stagger={28} />
      <Cap text="_Tapi~tidak~muat~di~sini._" start={60} y={430} size={70} />
      <div style={{ position: "absolute", left: 540 - 430, top: 570 }}>
        <GlassCard width={860} height={700} startFrame={14}>
          <div style={{ padding: "48px 56px", fontFamily: SANS }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ fontWeight: 600, fontSize: 28, letterSpacing: "0.26em", color: C.blueBright }}>HITUNGAN LENGKAP</div>
              <div style={{ transform: `scale(${pulse})` }}>
                <LockIcon size={52} />
              </div>
            </div>
            <div style={{ height: 2, background: C.blue, opacity: 0.5, margin: "22px 0 10px" }} />
            {ROWS.map((r, k) => (
              <Appear key={r} f0={24 + k * 9} dy={20}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "20px 0",
                    borderBottom: k < ROWS.length - 1 ? "1px solid rgba(243,223,168,0.14)" : undefined,
                  }}
                >
                  <div style={{ fontWeight: 500, fontSize: 36, color: C.white }}>{r}</div>
                  <div style={{ fontWeight: 700, fontSize: 36, color: C.white, filter: "blur(9px)" }}>
                    {k === 4 ? "Rp8,88 M" : "Rp888.888.888"}
                  </div>
                </div>
              </Appear>
            ))}
          </div>
        </GlassCard>
      </div>
      <Center y={1320}>
        <Appear f0={80}>
          <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 56, color: C.blueBright }}>
            Mau lihat angkanya?
          </div>
        </Appear>
      </Center>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Scene 9: CTA (ditahan ±5 dtk)                                        */
/* ------------------------------------------------------------------ */
const Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = spring({ frame: frame - 12, fps, config: SPRING.pop });
  const big: React.CSSProperties = { fontFamily: SANS, fontWeight: 800, fontSize: 168, lineHeight: 1, letterSpacing: "0.01em" };
  const card = spring({ frame: frame - 100, fps, config: SPRING.soft });
  return (
    <AbsoluteFill>
      <Center y={340}>
        <div style={{ ...big, color: C.white, opacity: Math.min(1, v * 1.5), transform: `translateY(${(1 - v) * 80}px) scale(${0.7 + 0.3 * v})` }}>
          VALID <span style={{ color: C.blue, fontWeight: 300 }}>/</span>
        </div>
        <div style={{ height: 26 }} />
        <Stamp f0={63} text="SCAM??" size={150} />
      </Center>
      <Cap text="Coba komentar / |WA saya *jawabanmu?*" start={83} y={930} size={66} stagger={4} />
      <div
        style={{
          position: "absolute",
          left: 540 - 400,
          top: 1180,
          width: 800,
          opacity: Math.min(1, card * 1.4),
          transform: `translateY(${(1 - card) * 60}px)`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 34,
            padding: "34px 44px",
            borderRadius: 30,
            background: "rgba(2,22,46,0.78)",
            border: `2px solid ${C.blue}`,
            boxShadow: `0 0 60px ${C.blue}44`,
          }}
        >
          <ChatIcon size={110} />
          <div>
            <div style={{ fontFamily: SERIF, fontSize: 84, letterSpacing: "0.14em", color: C.white, lineHeight: 1 }}>RAYMON</div>
            <div style={foilText({ fontFamily: SANS, fontWeight: 700, fontSize: 56, marginTop: 8, letterSpacing: "0.02em" })}>
              WA 0812 8909 0202
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Daftar scene                                                          */
/* ------------------------------------------------------------------ */
type SceneDef = { enter: Transition; exit: Transition; el: React.ReactNode };
const SCENES: SceneDef[] = [
  { enter: "none", exit: "pushIn", el: <Hook /> },
  { enter: "pushIn", exit: "tilt", el: <News /> },
  { enter: "tilt", exit: "zoomOut", el: <Sandwich /> },
  { enter: "zoomOut", exit: "depthBlur", el: <Turn /> },
  { enter: "depthBlur", exit: "depthBlur", el: <Policies /> },
  { enter: "depthBlur", exit: "zoomOut", el: <Timeline /> },
  { enter: "zoomOut", exit: "depthBlur", el: <Hero /> },
  { enter: "depthBlur", exit: "zoomOut", el: <Locked /> },
  { enter: "zoomOut", exit: "none", el: <Cta /> },
];

/* ------------------------------------------------------------------ */
/* Audio: musik + SFX (frame absolut). VO belum ada.                    */
/* ------------------------------------------------------------------ */
type Sfx = [file: string, frame: number, volume: number];
const L = (i: number, f: number) => startOf(i) + f; // frame lokal scene i -> absolut
const SFX: Sfx[] = [
  // transisi antar-scene
  ...B.slice(1, -1).map((b): Sfx => ["sfx/whoosh.wav", b - OV - 3, 0.35]),
  // 1 hook
  ["sfx/pop.wav", L(0, 8), 0.3],
  ["sfx/shimmer.wav", L(0, 68), 0.25],
  ["sfx2/stamp.wav", L(0, 189), 0.7],
  ["sfx/impact.wav", L(0, 189), 0.55],
  // 2 kartu berita
  ...CARD_F0.flatMap((f): Sfx[] => [
    ["sfx/whoosh.wav", L(1, f - 4), 0.3],
    ["sfx4/paper.wav", L(1, f + 4), 0.55],
    ["sfx4/marker.wav", L(1, f + 26), 0.45],
  ]),
  // 3 sandwich
  ["sfx4/rumble.wav", L(2, 25), 0.6],
  ["sfx/whoosh.wav", L(2, 128), 0.35],
  ["sfx4/rumble.wav", L(2, 150), 0.45],
  // 4 rantai patah + kuas + judul
  ["sfx4/chain.wav", L(3, CHAIN_SNAP), 0.8],
  ["sfx/impact.wav", L(3, CHAIN_SNAP), 0.45],
  ["sfx4/brush.wav", L(3, BRUSH), 0.6],
  ["sfx/shimmer.wav", L(3, TITLE + 4), 0.35],
  // 5 dua polis
  ["sfx/shimmer.wav", L(4, 16), 0.25],
  ["sfx/shimmer.wav", L(4, 24), 0.2],
  ["sfx4/lock.wav", L(4, POLICY_LOCK), 0.6],
  ["sfx/pop.wav", L(4, POLICY_LOCK + 4), 0.35],
  ...[0, 1, 2, 3, 4].map((k): Sfx => ["sfx/tick.wav", L(4, 62 + k * 7), 0.3]),
  // 6 garis waktu
  ...NODES.map((n): Sfx => [n.cash ? "sfx/ding.wav" : "sfx/pop.wav", L(5, n.at), n.cash ? 0.35 : 0.3]),
  ["sfx/cash.wav", L(5, 104), 0.4],
  // 7 Rp2,5 M
  ["sfx/riser.wav", L(6, PRAKTIS) - sec(1.6), 0.3],
  ["sfx/impact.wav", L(6, PRAKTIS), 0.55],
  ["sfx/shimmer.wav", L(6, PRAKTIS + 2), 0.35],
  // 8 hitungan terkunci
  ...ROWS.map((_, k): Sfx => ["sfx/pop.wav", L(7, 24 + k * 9), 0.25]),
  ["sfx4/lock.wav", L(7, 70), 0.45],
  // 9 CTA
  ["sfx/pop.wav", L(8, 12), 0.4],
  ["sfx2/stamp.wav", L(8, 63), 0.7],
  ["sfx/impact.wav", L(8, 63), 0.5],
  ["sfx/shimmer.wav", L(8, 100), 0.3],
];
// tick untuk counter angka
const TICKS: number[] = [];
[
  [L(0, 72), 28],
  [L(1, CARD_F0[0] + 6), 30],
  [L(1, CARD_F0[2] + 6), 30],
  [L(1, CARD_F0[3] + 6), 30],
  [L(6, 72), 30],
].forEach(([f0, len]) => {
  for (let f = f0; f < f0 + len; f += 3) TICKS.push(f);
});

const MUSIC_VOL = 0.15; // di bawah VO
const SFX_GAIN = 0.8;

const SoundTrack: React.FC = () => (
  <>
    <Audio src={staticFile("vo4.wav")} volume={1} />
    <Audio src={staticFile("music4.wav")} volume={MUSIC_VOL} />
    {SFX.map(([file, f, v], i) => (
      <Sequence key={`s${i}`} from={Math.max(0, f)}>
        <Audio src={staticFile(file)} volume={v * SFX_GAIN} />
      </Sequence>
    ))}
    {TICKS.map((f, i) => (
      <Sequence key={`t${i}`} from={f} durationInFrames={4}>
        <Audio src={staticFile("sfx/tick.wav")} volume={0.12} />
      </Sequence>
    ))}
  </>
);

/* ------------------------------------------------------------------ */
export const AfpSandwich: React.FC = () => {
  const frame = useCurrentFrame();
  const halftone = interpolate(frame, [0, 20, B[3] - 20, B[3] + 5], [0, 0.22, 0.22, 0], clamp);
  return (
    <ThemeProvider palette={C}>
      <Background4>
        <Halftone opacity={halftone} />
        {SCENES.map((sc, i) => {
          const from = startOf(i);
          const dur = B[i + 1] - from;
          return (
            <Sequence key={i} from={from} durationInFrames={dur}>
              <Scene duration={dur} enter={sc.enter} exit={sc.exit} enterFrames={OV} exitFrames={OV}>
                {sc.el}
              </Scene>
            </Sequence>
          );
        })}
        <Sequence from={B[4]}>
          <Disclaimer />
        </Sequence>
        <GoldFrame />
        <Watermark />
        <SoundTrack />
      </Background4>
    </ThemeProvider>
  );
};

