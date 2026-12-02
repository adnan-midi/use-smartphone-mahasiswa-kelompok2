# The Smartphone Chronicles: Balancing Connection and Distraction

Website proyek PjBL Bahasa Asing, **Kelompok 2**: fokus Kelompok 2: nomofobia dan kecanduan smartphone, dengan video edukasi 1-3 menit dalam bahasa Inggris. HTML, CSS, dan JavaScript murni, tanpa build.

**Demo:** https://adnan-midi.github.io/use-smartphone-mahasiswa-kelompok2/

## Fitur
Hero ilustrasi SVG, analisis silang, skor ketergantungan, tema jawaban terbuka, tips wellbeing, kuis mini, glosarium, lightbox galeri, QR code survei, mode gelap/terang, ID/EN, profil tim, survei dan tombol Google Forms, analisis interaktif (grafik, tabel urut, kesimpulan otomatis, unduh CSV), video, galeri, arsip dokumen/skrip, referensi.

## Menjalankan lokal
`python -m http.server` lalu buka http://localhost:8000 (membuka lewat file:// tidak bisa memuat data JSON).

## Mengganti data
- **Tim:** edit `data/team.json`, foto sementara berupa avatar pixel `.svg`; ganti dengan foto asli di `assets/images/team/` dan ubah path-nya.
- **Survei asli:** Google Forms > Respons > Sheets > Unduh CSV, simpan sebagai `data/survey-responses.csv`, ubah `isDummyData` jadi `false` di `data/config.json`. Hapus kolom email/nama sebelum commit.
- **Video:** tempel link YouTube (Unlisted) di `video.url` pada `data/config.json`. File lokal maksimal 100 MB.
- **Skrip/dokumen:** taruh di `docs/scripts/`, daftarkan di `data/documents.json`.
- **Galeri:** taruh foto di `assets/images/gallery/`, daftarkan di `data/gallery.json` (`[{"src":"...","caption":"..."}]`).
- **Mata kuliah, dosen, universitas:** `data/config.json`.

## Deploy
Settings > Pages > Deploy from a branch > `main` / root.

## Privasi
NIM dan foto di repositori publik dapat dilihat siapa saja. Minta izin anggota dulu.

## Kontributor
Adnan dan 4 anggota Kelompok 2.
