// Naskah video "AFP + New LLP" gaya Ledger Green (design_2.md).
// cap = teks di pill (angka ditulis), vo = yang dibacakan (angka dieja untuk ElevenLabs).
import type { ThemeName } from "../ledger/tokens";

export type Pill = { cap: string; vo: string };
export type SegDef = { theme: ThemeName; enter: "none" | "flash" | "dissolve"; pills: Pill[] };

export const SEGMENTS: SegDef[] = [
  {
    theme: "dark", enter: "none",
    pills: [
      { cap: "Punya aset Rp2,5 miliar", vo: "Punya aset dua koma lima miliar" },
      { cap: "tanpa biaya sepeser pun?", vo: "tanpa biaya sepeser pun?" },
    ],
  },
  {
    theme: "dark", enter: "flash",
    pills: [
      { cap: "Kedengarannya kayak scam, kan?", vo: "Kedengarannya kayak scam, kan?" },
      { cap: "Premi cuma 5 tahun,", vo: "Premi cuma lima tahun," },
      { cap: "modal balik semua,", vo: "modal balik semua," },
      { cap: "terus warisannya miliaran?", vo: "terus warisannya miliaran?" },
      { cap: "Yuk, kita hitung bareng.", vo: "Yuk, kita hitung bareng." },
    ],
  },
  {
    theme: "light", enter: "dissolve",
    pills: [
      { cap: "Pertama, New LLP.", vo: "Pertama, New LLP." },
      { cap: "Bayar premi 5 tahun,", vo: "Bayar premi lima tahun," },
      { cap: "totalnya Rp287 juta.", vo: "totalnya dua ratus delapan puluh tujuh juta." },
      { cap: "Proteksi jiwa sampai usia 100,", vo: "Proteksi jiwanya sampai usia seratus," },
      { cap: "UP-nya Rp2,5 miliar.", vo: "uang pertanggungannya dua koma lima miliar." },
    ],
  },
  {
    theme: "dark", enter: "dissolve",
    pills: [
      { cap: "Kedua, AFP.", vo: "Kedua, AFP." },
      { cap: "Juga bayar 5 tahun,", vo: "Juga bayar lima tahun," },
      { cap: "totalnya Rp357 juta.", vo: "totalnya tiga ratus lima puluh tujuh juta." },
      { cap: "Tahun ke-15: cair Rp325 juta.", vo: "Di tahun kelima belas, cair tiga ratus dua puluh lima juta." },
      { cap: "Tahun ke-25: cair Rp325 juta lagi.", vo: "Di tahun kedua puluh lima, cair lagi tiga ratus dua puluh lima juta." },
    ],
  },
  {
    theme: "light", enter: "dissolve",
    pills: [
      { cap: "That's why hitungannya menarik.", vo: "That's why, hitungannya jadi menarik." },
      { cap: "Modal 5 tahun: Rp644 juta.", vo: "Modal lima tahun: enam ratus empat puluh empat juta." },
      { cap: "Yang balik: Rp650 juta.", vo: "Yang balik: enam ratus lima puluh juta." },
      { cap: "Modal kembali + Rp5,8 juta.", vo: "Modal kembali, plus lebih lima koma delapan juta." },
      { cap: "New LLP Rp2,5 M jadi praktis gratis.", vo: "Dan New LLP dua koma lima miliar itu jadi praktis gratis." },
    ],
  },
  {
    theme: "dark", enter: "dissolve",
    pills: [
      { cap: "Kalau terjadi risiko di tengah jalan,", vo: "Kalau terjadi risiko di tengah jalan," },
      { cap: "tahun 1–15: ahli waris terima Rp3,15 M.", vo: "tahun satu sampai lima belas, ahli waris terima tiga koma lima belas miliar." },
      { cap: "Tahun 16–25: Rp3,475 M.", vo: "Tahun enam belas sampai dua puluh lima, tiga koma empat tujuh lima miliar." },
      { cap: "Setelahnya tetap Rp2,5 M.", vo: "Setelahnya, tetap dua koma lima miliar." },
    ],
  },
  {
    theme: "light", enter: "dissolve",
    pills: [
      { cap: "Jadi, modal Rp644 juta,", vo: "Jadi, modal enam ratus empat puluh empat juta," },
      { cap: "total cair Rp3,15 miliar.", vo: "total pencairannya tiga koma lima belas miliar." },
      { cap: "Hampir 5× lipat.", vo: "Hampir lima kali lipat." },
    ],
  },
  {
    theme: "dark", enter: "dissolve",
    pills: [
      { cap: "Valid atau scam? Tulis di komentar.", vo: "Valid atau scam? Tulis di komentar." },
      { cap: "Mau ilustrasi resmi sesuai usiamu?", vo: "Mau ilustrasi resmi sesuai usiamu?" },
      { cap: "Chat Raymon, ketik ILUSTRASI.", vo: "Chat Raymon, ketik ilustrasi." },
    ],
  },
];

export const BRAND = {
  series: "insurance strategy series",
  handle: "Raymon · 0812 8909 0202",
  hashtag: "#edukasiasuransi",
};

export const DISCLAIMER = "*ilustrasi usia 40 tahun · bukan penawaran resmi · manfaat sesuai ketentuan polis";
