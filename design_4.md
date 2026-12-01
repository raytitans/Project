# design_4.md: Gaya "Midnight Gold"

Panduan gaya video vertikal untuk video teaser **"Putuskan Rantai Sandwich"** (2 polis asuransi jiwa, tanpa nama produk dan perusahaan).

Dasarnya adalah **design.md ("Midnight Electric")**, satu-satunya versi yang sudah jadi dengan VO dan durasinya pas. Kinetic typography kata per kata, kartu kaca, dan transisi kamera tanpa hard cut tetap dipakai. Yang diganti adalah nuansanya:

- warna menjadi **navy, emas antik, dan ivory** yang klasik (bukan biru elektrik);
- **serif elegan** untuk kata-kata penting;
- **metafora sandwich tiga generasi** yang "rantainya diputus".

Status: **panduan saja, belum ada kode**. Kode nanti di `src/design4/` dan `src/afp4/`.

---

## 0. Bedah 3 referensi Pinterest

| Ref | Isi | Yang diambil | Yang tidak diambil |
|---|---|---|---|
| **1. "Generasi Sandwich"** | Judul tebal sans, ilustrasi sandwich, lingkaran beige, titik halftone emas di pojok, frasa "PUTUSKAN RANTAINYA" | Metafora sandwich, frasa **"Putuskan rantainya"** sebagai titik balik, tekstur **halftone emas**, kartu beige | Clip-art sandwich kartun (terlalu murah untuk target 35–45 dan tema warisan). Diganti tumpukan 3 lapis abstrak. |
| **2. "Navy & Gold"** | Navy pekat, serif kapital dengan spasi lebar, garis tipis emas, ornamen daun, bingkai emas, tekstur satin | Palet, **serif kapital + garis emas tipis**, **bingkai emas** di tepi layar, kilau satin halus di background | Huruf script/latin tegak bersambung (susah dibaca di HP). Diganti serif *italic*. |
| **3. Sapuan kuas** | Navy, warm beige, soft gold, tekstur cat tebal | Warna **warm beige** untuk kartu, **transisi sapuan kuas** navy ↔ beige di titik balik masalah → solusi | Tekstur cat penuh layar (terlalu ramai di belakang teks) |

---

## 1. Spesifikasi teknis

| | Nilai |
|---|---|
| Resolusi | **1080 × 1920**, 30 fps |
| Durasi | **±62 dtk** (isi ±57 dtk + CTA ditahan 5 dtk) |
| Platform | IG Reels, Threads, WA broadcast (1 versi untuk semua) |
| Ekspor | H.264 + AAC 128 kbps, video ±1,8 Mbps → **target ≤15 MB** agar WA tidak mengompres terlalu berat |
| Audio | VO (ElevenLabs "Janu – Calm Narrator") + musik + SFX, target −14 s/d −16 LUFS |

---

## 2. Warna

Gabungan warna brand (navy #021D3C, emas #CB9A34, krem #FAFAF5) dengan referensi 2 dan 3. Nama token mengikuti `GOLD` di `src/design/tokens.ts` (key `blue*` = warna aksen), jadi semua komponen design.md langsung bisa dipakai.

| Token | Hex | Sumber | Dipakai untuk |
|---|---|---|---|
| `black` | `#0D1B2A` | Ref 2 Navy Blue | Background terdalam, vignette |
| `navy900` | **`#021D3C`** | Brand | Background utama |
| `navy800` | `#0A2647` | | Gradasi background |
| `navy700` | `#1B365D` | Ref 2 Ocean Blue | Sinar diagonal, kartu kaca |
| `navy600` | `#1F2A44` | Ref 3 Navy | Bayangan kartu |
| `blue` (aksen) | **`#CB9A34`** | Brand ≈ Ref 2 Antique Gold `#C99A47` | Keyword, angka hero, garis bingkai |
| `blueBright` | `#E6C17A` | Ref 2 Champagne Gold | Highlight, kilau, ikon |
| `blueHighlight` | `#F3DFA8` | | Rim light, stabilo |
| `blueDeep` | `#1B365D` | | Glow navy di kartu |
| `blueGlow` | `#8A6418` | | Emas gelap untuk gradasi foil |
| `white` | **`#FAFAF5`** | Brand | Teks utama |
| `gray` | `#A8B0BE` | | Kata kecil, label sumber |
| `ivory` *(baru)* | `#F5EBDD` | Ref 2 Ivory | Kartu "berita" |
| `beige` *(baru)* | `#E8DCC8` | Ref 3 Warm Beige | Sapuan kuas, kartu sekunder |
| `ink` *(baru)* | `#0D1B2A` | | Teks di atas kartu ivory |

**Gradasi emas foil** (untuk angka hero dan garis): `linear-gradient(180deg, #F3DFA8 0%, #CB9A34 55%, #8A6418 100%)`.

**Aturan warna**
- Background **selalu navy** dari awal sampai akhir. Tidak ada layar putih penuh.
- Bagian **masalah**: kartu ivory/beige seperti guntingan berita, angka penting **distabilo emas**.
- Bagian **solusi**: kartu kaca navy dengan garis emas, kata penting serif emas.
- Tidak ada merah atau hijau. Kesan "bahaya" dibuat lewat ritme dan musik, bukan warna.
- Maksimal **1 kata emas per kalimat** (aturan design.md).

---

## 3. Tipografi

Dua font saja, dua-duanya sudah ada di `package.json`:

| Peran | Font | Ukuran @1080 | Weight | Warna | Contoh |
|---|---|---|---|---|---|
| Caption (kata per kata) | Poppins | 72 px | 500 | `white` | "Kamu menanggung" |
| Judul berita | Poppins | 96 px, kapital | 700 | `ink` di kartu ivory | "9 DARI 10 PEKERJA" |
| Angka statistik | Poppins | 220 px, `tabular-nums` | 700 | `ink` + stabilo emas | "62%" |
| Kata premium | **Instrument Serif** | 140 px | 400 | gradasi emas | *Warisan*, *praktis gratis* |
| Judul premium kapital | Instrument Serif | 110 px, `letter-spacing: 0.12em` | 400 | `white` | "PUTUSKAN RANTAINYA" |
| Kata kecil | Poppins | 50 px | 500 | `gray` | "tanpa biaya?" |
| Label sumber | Poppins | 26 px, kapital, `letter-spacing: 0.08em` | 500 | `gray` di kartu, `ink` 60% | "SUMBER: SURVEI SUN LIFE 2026" |
| Watermark | Poppins | 30 px | 600 | `white` 20% | "Raymon · 0812 8909 0202" |

Sintaks `words()` dari design.md tetap dipakai. Tambahan: `^kata^` = serif italic emas.

---

## 4. Elemen visual

1. **Background**: navy `#021D3C` → `#0D1B2A`, 2 sinar diagonal emas sangat redup (opacity 0,08) yang bergeser pelan, kilau satin halus (noise + gradasi lebar), dan vignette.
2. **Bingkai emas** (Ref 2): garis 2 px `#CB9A34` opacity 0,5, inset 40 px, dengan ornamen kecil di tengah atas dan bawah. Tampil sepanjang video dan ikut "bernapas" pelan.
3. **Kartu Berita** (bagian masalah): kartu ivory, sudut 20 px, miring ±2°, bayangan lembut. Isinya judul Poppins kapital, angka besar, **stabilo emas** yang menyapu dari kiri ke kanan di belakang angka, dan pil sumber kecil di bawah.
4. **Halftone emas** (Ref 1): titik-titik emas di pojok kanan bawah dan kiri atas, hanya di bagian masalah, opacity 0,25.
5. **Tumpukan Sandwich 3 Generasi** (objek utama): tiga lapis horizontal bertuliskan **Orang tua / Anda / Anak**, dengan siluet ikon kecil. Lapis "Anda" di tengah **tergencet** (scaleY 1 → 0,6) saat masalah memuncak.
6. **Rantai putus**: 3 mata rantai emas menghubungkan lapis-lapis tadi. Di titik balik, mata rantai tengah **patah** dengan percikan emas, lalu muncul "PUTUSKAN RANTAINYA".
7. **Kartu Kaca** (bagian solusi, dari design.md): stroke emas, glow navy di sudut, grid halus, kilau diagonal menyapu sekali.
8. **Dua kartu polis tanpa nama**: "Polis 1 · Proteksi" dan "Polis 2 · Dana hari tua". Keduanya bergeser lalu **mengunci jadi satu**.
9. **Garis waktu usia** 40 → 55 → 65 → 100 dengan titik emas. Nominal di titik 55 dan 65 tampil sebagai **"Rp•••" yang di-blur**. Ini alat utama teaser: orang tahu ada uang yang cair, tapi tidak tahu berapa.
10. **Angka hero Rp2,5 M** dengan gradasi emas foil dan counter yang naik.
11. **Sapuan kuas** (Ref 3): transisi khusus di titik balik. Sapuan beige-emas melintas diagonal, menutup layar masalah, dan membuka layar solusi.

---

## 5. Watermark anti-curi

Wajib tampil **sepanjang video**, dari frame pertama sampai terakhir.

| Lapisan | Posisi | Gerak | Opacity |
|---|---|---|---|
| **Watermark bergerak** | Melintasi area tengah layar, jalur diagonal pelan (pola Lissajous, satu putaran ±20 dtk) | Selalu bergerak, tidak pernah diam di satu tempat | 18–22% |
| **Watermark tetap** | Kecil di bawah bingkai atas, rata tengah (y ±250) | Diam | 45% |

- Teks: **"Raymon · 0812 8909 0202"**.
- Watermark bergerak melewati angka-angka penting, jadi tidak bisa di-crop atau di-blur tanpa merusak isi video.
- Watermark selalu di lapisan paling atas, di atas semua scene dan transisi.

---

## 6. Area aman (UI IG, Threads, WA)

| Area | Ukuran @1920 | Isi |
|---|---|---|
| Atas 0–230 px | Tertutup nama akun dan tombol | Hanya background, bingkai, dan watermark tetap |
| **Tengah 230–1500 px** | **Area konten** | Semua teks dan angka penting |
| Bawah 1500–1680 px | Mulai tertutup caption IG | Disclaimer dan label sumber (kecil) |
| Bawah 1680–1920 px | Tertutup caption dan tombol | Kosong |
| Kanan 960–1080 px | Tombol like dan komentar | Jangan ada teks penting |

---

## 7. Gerakan kamera

Semua transisi dari design.md tetap dipakai (`pushIn | whip | tilt | zoomOut | depthBlur`). Pembagiannya:

| Bagian | Karakter | Transisi |
|---|---|---|
| Hook dan masalah | Tegang, cepat | `whip`, `tilt`, `pushIn`; scene 2–3 dtk |
| Titik balik | Momen besar | **`brushWipe`** (baru): sapuan kuas diagonal 18 frame |
| Solusi | Tenang, premium | `depthBlur`, `zoomOut`; scene 3–4 dtk, drift kamera lebih lambat (1,00 → 1,04) |
| CTA | Diam dan tegas | Masuk dengan `zoomOut`, lalu **ditahan 5 dtk** dengan drift minimal |

Easing dan spring sama dengan design.md bagian 7.

---

## 8. Struktur dan ritme (±62 dtk)

Teks di layar di bawah ini **masih placeholder**. Naskah VO baru disusun setelah video tanpa VO jadi.

| Waktu | Bagian | Visual utama | Teks di layar (draft) | SFX |
|---|---|---|---|---|
| 0–5 | **Hook** | 0–1,5: "Generasi sandwich bisa wariskan" kata per kata. 1,5–3: counter emas naik ke **Aset Rp2,5 M**, lalu _"tanpa biaya?"_ kecil miring. 3–5: cap "SCAM?" menghantam dan bergetar, push-in ke kartu berita | "Generasi sandwich bisa wariskan **Aset Rp2,5 M**… _tanpa biaya?_" → "Kedengarannya **scam**, kan?" | whoosh, tick, impact |
| 5,5–10 | Masalah 1 | Kartu berita masuk miring, stabilo emas di angka | "**Hampir 50%** usia 25–45 tahun adalah generasi sandwich" · *Sumber: Katadata Insight Center × Astra Life, 2021* | paper slide, marker |
| 10–14,5 | Masalah 2 | Kartu kedua menumpuk di atas yang pertama | "**9 dari 10** pekerja menanggung 2 generasi" · *Sumber: Survei Sun Life Indonesia, 2026* | paper slide, marker |
| 14,5–19 | Masalah 3 | Kartu ketiga menumpuk | "**62%** generasi sandwich berutang dalam setahun" · *Sumber: YouGov, 2025* | paper slide, marker |
| 19–23,5 | Masalah 4 | Kartu keempat menumpuk | "Hanya **5,43%** lansia hidup dari dana pensiun" · *Sumber: BPS, 2025* | paper slide, marker |
| 23,5–29 | Puncak masalah | Tumpukan sandwich 3 generasi, lapis "Anda" tergencet; lalu tumpukan bergeser dan "Anak" yang tergencet | "Kalau tidak disiapkan… **anak Anda** berikutnya" | low rumble, tick melambat |
| 29–33 | **Titik balik** | Rantai patah → sapuan kuas → "PUTUSKAN RANTAINYA" (serif kapital) | "**PUTUSKAN RANTAINYA**" | chain snap, sweep, impact |
| 33–38,5 | Solusi 1 | Dua kartu polis tanpa nama masuk lalu mengunci | "Cukup **2 polis**. Bayar **5 tahun**." | glass shimmer, click |
| 38,5–44 | Solusi 2 | Garis waktu usia, nominal cair di-blur "Rp•••" | "Dana hari tua **cair 2 kali**. Modal *balik*." | tick, ding × 2 |
| 44–49,5 | Solusi 3 | Angka hero Rp2,5 M dengan gradasi emas foil dan label serif | "Rp2,5 M untuk keluarga, ^praktis gratis^" | riser → impact |
| 49,5–55,5 | Penasaran | Kartu kaca dengan angka-angka buram, ikon gembok | "Hitungannya? **Ada.** Tapi tidak muat di sini." | soft pop |
| 55,5–62 | **CTA** (ditahan 5 dtk) | "Valid / Scam??" besar, lalu baris kecil di bawahnya | "**Valid / Scam??** Coba komentar / WA saya jawabanmu?" + Raymon · 0812 8909 0202 | impact logo, musik fade |

**Disclaimer** tampil kecil (Poppins 26 px, `gray`) di y ±1540 dari detik 33 sampai akhir:
"Ilustrasi usia 40 tahun. Bukan penawaran resmi. Nilai aktual sesuai ketentuan polis."

### Aturan teaser: yang ditampilkan dan yang disembunyikan

| Ditampilkan | Disembunyikan (alasan orang bertanya) |
|---|---|
| Rp2,5 M, "praktis gratis" | Nama produk dan nama perusahaan |
| 2 polis, bayar 5 tahun | Besar premi per tahun dan total modal |
| Dana cair 2 kali, modal balik | Nominal cair (Rp•••), usia persis cair |
| Keluarga dapat warisan | Surplus +Rp5,83 jt, manfaat bila meninggal, bebas premi |

---

## 9. Audio dan SFX

- **Musik** dibuat lokal (sintesis, bebas royalti) dalam dua suasana:
  - **0–29 dtk**: pulsa rendah yang tegang, tempo ±100 BPM.
  - **29 dtk ke atas**: setelah rantai patah, beralih ke pad hangat dan piano sederhana.
  - Fade-out 1,5 dtk di akhir.
- **SFX yang sudah ada**: `sfx/whoosh`, `tick`, `pop`, `ding`, `impact`, `riser`, `shimmer`, `sfx2/rustle`, `sfx2/stamp`, `sfx2/click`.
- **SFX baru**: `paper_slide` (kartu berita masuk), `marker` (stabilo), `chain_snap` (rantai patah), `brush` (sapuan kuas).
- **Mixing**: VO 0 dB, musik −18 dB, SFX −10 sampai −6 dB.

---

## 10. Rencana kode (belum dibuat)

```
src/design4/tokens.ts       # NAVY_GOLD (Palette) + ivory/beige/ink, FONT4, gradasi foil
src/design4/components.tsx  # NewsCard, Highlighter, Halftone, GoldFrame, Watermark,
                            # SandwichStack, ChainBreak, BrushWipe, BlurredAmount, AgeTimeline
src/afp4/AfpSandwich.tsx    # komposisi ±62 dtk, pakai Scene/Caption/GlassCard dari src/design
scripts/make_audio4.py      # musik 2 suasana + SFX baru
```

Komposisi baru didaftarkan di `src/Root.tsx` sebagai `AfpSandwich`.

---

## 11. Checklist sebelum render

- [ ] Background navy dari awal sampai akhir; emas hanya untuk aksen
- [ ] Tidak ada nama produk dan nama perusahaan di layar
- [ ] Watermark bergerak dan watermark tetap tampil di setiap frame
- [ ] Semua teks penting di area aman (y 230–1500, x < 960)
- [ ] Setiap angka statistik punya label sumber
- [ ] Nominal cair tampil buram (Rp•••)
- [ ] Disclaimer tampil dari detik 33 sampai akhir
- [ ] CTA ditahan 5 dtk: "Valid / Scam?? Coba komentar / WA saya jawabanmu?"
- [ ] Tidak ada hard cut; titik balik memakai `brushWipe`
- [ ] Ukuran file ≤15 MB
- [ ] Angka statistik sudah dicek ke laporan aslinya sebelum diunggah
