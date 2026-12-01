// Naskah video "AFP + New LLP" gaya Paper Mono (design_3.md), target 60-65 dtk.
// vo = yang dibacakan (angka dieja untuk ElevenLabs).
// lines = headline di layar: [teks, varian, indeks kata VO saat muncul]. "~" = spasi di dalam 1 blok.
import type { Variant } from "../design3/components";

export type L = [text: string, v: Variant, word: number];
export type SceneDef = {
  vo: string;
  lines: L[][];
  top?: number; // posisi headline (px dari atas). undefined = tengah
  obj?: string; // kunci objek, lihat OBJECTS di AfpMono.tsx
  objAt?: number; // indeks kata VO saat objek masuk
};

export const SCENES: SceneDef[] = [
  // 1. Hook angka
  { vo: "Dua koma lima miliar… tanpa biaya?", lines: [], obj: "hook" },
  // 2. Napas
  { vo: "Kedengarannya scam, kan?", lines: [[["Kedengarannya", "label", 0]], [["Scam?", "key", 1]], [["kan?", "label", 2]]] },
  // 3. Masalah -> hitungan
  {
    vo: "Tenang, ini bukan sulap. Cuma hitungan.",
    top: 330, obj: "scale", objAt: 1,
    lines: [[["Bukan~sulap", "label", 2]], [["Cuma", "mid", 4]], [["Hitungan", "hero", 5]]],
  },
  // 4. Polis pertama
  { vo: "Polis pertama, New LLP.", top: 360, obj: "shield", objAt: 1, lines: [[["Polis~pertama", "label", 0]], [["New~LLP", "key", 2]]] },
  // 5. Premi LLP
  {
    vo: "Bayar lima tahun, totalnya dua ratus delapan puluh tujuh juta.",
    top: 690, obj: "count287", objAt: 4,
    lines: [[["Premi~5~tahun", "label", 0]]],
  },
  // 6. Proteksi 100
  {
    vo: "Proteksi jiwa sampai usia seratus.",
    top: 330, obj: "pillars", objAt: 0,
    lines: [[["Proteksi~sampai~usia", "label", 0]], [["100", "hero", 4], ["tahun", "heroGhost", 4]]],
  },
  // 7. Polis kedua (napas)
  { vo: "Polis kedua, AFP.", lines: [[["Polis~kedua", "label", 0]], [["AFP", "hero", 2]]] },
  // 8. Premi AFP
  {
    vo: "Bayar lima tahun juga, tiga ratus lima puluh tujuh juta.",
    top: 690, obj: "count357", objAt: 4,
    lines: [[["Premi~5~tahun", "label", 0]]],
  },
  // 9. Cair th 15
  {
    vo: "Tahun kelima belas, cair tiga ratus dua puluh lima juta.",
    top: 330, obj: "hourglass", objAt: 0,
    lines: [[["Tahun~ke-15", "label", 0]], [["Cair", "key", 3]], [["Rp325~jt", "heroGhost", 4]]],
  },
  // 10. Cair th 25
  {
    vo: "Tahun kedua puluh lima, cair lagi.",
    top: 330, obj: "road", objAt: 0,
    lines: [[["Tahun~ke-25", "label", 0]], [["Cair", "key", 4], ["lagi", "ghost", 5]]],
  },
  // 11-13. Daftar negatif (3x)
  { vo: "Tanpa premi seumur hidup.", lines: [[["Tanpa", "phrase", 0], ["premi~seumur~hidup", "phraseBold", 1]]] },
  { vo: "Tanpa modal hangus.", lines: [[["Tanpa", "phrase", 0], ["modal~hangus", "phraseBold", 1]]] },
  { vo: "Tanpa ribet.", lines: [[["Tanpa", "phrase", 0], ["ribet", "phraseBold", 1]]] },
  // 14. Reframe: modal vs balik
  {
    vo: "Modal enam ratus empat puluh empat juta, balik enam ratus lima puluh juta.",
    obj: "compare", objAt: 0,
    lines: [],
  },
  // 15. Praktis gratis
  {
    vo: "Artinya, New LLP dua koma lima miliar… praktis gratis.",
    lines: [[["Artinya~New~LLP", "label", 0]], [["Rp2,5~M", "key", 3]], [["praktis", "mid", 7]], [["Gratis", "heroGhost", 8]]],
  },
  // 16. Kontras: risiko
  {
    vo: "Kalau risiko terjadi, keluarga menerima sampai tiga koma empat miliar.",
    top: 330, obj: "family", objAt: 3,
    lines: [[["Kalau~risiko~terjadi", "label", 0]], [["Keluarga", "key", 3]], [["Rp3,4~M+", "heroGhost", 6]]],
  },
  // 17-19. Tiga hal yang didapat (3x)
  { vo: "Kamu dapat proteksi.", top: 360, obj: "shield2", objAt: 2, lines: [[["Kamu~dapat", "label", 0]], [["Proteksi", "key", 2]]] },
  { vo: "Kamu dapat modal balik.", top: 360, obj: "coins", objAt: 2, lines: [[["Kamu~dapat", "label", 0]], [["Modal~balik", "key", 2]]] },
  { vo: "Kamu dapat warisan.", top: 360, obj: "seal", objAt: 2, lines: [[["Kamu~dapat", "label", 0]], [["Warisan", "key", 2]]] },
  // 20-21. Tagline paralel
  { vo: "AFP mengembalikan modal.", lines: [[["AFP", "label", 0]], [["Mengembalikan", "key", 1]], [["modal", "ghost", 2]]] },
  { vo: "New LLP mewariskan miliaran.", lines: [[["New~LLP", "label", 0]], [["Mewariskan", "key", 2]], [["miliaran", "ghost", 3]]] },
];

// Outro CTA (ditahan 5 detik)
export const OUTRO_VO = "Mau ilustrasi resmi? Chat Raymon sekarang.";
export const OUTRO_FRAMES = 150;

export const DISCLAIMER = "*ilustrasi usia 40 tahun · bukan penawaran resmi · manfaat sesuai ketentuan polis";
