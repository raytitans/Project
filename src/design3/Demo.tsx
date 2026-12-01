import React from "react";
import { Sequence } from "remotion";
import { Counter, Headline, MediaIn, Outro, PaperBackground, Sfx, TintFlash, line } from "./components";
import { FONT, MONO, T } from "./tokens";

/** Logo teks sementara. Ganti dengan logo="logo.png" (file di public/). */
const TextLogo: React.FC<{ dark?: boolean; size?: number }> = ({ dark = true, size = 46 }) => (
  <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: size, letterSpacing: "0.06em", lineHeight: 0.9,
    color: dark ? MONO.ink : "#FFFFFF", textAlign: "center" }}>
    BRAND<br /><span style={{ fontSize: size * 0.62, letterSpacing: "0.3em" }}>STUDIO</span>
  </div>
);

/** Pilar ber-noise (pengganti gambar) untuk scene "Jembatan". */
const Pillar: React.FC<{ h: number; w: number }> = ({ h, w }) => (
  <div style={{
    width: w, height: h, backgroundColor: MONO.gray600,
    backgroundImage: "radial-gradient(rgba(0,0,0,0.35) 1px, transparent 1.4px)",
    backgroundSize: "6px 6px",
  }} />
);

// Durasi scene (frame @30fps)
export const D3 = { hook: 100, breath: 42, bridge: 96, list: 84, steps: 108, tag: 72, outro: 105 };
const ORDER = [D3.hook, D3.breath, D3.bridge, D3.list, D3.steps, D3.tag];
const start = (i: number) => ORDER.slice(0, i).reduce((a, b) => a + b + T.gap, 0);
// Outro langsung setelah flash putih (tanpa gap), seperti referensi.
const OUTRO_FROM = start(ORDER.length - 1) + D3.tag;
export const DESIGN3_DURATION = OUTRO_FROM + D3.outro;

export const Design3Demo: React.FC = () => (
  <>
    <PaperBackground logo={<TextLogo />}>
      {/* 1. Hook angka */}
      <Sequence from={start(0)} durationInFrames={D3.hook}>
        <div style={{ position: "absolute", top: 760, width: "100%", textAlign: "center" }}>
          <Counter from={20} to={10000} suffix="k" exitAt={D3.hook - T.wordOut} />
        </div>
        <Headline top={1010} exitAt={D3.hook - T.wordOut}
          lines={[line("Tapi hampir tidak ada pembeli", [50, 58, 64, 72, 80], "phrase")]} />
        <Sfx at={0} src="sfx/tick.wav" volume={0.12} />
      </Sequence>

      {/* 2. Napas */}
      <Sequence from={start(1)} durationInFrames={D3.breath}>
        <Headline exitAt={D3.breath - T.wordOut}
          lines={[line("Kedengarannya", 0, "label"), line("Familiar?", 6, "key")]} />
      </Sequence>

      {/* 3. Headline 3 tingkat + pilar naik */}
      <Sequence from={start(2)} durationInFrames={D3.bridge}>
        <Headline top={330} exitAt={D3.bridge - T.wordOut} lines={[
          line("Mereka tidak", 0, "label"),
          [...line("Membangun", 10, "key"), ...line("sebuah", 20, "mid")],
          line("Jembatan", 30, "heroGhost"),
        ]} />
        <MediaIn enter="up" at={8} exitAt={D3.bridge - T.objOut} x={220} y={1500} width={440} shadow={false}>
          <Pillar w={440} h={700} />
        </MediaIn>
        <MediaIn enter="up" at={14} exitAt={D3.bridge - T.objOut} x={900} y={1600} width={360} shadow={false}>
          <Pillar w={360} h={560} />
        </MediaIn>
        <Sfx at={6} src="sfx/whoosh.wav" volume={0.25} />
      </Sequence>

      {/* 4. Daftar negatif 3x (frasa tunggal di tengah) */}
      <Sequence from={start(3)} durationInFrames={D3.list}>
        {["urutan", "pemanasan", "momen"].map((k, i) => (
          <Sequence key={k} from={i * 28} durationInFrames={28} layout="none">
            <Headline exitAt={28 - T.wordOut}
              lines={[[...line("Tanpa", 0, "phrase"), ...line(k, 4, "phraseBold")]]} />
          </Sequence>
        ))}
      </Sequence>

      {/* 5. Tiga langkah: "Mereka dapat X" */}
      <Sequence from={start(4)} durationInFrames={D3.steps}>
        {["Value", "Konteks", "Alasan"].map((k, i) => (
          <Sequence key={k} from={i * 36} durationInFrames={36} layout="none">
            <Headline top={560} exitAt={36 - T.wordOut}
              lines={[line("Mereka dapat", 0, "label"), line(k, 6, "hero")]} />
            <MediaIn enter={i === 0 ? "white" : i === 1 ? "right" : "up"} at={2} exitAt={36 - T.objOut}
              x={540} y={1250} width={380}>
              <div style={{ width: 380, height: 380, borderRadius: "50%",
                background: "radial-gradient(circle at 35% 30%, #F2F2F2, #8A8A8A 55%, #2F2F2F)" }} />
            </MediaIn>
          </Sequence>
        ))}
        <Sfx at={34} src="sfx/whoosh.wav" volume={0.2} />
        <Sfx at={70} src="sfx/whoosh.wav" volume={0.2} />
      </Sequence>

      {/* 6. Tagline + tint flash */}
      <Sequence from={start(5)} durationInFrames={D3.tag}>
        <Headline lines={[line("Sistemnya", 0, "label"), line("Menjual", 8, "key")]} />
        <TintFlash at={D3.tag - 10} />
        <Sfx at={D3.tag - 20} src="sfx/riser.wav" volume={0.35} />
      </Sequence>
    </PaperBackground>

    {/* 7. Outro gelap */}
    <Sequence from={OUTRO_FROM} durationInFrames={D3.outro}>
      <Outro logo={<TextLogo dark={false} size={110} />} tagline="Tagline bisnis Anda" url="www.domain.com" />
      <Sfx at={0} src="sfx/impact.wav" volume={0.6} />
    </Sequence>
  </>
);
