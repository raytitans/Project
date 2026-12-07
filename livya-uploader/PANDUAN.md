# Kirim Foto Livya: panduan pasang

## Bagian Ray (sekali saja, sekitar 10 menit, paling mudah di laptop)
1. Buka https://script.google.com , login akun Google yang Drive-nya mau dipakai, klik "Proyek baru". Beri nama "Kirim Foto Livya".
2. Di editor, hapus isi `Code.gs`, tempel seluruh isi file Code.gs. Klik "+" di samping Files, pilih HTML, beri nama `Index` (tanpa .html), tempel seluruh isi file Index.html.
3. Klik ikon roda gigi (Project Settings), turun ke "Script properties", tambah:
   - `PIN` : kode singkat buatan Ray, misal huruf dan angka tanpa spasi (contoh: livya2026)
   - `GEMINI_KEY` : kunci API Gemini (boleh sama dengan yang dipakai bot berita)
   - `GEMINI_MODEL` : nama model, salin dari AI.gs bot berita
   - `ROOT_FOLDER_ID` (boleh dikosongkan): ID folder Drive tujuan. Kosong = dibuat otomatis "Livya Kitchen - Foto dari Debby" di My Drive.
4. Kembali ke editor, pilih fungsi `testSetup` di menu atas, klik Run. Setujui izin Drive dan "koneksi eksternal" yang diminta. Buka Execution log: harus tertulis "Tes Gemini: OK" dan 6 subfolder siap.
5. Klik Deploy > New deployment > ikon roda "Web app". Isi: Execute as = Me, Who has access = Anyone. Klik Deploy, salin "Web app URL" (berakhiran /exec).
6. Link untuk Debby: URL tadi + `?k=` + PIN. Contoh: https://script.google.com/macros/s/XXXX/exec?k=livya2026

Kalau kode diubah nanti: Deploy > Manage deployments > edit > Version: New version.

## Bagian Debby (kirim link lewat WA, 3 langkah)
1. Buka link dari Pak Ray di Chrome.
2. Pasang di layar utama: titik tiga di kanan atas > "Tambahkan ke layar utama" > "Tambahkan". Sekarang ada ikon di HP.
3. Pakai: tekan "1. Pilih foto" (boleh banyak sekaligus), tekan "2. Kirim sekarang", tunggu tulisan hijau "Terkirim".

## Cara kerja pemilahan
Folder tujuan berisi 6 subfolder: 1 Tumpeng Nasi Kuning, 2 Tumpeng Sego Meduro, 3 Tart Nasi Kuning, 4 Tart Sego Meduro, 5 Nasi Kotak Nasi Kuning, 6 Nasi Kotak Sego Meduro. Gemini menilai tiap foto; kalau yakin (70 persen atau lebih) foto masuk subfolder, kalau tidak yakin, bukan salah satu dari enam, atau AI gagal, foto tinggal di folder utama untuk Ray pilah. Di tiap file, kolom "Deskripsi" Drive berisi tebakan AI dan tingkat keyakinannya.

## Batasan
- Hanya foto (video belum). Foto JPEG kecil dikirim apa adanya; yang besar dikecilkan ke sisi terpanjang 3000 px.
- Siapa pun yang punya link lengkap bisa mengirim foto, jadi jangan disebar. Kalau bocor: ganti PIN di Script properties, kirim link baru ke Debby.
- Foto kecil (768 px) dikirim ke Gemini untuk dinilai. Pada paket gratis Gemini, Google boleh memakai data untuk pengembangan produk. Foto makanan risikonya kecil, tapi foto berisi nama atau data pelanggan sebaiknya dipertimbangkan.
