# Portfolio — Muhamad Fajar Sayuto

Website portofolio statis menggunakan HTML, CSS, dan JavaScript. Siap dipublikasikan di Netlify.

## Struktur folder

```text
portfolio-fajar/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    └── profile.jpg  <-- tambahkan foto profil sendiri
```

## 1. Menambahkan foto profil

1. Siapkan foto potret yang ingin ditampilkan.
2. Ubah nama file menjadi `profile.jpg`.
3. Simpan di dalam folder `assets`.
4. Pastikan alamat akhirnya `assets/profile.jpg`.

Jika foto belum ditambahkan, website menampilkan placeholder berinisial MF.

## 2. Personalisasi sebelum publish

Buka `index.html`, lalu sesuaikan:
- Email `emailkamu@example.com` dengan alamat email aktif.
- Link GitHub dan LinkedIn dengan profil milikmu.
- Deskripsi, pendidikan, pengalaman, serta detail proyek sesuai kondisi terbaru.
- Tambahkan tautan demo atau repository pada kartu proyek jika sudah tersedia.

## 3. Menjalankan secara lokal

Buka folder ini di Visual Studio Code. Gunakan ekstensi Live Server, lalu klik kanan `index.html` → **Open with Live Server**.

## 4. Deploy melalui Netlify Drop

1. Buka https://app.netlify.com/drop
2. Login atau buat akun Netlify.
3. Seret folder proyek yang berisi `index.html` ke area upload.
4. Tunggu proses deploy selesai.
5. Netlify memberikan URL publik berakhiran `netlify.app`.

## 5. Deploy melalui GitHub (disarankan)

1. Buat repository baru di GitHub.
2. Upload seluruh isi folder proyek, termasuk `index.html`, `style.css`, `script.js`, dan `assets`.
3. Di Netlify pilih **Add new project** → **Import an existing project**.
4. Hubungkan GitHub dan pilih repository.
5. Untuk situs HTML statis:
   - Build command: kosongkan.
   - Publish directory: `.` (root repository).
6. Klik **Deploy**.

Setiap push perubahan ke branch yang terhubung akan memicu deploy baru.

## Catatan

- Website ini tidak membutuhkan backend atau database.
- Foto profil belum disertakan karena perlu menggunakan foto milik pemilik portofolio.
- Ganti seluruh placeholder kontak sebelum membagikan website secara publik.
