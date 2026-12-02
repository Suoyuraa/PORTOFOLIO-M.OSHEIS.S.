# Portofolio Dinamis (Next.js)

## Menjalankan
```bash
npm install
npm run dev
```
Buka http://localhost:3000  — halaman admin di http://localhost:3000/admin (password awal: `admin123`, ganti di `app/admin/page.js`).

## Cara memasukkan data kamu
1. Buka `lib/data.js` — cari tanda `👉 GANTI` dan isi dengan datamu.
2. Taruh foto / gambar / CV di folder `public/`, lalu tulis namanya (contoh `/foto-saya.jpg`).
3. Atau edit langsung dari `/admin` (ada tombol pilih gambar).

## Struktur
- `lib/data.js` — semua isi (nama, foto, project, sertifikat, skill, testimoni, kontak)
- `lib/usePortfolio.js` — pembaca data (titik sambung ke Express.js nanti)
- `components/` — satu file per bagian halaman (Navbar, Hero, Projects, ...)
- `app/globals.css` — warna di bagian `:root` paling atas
- `app/admin/page.js` — halaman admin
