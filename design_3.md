# design_3.md: Gaya "Paper Mono"

Panduan gaya video vertikal untuk Remotion, dibedah dari video referensi (iklan agensi growth, 60,7 detik, 640×1136, 30 fps).

Tampilannya editorial dan monokrom: kertas krem, sinar cahaya diagonal yang sangat halus, grid putus-putus di tengah, dua bunga hitam yang berputar pelan di pojok, foto/3D render hitam-putih, dan teks tebal yang muncul kata per kata dengan **blur-in**. Semua pergantian scene memakai **blur dissolve** di atas background yang tetap. Satu-satunya warna muncul di detik terakhir: kilatan koral-oranye sebelum outro gelap.

Dokumen ini berdiri sendiri. Kode di bagian 10 tinggal di-copy ke `src/design3/`.

---

## 1. Spesifikasi teknis

| | Referensi | Untuk proyek Anda |
|---|---|---|
| Resolusi | 640 × 1136 | **1080 × 1920** (semua ukuran di bawah sudah dikali 1,69) |
| FPS | 30 | **30** |
| Durasi | 60,7 dtk (56,5 dtk isi + 4 dtk outro) | 30–60 dtk |
| Audio | AAC stereo 44,1 kHz, **−16,4 LUFS** | VO + musik pad + SFX halus, target −16 LUFS |
| Jumlah scene | 26 scene + outro | ±1 scene per 2 detik |

---

## 2. Warna

Diukur dari piksel frame (median area). Video ini **100% grayscale hangat** (putihnya sedikit kuning, hitamnya sedikit cokelat). Warna hanya muncul di transisi outro.

### Palet utama

| Token | Hex | Dipakai untuk |
|---|---|---|
| `paper` | **`#FEFCF6`** | Background utama (krem hangat, bukan putih murni) |
| `paperShade` | `#FAF8F2` | Pita sinar diagonal yang sedikit lebih gelap |
| `grid` | `#DEDCD8` (≈ `rgba(40,36,30,0.14)`) | Garis grid putus-putus |
| `ink` | **`#141311`** | Keyword tebal hitam ("Nobody", "Build", "Background") |
| `inkSoft` | `#2B2926` | Label kecil ("Talks about", "They never") |
| `petal` | `#2F2F2F` | Bunga di pojok |
| `petalRim` | `#5A5856` | Tepi bunga yang sedikit lebih terang |
| `gray900` | `#3D3B39` | Awal gradasi angka (counter) |
| `gray700` | `#5F5E5C` | Atas gradasi keyword abu ("Bridge", "Automated") |
| `gray600` | `#707070` | Bidang solid (pilar), objek 3D gelap |
| `gray400` | `#9B9B99` | Bawah gradasi keyword abu |
| `gray300` | `#B5B3B1` | Akhir gradasi angka |
| `arc` | `#D9D8D5` *(perkiraan)* | Pita lengkung dekoratif di belakang objek |
| `shadow` | `rgba(20,18,16,0.28)` | Drop shadow objek |

### Gradasi teks

| Token | CSS | Contoh |
|---|---|---|
| `GRAD.ghost` | `linear-gradient(180deg, #5F5E5C 0%, #9B9B99 100%)` | "Bridge", "Problem", "Automated", "Funnel", "Right time" |
| `GRAD.number` | `linear-gradient(90deg, #2E2C2A 0%, #B5B3B1 100%)` | "10,000k" (gelap di kiri, memudar ke kanan) |

### Palet outro (hanya ±1 detik terakhir)

| Token | Hex | Momen |
|---|---|---|
| `maroon` | `#885F5A` | Tint mulai masuk ke teks dan bunga |
| `coral` | **`#F09C82`** | Puncak tint |
| `peach` | `#FDB18E` | Frame sebelum flash putih |
| `white` | `#FFFFFF` | Flash 1 frame |
| `amber` | **`#97592D`** | Puncak denyut oranye di layar gelap |
| `amberDeep` | `#593B27` | Fade naik/turun denyut |
| `outroBg` | **`#1E1E1E`** | Background outro |
| `outroBgDeep` | `#1A1A1A` | Cincin swirl gelap di outro |

**Aturan warna**
- Jangan pakai warna selama isi video. Semua foto/3D dibuat grayscale (`filter: grayscale(1)`).
- Kontras dibuat oleh **hitam vs abu-gradasi**: dalam satu headline, satu kata `ink` solid dan satu kata `ghost` abu (contoh: **Build** hitam, **Bridge** abu).
- Warna brand Anda cukup dipakai di outro (ganti `coral/amber`), sehingga terasa seperti "reveal".

---

## 3. Tipografi

**Font: Montserrat** (geometric sans; terlihat dari "y" berekor lurus, "g" satu tingkat, "a" dua tingkat, dan "t" yang lebar). Pasang `@fontsource/montserrat` agar aman di-render offline. Logo memakai font custom (bukan bagian dari sistem).

| Peran | Ukuran @1080 | Weight | Warna | Contoh |
|---|---|---|---|---|
| `label` | 44 px | 500 Medium | `inkSoft` | "They never", "Talks about", "Why now" |
| `mid` | 64 px | 500 Medium | `ink` | "the", "Is the", "To try" |
| `key` | 112 px | 700 Bold | `ink` | "Nobody", "Build", "Obsessed", "Converts" |
| `ghost` | 112 px | 700 Bold | `GRAD.ghost` | "Problem", "Automated", "Funnel" |
| `hero` | 150 px | 700 Bold | `ink` / `GRAD.ghost` | "Bridge", "Background" |
| `number` | 150 px | 700 Bold, `tabular-nums` | `GRAD.number` | "10,000k" |
| `phrase` | 56 px | 500 + 700 | `ink` | "No **sequence**", "No **warm up**" (frasa tunggal di tengah) |

- Letter-spacing: `-0.02em` untuk `key/hero`, `-0.01em` untuk label.
- Line-height **0,95**: label kecil hampir menempel di atas keyword.
- Teks rata tengah (default). Pada scene dengan objek besar, label kadang rata kiri terhadap keyword ("They never" sejajar dengan huruf B di "Build").

**Struktur headline 3 tingkat (ciri paling khas)**
```
They never          ← label (kecil, Medium)
Build the           ← key hitam + mid
Bridge              ← hero abu-gradasi
```
Variasi lain:
- 2 tingkat: `label` di atas + `key` ("Talks about" di bawah "Nobody" juga boleh: label di bawah).
- Sandwich: `label + key` di atas objek, lalu `label + hero` di bawah objek ("A quiet **Automated** / [ilustrasi] / Journey in the **Background**").
- Frasa tunggal kecil di tengah layar kosong ("No **sequence**"): ini scene "napas" yang cepat.

---

## 4. Elemen visual (layer dari belakang ke depan)

1. **Kertas krem** `#FEFCF6`.
2. **Pita sinar diagonal**: pita lebar dan sangat lembut (`#FEFCF6` ↔ `#FAF8F2`), miring **40°** ("\\" dari kiri atas ke kanan bawah), periode ±700 px. Kontrasnya hanya ±2%, jadi terasa seperti cahaya jendela.
3. **Grid putus-putus**: sel 142 px, garis 2 px, dash 10/10, hanya terlihat di tengah (mask radial elips ±45% × 30%, memudar ke tepi).
4. **Dua bunga 4 kelopak** di pojok kiri-atas dan kanan-bawah: pusatnya tepat di sudut, panjang kelopak ±270 px, warna `#2F2F2F` dengan tepi sedikit terang. **Berputar searah jarum jam ±10°/detik tanpa henti** sepanjang video.
5. **Logo** kecil di tengah atas (y ≈ 120–195 px, lebar ±300 px), selalu tampil.
6. **Objek utama** (1 per scene): foto cutout atau render 3D grayscale, dengan **drop shadow lembut** di bawahnya. Contoh: siluet pria berpikir, pria tanpa wajah, pilar ber-noise, mockup HP, jam pasir, tangan berjabat, bidak catur, bola lampu.
7. **Pita lengkung (arc)** abu muda di belakang objek tertentu (Problem, jam pasir, HP).
8. **Elemen depth-of-field**: objek besar yang di-blur 8–14 px di tepi frame (orang di bawah, bola lampu kiri-bawah) untuk memberi kedalaman.
9. **Headline** (bagian 3).
10. **UI mini** sebagai data: counter followers dengan avatar bulat, counter "views" dengan ikon like, kartu notifikasi "New follower".

---

## 5. Ritme dan struktur

Hasil pembacaan frame per 0,1 detik (±0,2 dtk).

| Waktu | Scene | Headline | Objek / gerak |
|---|---|---|---|
| 0,0–3,4 | Hook angka | "**10,000k** / Barely any customers" | Counter 20k → 10,000k (1,5 dtk); ikon orang naik dari bawah |
| 3,5–5,0 | Relate | "Sound / **Familiar?**" | Teks saja |
| 5,0–7,3 | Masalah | "Here is the / **Problem**" | Siluet pemikir masuk dari kiri + arc |
| 7,4–8,1 | Napas | "**Nobody** / Talks about" | Teks saja |
| 8,1–11,4 | Bukti | "Most / People are so / **Obsessed**" | Pria tanpa wajah + counter views berjalan |
| 11,5–16,4 | Metafora | "They never / **Build** the / **Bridge**" … "Audience" … "They sell" | Dua pilar naik dari bawah, kerumunan vs tumpukan kotak |
| 16,5–20,2 | Alur | "They **Post**" → "People **Follow**" → "And then / **Nothing happens**" | Mockup HP, angka followers naik |
| 20,3–22,9 | Daftar negatif | "No **sequence**" → "No **warm up**" → "No **moment**" | Teks saja, ±0,9 dtk per frasa |
| 23,0–25,3 | Detail | "Where the / **Follower** / is ever / Clearly told" | 3 avatar 3D |
| 25,4–27,0 | Detail | "What the / **Product** / Does" | Tumpukan kotak |
| 27,0–28,2 | Detail | "**Who** it is for" | Kerumunan siluet |
| 28,3–30,4 | Detail | "Why now / **Is the** / Right time" | Jam pasir masuk dari kanan |
| 30,5–32,4 | Reframe | "The follow is the / **Beginning**" | HP + tangan |
| 32,4–33,4 | Reframe | "Of a / **Relationship**" | Dua tangan bergerak saling mendekat |
| 33,6–35,4 | Reframe | "Not the / End of a / **Funnel**" | Teks saja |
| 35,5–38,4 | Kontras | "The accounts converting / **Followers into** / Buyers" | Ilustrasi 3D 2 orang + laptop |
| 38,5–41,3 | Kontras | "Are not / Posting / **Harder sales** / Content" | Ikon kecil mengorbit |
| 41,4–42,4 | Napas | "They are / **Running**" | Teks saja |
| 42,5–45,2 | Solusi | "A quiet / **Automated** / … / Journey in the / **Background**" | Ilustrasi otomasi |
| 45,3–47,6 | Langkah 1 | "A new follower / **Gets welcomed**" | Kartu notifikasi |
| 47,8–49,0 | Langkah 2 | "They get / **Value**" | Bidak catur (fade dari putih) |
| 49,1–50,3 | Langkah 3 | "They get / **Context**" | 2 bola lampu (DOF) |
| 50,4–52,6 | Langkah 4 | "They get a / **Reason** / To try" | Pria duduk di kursi |
| 52,9–54,3 | Tagline 1 | "The content / **Attracts**" | Teks saja |
| 54,4–56,6 | Tagline 2 | "The system / **Converts**" | Teks saja |
| 56,7–57,3 | Transisi | Tint koral → flash putih → denyut oranye | |
| 57,3–60,7 | Outro | Logo + tagline + URL | Background gelap bercincin |

**Aturan ritme**
- Scene rata-rata **2,1 dtk** (63 frame). Scene teks saja ("napas") **0,7–1,4 dtk**.
- Kata muncul mengikuti VO (±160 kata/menit → 1 kata tiap **9–12 frame**). Label boleh muncul sekaligus, keyword selalu muncul sendiri tepat saat diucapkan.
- Pola **3 kali**: "No X / No Y / No Z" dan "They get Value / Context / Reason". Setiap item adalah 1 scene pendek dengan struktur yang identik.
- Rumus naskah: **angka hook → "Sound familiar?" → "Here is the problem" → bukti → metafora → daftar negatif → reframe ("bukan X, tapi Y") → kontras → solusi → 3 langkah → tagline 2 kalimat paralel → logo**.

---

## 6. Transisi

Tidak ada whip, slide layar, atau wipe. Background, bunga, grid, dan logo **tidak pernah ikut transisi**; hanya isi scene yang berganti.

| Nama | Durasi | Cara kerja | Dipakai |
|---|---|---|---|
| **Blur dissolve** (utama) | keluar 5 frame + jeda 0–3 frame + masuk 9 frame | Isi lama: blur 0 → 18 px, opacity → 0, scale → 1,04. Isi baru: blur 14 → 0, opacity 0 → 1, scale 1,06 → 1 | Hampir semua pergantian |
| **Fade dari putih** | 15 frame | Objek mulai overexposed (brightness 1,9, contrast 0,6, opacity 0,3) lalu normal | Bidak catur, kerumunan |
| **Slide masuk + motion blur** | 15 frame | Objek meluncur 500–600 px dari tepi, blur 16 → 0 | Jam pasir (kanan), siluet (kiri), tangan (kiri + kanan) |
| **Naik dari bawah** | 18 frame, stagger 3 frame | Objek naik 400 px dengan blur | Pilar, ikon orang |
| **Tint → flash → outro** | ±18 frame | Lihat tabel di bawah | Hanya sebelum outro |

**Urutan transisi outro (frame per frame, 30 fps)**

| Frame | Yang terjadi |
|---|---|
| 0–4 | Teks "Converts" dan bunga berubah dari hitam ke maroon `#885F5A` |
| 5–7 | Naik ke koral `#C37F6E` → `#F09C82` → peach `#FDB18E` |
| 8–9 | Semua memutih (`#F0D2C4`), lalu **flash putih penuh 1 frame** |
| 10 | Cut ke abu `#999494` lalu gelap `#272523` |
| 11–15 | Denyut oranye: `#2E2621` → `#593B27` → `#7E4E2B` → **`#97592D`** (puncak) |
| 16–19 | Turun: `#764929` → `#5A3C27` → `#302822` → **`#1E1E1E`** |
| 11–20 | Logo muncul dengan **slice/glitch reveal** (potongan horizontal dari kiri ke kanan) |
| 20+ | Tagline dan URL fade-in, tahan ±3 detik, audio meluruh |

---

## 7. Gerakan kamera

Kamera **hampir terkunci**. Rasa gerak datang dari objek, blur, dan bunga yang berputar.

1. **Locked-off + background hidup**: bunga berputar ±10°/detik dan tidak pernah berhenti, sehingga tidak ada frame yang benar-benar diam.
2. **Micro push-in**: objek utama membesar pelan 1,00 → 1,03 selama scene (sangat halus).
3. **Focus pull**: setiap masuk/keluar adalah perpindahan fokus (blur ↔ tajam), seperti lensa yang mencari fokus.
4. **Depth-of-field parallax**: objek depan yang besar dan blur bergerak sedikit lebih cepat daripada objek tengah (bola lampu, orang di bawah layar).
5. **Konvergensi**: dua objek masuk dari sisi berlawanan dan berhenti saling mendekat (tangan berjabat).
6. **Data hidup**: counter terus berjalan selama scene (views 123,064 → 412,013 dalam 2,3 dtk).

---

## 8. Easing dan timing

| Token | Kurva | Dipakai untuk |
|---|---|---|
| `EASE.enter` | `bezier(0.22, 1, 0.36, 1)` (≈ easeOutQuint) | Blur-in kata dan objek |
| `EASE.exit` | `bezier(0.64, 0, 0.78, 0)` (≈ easeInQuint) | Blur-out keluar (cepat di akhir) |
| `EASE.slide` | `bezier(0.16, 1, 0.3, 1)` (≈ easeOutExpo) | Objek meluncur/naik; berhenti halus tanpa bounce |
| `EASE.count` | `bezier(0.33, 1, 0.68, 1)` (≈ easeOutCubic) | Counter: cepat di awal, melambat di akhir (309k → 669k → … → 9,920k → 10,000k) |
| `EASE.linear` | linear | Rotasi bunga, counter views yang terus naik |

| Token timing | Frame | Keterangan |
|---|---|---|
| `T.wordIn` | 9 | Blur-in 1 kata |
| `T.wordOut` | 5 | Blur-out (keluar lebih cepat daripada masuk) |
| `T.wordGap` | 10 | Jarak default antar-kata jika tidak sinkron VO |
| `T.objIn` | 15 | Objek masuk |
| `T.objOut` | 5 | Objek keluar |
| `T.gap` | 2 | Layar "kosong" antar-scene (hanya background) |
| `T.counter` | 45 | Counter hook (1,5 dtk) |
| `T.petalSpeed` | 0,33°/frame | ≈ 10°/detik |

**Tidak ada spring/overshoot.** Semua gerakan mendarat halus. Inilah yang membuat gayanya terasa tenang dan premium.

---

## 9. Audio dan SFX

> Catatan: audio referensi sudah tercampur, jadi bagian ini hasil analisis spektrum dan level, bukan daftar file asli.

- **Voiceover**: bahasa Inggris, pria, suara dalam, tempo ±160 kata/menit, nyaris tanpa jeda (jeda terpanjang 0,35 dtk di 52,5 dtk sebelum tagline). VO adalah elemen paling keras.
- **Musik**: pad ambient minimal dengan sub-bass rendah yang konstan dan nada sustain di ±700–1000 Hz. Tanpa drum menonjol (estimasi tempo ±80 BPM, keyakinan rendah). Musik berfungsi sebagai "lantai", bukan beat.
- **SFX**: sangat tipis. Gaya ini mengandalkan VO.

| Momen | SFX | File di `public/sfx/` | Volume |
|---|---|---|---|
| Objek masuk (slide/naik) | Whoosh pendek dan lembut, mulai 2 frame sebelum gerak | `whoosh.wav` | 0,25 |
| Keyword besar mendarat | Click/pop sangat halus (boleh tidak ada) | `pop.wav` | 0,15 |
| Counter berjalan | Tick digital rapat | `tick.wav` | 0,12 |
| Kartu notifikasi | Ding UI | `ding.wav` | 0,3 |
| 0,5 dtk sebelum flash outro | **Riser** + nada shimmer yang membengkak | `riser.wav`, `shimmer.wav` | 0,4 |
| Flash putih | **Low boom/impact** dengan ekor panjang (±2 dtk) | `impact.wav` | 0,6 |
| Outro | Nada sustain meluruh sampai senyap ±1,8 dtk sebelum video selesai | (dari musik) | fade-out |

Mixing: VO 0 dB (patokan), musik −20 dB di bawah VO, SFX −14 sampai −8 dB. Target akhir −16 LUFS.

---

## 10. Kode Remotion (copy-paste)

Install font sekali:
```bash
npm i @fontsource/montserrat
```

### `src/design3/tokens.ts`
```ts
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
```

### `src/design3/components.tsx`
```tsx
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
  logo?: string; // path di public/, mis. "logo.png"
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
      {logo && (
        <Img src={staticFile(logo)}
          style={{ position: "absolute", top: 110, left: 390, width: 300 }} />
      )}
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
      transform: `scale(${a.scale})`, lineHeight: 0.95, whiteSpace: "pre", ...VARIANT[w.v],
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
        <div key={i} style={{ display: "flex", alignItems: "baseline", gap: "0.22em" }}>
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
```

### Contoh pemakaian: `src/design3/Demo.tsx`
```tsx
import React from "react";
import { Sequence } from "remotion";
import { Counter, Headline, MediaIn, Outro, PaperBackground, Sfx, TintFlash, line } from "./components";
import { T } from "./tokens";

// Durasi scene (frame). Scene berikutnya mulai setelah exit + gap.
const S1 = 100, S2 = 45, S3 = 75, S4 = 66, OUT = 100;
const at = (...d: number[]) => d.reduce((a, b) => a + b, 0);

export const Design3Demo: React.FC = () => (
  <>
    <PaperBackground logo="logo.png">
      {/* 1. Hook angka */}
      <Sequence durationInFrames={S1}>
        <div style={{ position: "absolute", top: 780, width: "100%", textAlign: "center" }}>
          <Counter from={20} to={10000} suffix="k" exitAt={S1 - T.wordOut} />
        </div>
        <Headline top={1030} exitAt={S1 - T.wordOut}
          lines={[line("Cuma sedikit yang beli", [48, 56, 64, 72], "phrase")]} />
        <Sfx at={0} src="sfx/tick.wav" volume={0.12} />
      </Sequence>

      {/* 2. Napas */}
      <Sequence from={at(S1, T.gap)} durationInFrames={S2}>
        <Headline exitAt={S2 - T.wordOut}
          lines={[line("Kedengarannya", 0, "label"), line("Familiar?", 6, "key")]} />
      </Sequence>

      {/* 3. Headline 3 tingkat + objek naik */}
      <Sequence from={at(S1, S2, T.gap * 2)} durationInFrames={S3}>
        <Headline top={330} exitAt={S3 - T.wordOut} lines={[
          line("Mereka tidak", 0, "label"),
          [...line("Membangun", 10, "key"), ...line("sebuah", 20, "mid")],
          line("Jembatan", 30, "heroGhost"),
        ]} />
        <MediaIn src="pillar.png" enter="up" at={8} exitAt={S3 - T.objOut} y={1450} width={900} />
        <Sfx at={6} src="sfx/whoosh.wav" volume={0.25} />
      </Sequence>

      {/* 4. Tagline + tint flash */}
      <Sequence from={at(S1, S2, S3, T.gap * 3)} durationInFrames={S4}>
        <Headline lines={[line("Sistemnya", 0, "label"), line("Menjual", 8, "key")]} />
        <TintFlash at={S4 - 10} />
        <Sfx at={S4 - 18} src="sfx/riser.wav" volume={0.35} />
      </Sequence>
    </PaperBackground>

    {/* 5. Outro */}
    <Sequence from={at(S1, S2, S3, S4, T.gap * 3)} durationInFrames={OUT}>
      <Outro logo={<div style={{ fontSize: 110, fontWeight: 700, color: "#fff" }}>BRAND</div>}
        tagline="Tagline bisnis Anda" url="www.domain.com" />
      <Sfx at={0} src="sfx/impact.wav" volume={0.6} />
    </Sequence>
  </>
);
```

Daftarkan di `Root.tsx`:
```tsx
<Composition id="Design3Demo" component={Design3Demo}
  durationInFrames={100 + 45 + 75 + 66 + 100 + 6} fps={30} width={1080} height={1920} />
```

**Sinkron VO** (sama dengan alur di `src/afp/`): ambil timestamp per kata (ElevenLabs Scribe), ubah ke frame, lalu berikan sebagai array: `line("Build the", [wf(42), wf(43)], "key")`, di mana `wf(i)` = frame awal kata ke-i dikurangi frame awal scene.

---

## 11. Checklist sebelum render

- [ ] Background krem `#FEFCF6`, bukan putih murni; sinar diagonal 40° dan grid putus-putus aktif
- [ ] Bunga di 2 pojok berputar terus; logo di tengah atas
- [ ] Tidak ada warna sebelum outro; semua gambar grayscale dengan drop shadow
- [ ] Setiap headline punya kontras **hitam solid vs abu-gradasi**
- [ ] Kata muncul blur-in (9 frame) tepat saat diucapkan VO; keluar blur-out (5 frame)
- [ ] Tidak ada hard cut dan tidak ada bounce/overshoot
- [ ] 1 objek utama per scene; scene ±2 dtk, scene "napas" teks saja ±1 dtk
- [ ] Ada pola 3 kali (daftar negatif / 3 langkah)
- [ ] Penutup: tagline 2 kalimat paralel → tint koral → flash putih → outro gelap + logo
- [ ] Audio: VO dominan, musik pad pelan, impact + riser di flash, total ±−16 LUFS

---

## 12. Adaptasi cepat untuk bisnis Anda

| Bisnis | Hook angka | Daftar negatif (3x) | 3 langkah solusi | Tagline paralel | Warna outro |
|---|---|---|---|---|---|
| **AXA (asuransi)** | "Rp **250.000.000**" (counter biaya rawat inap) | "Tanpa **dana darurat** / Tanpa **proteksi** / Tanpa **rencana**" | "Kamu dapat **Perlindungan** / **Kepastian** / **Ketenangan**" | "Tabungan **mengumpulkan**. Asuransi **melindungi**." | Biru AXA `#00008F` |
| **Livya Kitchen** | "**1.000+** porsi terjual" | "Tanpa **pengawet** / Tanpa **MSG berlebih** / Tanpa **ribet**" | "Kamu dapat **Rasa** / **Gizi** / **Waktu**" | "Bahannya **segar**. Rasanya **pulang**." | Oranye hangat `#E8743B` |
| **Produk digital** | "**10.000** followers, 0 pembeli" | "Tanpa **sequence** / Tanpa **warm up** / Tanpa **momen**" | "Mereka dapat **Value** / **Konteks** / **Alasan**" | "Konten **menarik**. Sistem **menjual**." | Koral asli `#F09C82` |

> Ganti warna outro cukup lewat prop: `<TintFlash to="#E8743B" />` dan `<Outro accent="#E8743B" />`. Bagian lain tetap monokrom supaya warna brand terasa sebagai "reveal" di akhir.
