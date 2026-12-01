import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import {
  Counter, Headline, MediaIn, Outro, PaperBackground, Sfx, TintFlash, VARIANT, W, useBlurInOut,
} from "../design3/components";
import { FONT, GRAD, MONO, T } from "../design3/tokens";
import { DISCLAIMER, OUTRO_FRAMES, SCENES } from "./script";
import { HAS_VO, OUTRO_START, SCENE_START, TOTAL, exitAt, outroRel, sceneDur, wAbs, wRel } from "./timeline";

export const MONO_TOTAL = TOTAL;
const BRAND_ACCENT = "#CB9A34"; // emas brand Raymon: satu-satunya warna, hanya di outro
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* ------------------------------------------------------------------ */
/* Objek (semua digambar ulang di SVG/CSS, lalu di-grayscale MediaIn)   */
/* ------------------------------------------------------------------ */
const Shield: React.FC = () => (
  <svg viewBox="0 0 200 220" width="100%">
    <defs>
      <linearGradient id="m3sh" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#8A8987" />
        <stop offset="1" stopColor="#2C2B29" />
      </linearGradient>
    </defs>
    <path d="M100 8 L182 38 V100 C182 156 146 194 100 212 C54 194 18 156 18 100 V38 Z" fill="url(#m3sh)" />
    <path d="M100 30 L160 52 V100 C160 142 134 172 100 188 Z" fill="rgba(255,255,255,0.10)" />
    <path d="M66 108 L92 134 L140 84" stroke="#F4F2EC" strokeWidth="14" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Coin: React.FC<{ size?: number }> = ({ size = 160 }) => (
  <div
    style={{
      width: size, height: size, borderRadius: size / 2, display: "grid", placeItems: "center",
      background: "radial-gradient(circle at 35% 30%, #EDEBE6, #9B9B99 55%, #4A4846)", boxShadow: "inset 0 -8px 16px rgba(0,0,0,0.25)",
      fontFamily: FONT, fontWeight: 700, fontSize: size * 0.3, color: "#3D3B39",
    }}
  >
    Rp
  </div>
);
const CoinStack: React.FC = () => (
  <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 26 }}>
    {[4, 7, 10].map((n, k) => (
      <div key={k} style={{ display: "flex", flexDirection: "column-reverse", alignItems: "center" }}>
        {Array.from({ length: n }).map((_, i) => (
          <div
            key={i}
            style={{
              width: 170, height: 34, marginTop: -10, borderRadius: "50%",
              background: i === n - 1 ? "radial-gradient(ellipse at 40% 40%, #E9E7E2, #8D8B88)" : "linear-gradient(180deg, #A9A7A3, #5F5E5C)",
              border: "2px solid #4A4846",
            }}
          />
        ))}
      </div>
    ))}
  </div>
);
const Pillar: React.FC<{ h: number }> = ({ h }) => (
  <div
    style={{
      width: 190, height: h, borderRadius: "10px 10px 0 0",
      background: `repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0 3px, transparent 3px 7px), linear-gradient(90deg, #5F5E5C, ${MONO.gray600} 45%, #3D3B39)`,
      boxShadow: "inset 0 10px 0 rgba(255,255,255,0.12)",
    }}
  />
);
const Hourglass: React.FC = () => (
  <svg viewBox="0 0 200 300" width="100%">
    <rect x="20" y="10" width="160" height="22" rx="8" fill="#3D3B39" />
    <rect x="20" y="268" width="160" height="22" rx="8" fill="#3D3B39" />
    <path d="M40 32 H160 C160 100 112 128 106 150 C112 172 160 200 160 268 H40 C40 200 88 172 94 150 C88 128 40 100 40 32 Z" fill="rgba(230,228,222,0.6)" stroke="#5F5E5C" strokeWidth="5" />
    <path d="M62 70 H138 C130 104 108 122 100 140 C92 122 70 104 62 70 Z" fill="#9B9B99" />
    <path d="M58 262 C70 220 90 206 100 200 C110 206 130 220 142 262 Z" fill="#707070" />
    <rect x="98" y="140" width="4" height="70" fill="#9B9B99" />
  </svg>
);
const Seal: React.FC = () => (
  <svg viewBox="0 0 240 300" width="100%">
    <rect x="20" y="10" width="200" height="270" rx="16" fill="#F1EFEA" stroke="#9B9B99" strokeWidth="4" />
    {[60, 90, 120, 150].map((y) => (
      <rect key={y} x="50" y={y} width={y === 150 ? 90 : 140} height="10" rx="5" fill="#B5B3B1" />
    ))}
    <circle cx="160" cy="215" r="42" fill="#5F5E5C" />
    <circle cx="160" cy="215" r="30" fill="none" stroke="#D9D8D5" strokeWidth="4" strokeDasharray="6 5" />
    <path d="M140 250 L130 292 L150 280 L160 296 L170 280 L190 292 L180 250 Z" fill="#3D3B39" />
  </svg>
);
const Arc: React.FC<{ y: number; w?: number }> = ({ y, w = 900 }) => (
  <div style={{ position: "absolute", left: 540 - w / 2, top: y - w / 2, width: w, height: w, borderRadius: "50%", border: `46px solid ${MONO.arc}`, opacity: 0.55 }} />
);
const Photo: React.FC<{ src: string; radius?: number }> = ({ src, radius = 36 }) => (
  <Img src={staticFile(src)} style={{ width: "100%", borderRadius: radius, display: "block" }} />
);

/* kata tunggal yang ikut sinkron (blur-in) */
const Wd: React.FC<{ at: number; exit: number; style: React.CSSProperties; children: React.ReactNode }> = ({ at, exit, style, children }) => {
  const a = useBlurInOut(at, exit);
  return (
    <div style={{ opacity: a.opacity, filter: `blur(${a.blur}px)`, transform: `scale(${a.scale})`, lineHeight: 0.95, ...style }}>{children}</div>
  );
};

/* ------------------------------------------------------------------ */
/* Objek per scene                                                      */
/* ------------------------------------------------------------------ */
type ObjCtx = { i: number; at: number; ex: number; w: (k: number) => number };
const OBJECTS: Record<string, (c: ObjCtx) => React.ReactNode> = {
  hook: ({ ex, w }) => (
    <>
      <div style={{ position: "absolute", top: 700, width: "100%", textAlign: "center" }}>
        <Counter from={0} to={2.5} at={w(0)} dur={T.counter} exitAt={ex} prefix="Rp" suffix=" M" decimals={1} locale="id-ID" size={190} />
      </div>
      <div style={{ position: "absolute", top: 960, width: "100%", display: "flex", justifyContent: "center", gap: 18, alignItems: "baseline" }}>
        <Wd at={w(4)} exit={ex} style={VARIANT.phrase}>tanpa</Wd>
        <Wd at={w(5)} exit={ex} style={VARIANT.phraseBold}>biaya?</Wd>
      </div>
      {[0, 1, 2].map((k) => (
        <MediaIn key={k} enter="up" at={w(1) + k * 3} exitAt={ex} x={300 + k * 240} y={1420} width={170}>
          <Coin size={170} />
        </MediaIn>
      ))}
    </>
  ),
  scale: ({ at, ex }) => <ScaleObj at={at} ex={ex} />,
  shield: ({ at, ex }) => (
    <MediaIn enter="up" at={at} exitAt={ex} y={1180} width={420}>
      <Shield />
    </MediaIn>
  ),
  count287: ({ i, ex, w }) => <PremiCount i={i} ex={ex} w={w} to={287} per="Rp57,4 jt × 5" />,
  count357: ({ i, ex, w }) => <PremiCount i={i} ex={ex} w={w} to={357} per="Rp71,4 jt × 5" />,
  pillars: ({ at, ex }) => (
    <>
      {[0, 1, 2].map((k) => (
        <MediaIn key={k} enter="up" at={at + k * 3} exitAt={ex} x={300 + k * 240} y={1480 - [60, 0, 120][k] / 2} width={190}>
          <Pillar h={[460, 580, 700][k]} />
        </MediaIn>
      ))}
    </>
  ),
  hourglass: ({ at, ex }) => (
    <MediaIn enter="right" at={at} exitAt={ex} y={1300} width={340}>
      <Hourglass />
    </MediaIn>
  ),
  road: ({ at, ex }) => (
    <MediaIn src="img/jalan.jpg" enter="left" at={at} exitAt={ex} y={1280} width={600} style={{ borderRadius: 40, overflow: "hidden" }} />
  ),
  compare: ({ ex, w }) => (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 10, fontFamily: FONT }}>
      <Wd at={w(0)} exit={ex} style={VARIANT.label}>Modal 5 tahun</Wd>
      <Counter from={0} to={644} at={w(1)} dur={40} exitAt={ex} prefix="Rp" suffix=" jt" size={150} />
      <div style={{ height: 60 }} />
      <Wd at={w(7)} exit={ex} style={VARIANT.label}>Balik dari AFP</Wd>
      <Counter from={0} to={650} at={w(8)} dur={40} exitAt={ex} prefix="Rp" suffix=" jt" size={150} gradient={false} />
      <div style={{ height: 40 }} />
      <Wd at={w(12)} exit={ex} style={{ ...VARIANT.phraseBold }}>+Rp5,83 jt</Wd>
    </AbsoluteFill>
  ),
  family: ({ at, ex }) => (
    <MediaIn src="img/keluarga.jpg" enter="white" at={at} exitAt={ex} y={1330} width={560} style={{ borderRadius: 40, overflow: "hidden" }} />
  ),
  shield2: ({ at, ex }) => (
    <MediaIn enter="white" at={at} exitAt={ex} y={1200} width={400}>
      <Shield />
    </MediaIn>
  ),
  coins: ({ at, ex }) => (
    <MediaIn enter="up" at={at} exitAt={ex} y={1240} width={620}>
      <CoinStack />
    </MediaIn>
  ),
  seal: ({ at, ex }) => (
    <MediaIn enter="white" at={at} exitAt={ex} y={1230} width={380}>
      <Seal />
    </MediaIn>
  ),
};

/** timbangan masuk dari kiri, dengan pita lengkung (arc) di belakang */
const ScaleObj: React.FC<{ at: number; ex: number }> = ({ at, ex }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at, at + 15, ex, ex + 5], [0, 0.6, 0.6, 0], clamp);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, opacity: o }}>
        <Arc y={1270} />
      </div>
      <MediaIn src="img/timbangan.jpg" enter="left" at={at} exitAt={ex} y={1270} width={780} style={{ borderRadius: 40, overflow: "hidden" }} />
    </>
  );
};

const PremiCount: React.FC<{ i: number; ex: number; w: (k: number) => number; to: number; per: string }> = ({ ex, w, to, per }) => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 18 }}>
    <div style={{ height: 70 }} />
    <Counter from={0} to={to} at={w(4)} dur={T.counter} exitAt={ex} prefix="Rp" suffix=" jt" size={190} />
    <Wd at={w(1)} exit={ex} style={{ ...VARIANT.phrase, color: MONO.inkSoft }}>{per}</Wd>
  </AbsoluteFill>
);

/* ------------------------------------------------------------------ */
/* Logo & disclaimer (tetap, tidak ikut transisi)                       */
/* ------------------------------------------------------------------ */
const LogoMark: React.FC<{ color?: string; size?: number }> = ({ color = MONO.ink, size = 34 }) => (
  <div style={{ textAlign: "center", fontFamily: FONT, color }}>
    <div style={{ fontWeight: 700, fontSize: size, letterSpacing: "0.32em", marginRight: "-0.32em" }}>RAYMON</div>
    <div style={{ fontWeight: 500, fontSize: size * 0.42, letterSpacing: "0.28em", marginTop: 6, opacity: 0.7 }}>PROTEKSI · WARISAN</div>
  </div>
);
const Chrome: React.FC = () => {
  const f = useCurrentFrame();
  const d = interpolate(f, [SCENE_START[2], SCENE_START[2] + 15], [0, 1], clamp);
  return (
    <>
      <div style={{ position: "absolute", top: 118, width: "100%" }}>
        <LogoMark />
      </div>
      <div style={{ position: "absolute", top: 232, width: "100%", textAlign: "center", fontFamily: FONT, fontSize: 21, color: MONO.gray600, opacity: d }}>
        {DISCLAIMER}
      </div>
    </>
  );
};

/* ------------------------------------------------------------------ */
/* Audio                                                                */
/* ------------------------------------------------------------------ */
type SfxDef = [src: string, at: number, vol: number];
const buildSfx = (): SfxDef[] => {
  const out: SfxDef[] = [];
  const tick = (from: number, dur: number) => {
    for (let f = from; f < from + dur; f += 2) out.push(["sfx/tick.wav", f, 0.12]);
  };
  SCENES.forEach((sc, i) => {
    const at = (k: number) => wAbs(i, k);
    // keyword besar mendarat: pop sangat halus
    const big = sc.lines.flat().find((l) => ["key", "hero", "heroGhost"].includes(l[1]));
    if (big) out.push(["sfx/pop.wav", at(big[2]), 0.15]);
    // objek slide/naik: whoosh 2 frame sebelum gerak
    if (sc.obj && ["scale", "pillars", "hourglass", "road", "coins", "shield"].includes(sc.obj)) {
      out.push(["sfx/whoosh.wav", at(sc.objAt ?? 0) - 2, 0.25]);
    }
  });
  tick(wAbs(0, 0), T.counter);
  tick(wAbs(4, 4), T.counter);
  tick(wAbs(7, 4), T.counter);
  tick(wAbs(13, 1), 40);
  tick(wAbs(13, 8), 40);
  out.push(["sfx/ding.wav", wAbs(8, 4), 0.3]);
  out.push(["sfx/ding.wav", wAbs(9, 4), 0.3]);
  out.push(["sfx/ding.wav", wAbs(13, 12), 0.3]);
  // outro: riser + shimmer 0,5 dtk sebelum flash, lalu impact
  out.push(["sfx/riser.wav", OUTRO_START - 48, 0.4]);
  out.push(["sfx/shimmer.wav", OUTRO_START - 15, 0.3]);
  out.push(["sfx/impact.wav", OUTRO_START, 0.6]);
  return out;
};
const SFX = buildSfx();

const musicVol = (f: number) =>
  interpolate(f, [0, 15, OUTRO_START + 40, TOTAL - 54], [0, 0.12, 0.12, 0], clamp);

/* ------------------------------------------------------------------ */
export const AfpMono: React.FC = () => {
  const N = SCENES.length;
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={OUTRO_START}>
        <PaperBackground>
          <Chrome />
          {SCENES.map((sc, i) => {
            const dur = sceneDur(i);
            const ex = exitAt(i);
            const w = (k: number) => wRel(i, k);
            const lines: W[][] = sc.lines.map((ln) => ln.map(([t, v, k]) => ({ t: t.replace(/~/g, " "), v, at: w(k) })));
            return (
              <Sequence key={i} from={SCENE_START[i]} durationInFrames={dur}>
                {sc.obj && OBJECTS[sc.obj]({ i, at: w(sc.objAt ?? 0), ex, w })}
                {lines.length > 0 && <Headline lines={lines} exitAt={ex} top={sc.top} />}
                {i === N - 1 && <TintFlash at={dur - 10} to={BRAND_ACCENT} />}
              </Sequence>
            );
          })}
        </PaperBackground>
      </Sequence>
      <Sequence from={OUTRO_START} durationInFrames={OUTRO_FRAMES}>
        <Outro
          logo={<LogoMark color="#FFFFFF" size={84} />}
          tagline="Chat 0812 8909 0202 · ketik ILUSTRASI"
          url={DISCLAIMER}
          accent="#8A6418"
        />
        <OutroCta />
      </Sequence>
      <Audio src={staticFile("music3.wav")} volume={musicVol} />
      {HAS_VO && <Audio src={staticFile("vo3.wav")} />}
      {SFX.map(([src, at, vol], k) => (
        <Sfx key={k} at={at} src={src} volume={vol} />
      ))}
    </AbsoluteFill>
  );
};

/** CTA tambahan di outro: tombol pil emas yang muncul saat "Chat Raymon" diucapkan */
const OutroCta: React.FC = () => {
  const f = useCurrentFrame();
  const at = outroRel(3);
  const p = interpolate(f, [at, at + 12], [0, 1], { ...clamp });
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-end", paddingBottom: 380 }}>
      <div
        style={{
          opacity: p, filter: `blur(${(1 - p) * 10}px)`, padding: "26px 56px", borderRadius: 999, fontFamily: FONT, fontWeight: 700,
          fontSize: 40, color: "#1E1E1E", background: `linear-gradient(90deg, ${BRAND_ACCENT}, #E9C56A)`,
        }}
      >
        Minta ilustrasi resmi
      </div>
    </AbsoluteFill>
  );
};

// pastikan GRAD terpakai (gradasi angka dipakai lewat Counter)
void GRAD;
