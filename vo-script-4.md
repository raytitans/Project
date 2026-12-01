# Naskah VO: "Putuskan Rantai Sandwich" (disetujui)

Gaya visual: design_4.md ("Midnight Gold"). Suara: ElevenLabs "Janu – Calm Narrator".
Angka ditulis sebagai kata supaya dibaca dengan benar. Kata **tebal** = penekanan.
Tidak menyebut nama produk maupun nama perusahaan.

| # | Waktu | VO (yang dibacakan) | Di layar |
|---|---|---|---|
| 1 | 0–5,5 | Generasi sandwich bisa wariskan aset **dua koma lima miliar**… tanpa biaya? Kedengarannya **scam**, kan? | Hook + cap "SCAM?" |
| 2 | 5,5–10 | Faktanya, **hampir separuh** orang usia dua puluh lima sampai empat puluh lima tahun adalah generasi sandwich. | Kartu Fakta 01 |
| 3 | 10–14,5 | **Sembilan dari sepuluh** pekerja menanggung dua generasi sekaligus. | Kartu Fakta 02 |
| 4 | 14,5–19 | **Enam puluh dua persen** sampai berutang. | Kartu Fakta 03 |
| 5 | 19–23,5 | Dan hanya sekitar **lima persen** rumah tangga lansia yang hidup dari dana pensiun. | Kartu Fakta 04 |
| 6 | 23,5–29 | Anda **terjepit** di tengah. Kalau tidak disiapkan dari sekarang… **anak Anda** yang berikutnya. | Tumpukan sandwich |
| 7 | 29–33 | Saatnya… **putuskan rantainya.** | Rantai patah, "PUTUSKAN RANTAINYA" |
| 8 | 33–38,5 | Caranya? Cukup **dua polis**. Bayarnya cukup **lima tahun**. | 2 kartu polis tanpa nama |
| 9 | 38,5–44 | Dana hari tua **cair dua kali**, saat Anda masih hidup. Modalnya **balik**. | Garis waktu, nominal buram |
| 10 | 44–49,5 | Dan keluarga tetap menerima aset **dua koma lima miliar**. **Praktis gratis.** Bukan sulap, cuma hitungan. | Rp2,5 M, "praktis gratis" |
| 11 | 49,5–55,5 | Hitungan lengkapnya ada. Tapi **tidak muat** di video ini. | Tabel hitungan terkunci |
| 12 | 55,5–62 | Menurut Anda, **valid** atau **scam**? Coba tulis di komentar… atau WA saya jawabanmu. | CTA + kontak (ditahan) |

**Jumlah kata:** ±125 kata, sekitar 52–55 detik dengan tempo tenang. Sisa waktu untuk jeda dan CTA yang ditahan.

**Status:** VO sudah dibuat di ElevenLabs (Janu – Calm Narrator, model eleven_v4, 1 take, durasi asli 61,9 dtk).
- `public/vo4_raw.mp3` = file asli dari ElevenLabs.
- `public/vo4.wav` = dipercepat 1,08× (nada tidak berubah) + jeda 0,3 dtk di awal → 57,6 dtk.
- Timestamp per kata (Scribe, sudah dikonversi ke waktu video) ada di `src/afp4/vo-words.json`.
- Batas scene di `src/afp4/AfpSandwich.tsx` (array `B`) mengikuti awal tiap paragraf VO. Total video 60,5 dtk; CTA tampil penuh ±5 dtk setelah VO selesai.

Waktu di tabel atas adalah draft awal; waktu final mengikuti `vo-words.json`.
