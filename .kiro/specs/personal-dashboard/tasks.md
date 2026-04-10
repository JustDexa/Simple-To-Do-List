# Rencana Implementasi: Personal Dashboard

## Gambaran Umum

Bangun dashboard pribadi satu halaman menggunakan HTML, CSS, dan Vanilla JavaScript tanpa dependensi eksternal. Semua widget adalah modul mandiri yang dihubungkan di `js/app.js`, dengan data yang disimpan melalui `localStorage`.

## Tugas

- [x] 1. Siapkan struktur proyek dan HTML dasar
  - Buat `index.html` dengan bagian layout semantik untuk setiap widget (greeting, timer, to-do list, quick links)
  - Buat `css/styles.css` dengan variabel CSS untuk tema terang/gelap dan tipografi dasar
  - Buat `js/app.js` sebagai satu-satunya titik masuk JavaScript
  - _Requirements: TC-1, TC-4, NFR-1_

- [-] 2. Implementasi widget Greeting & Jam
- [ ] 2.1 Implementasi logika jam dan greeting di `js/app.js`
    - Tampilkan waktu saat ini dalam format HH:MM, diperbarui setiap detik via `setInterval`
    - Tampilkan tanggal saat ini dalam format yang mudah dibaca (contoh: "Senin, 14 Juli 2025")
    - Tentukan teks greeting ("Good morning/afternoon/evening/night") berdasarkan jam saat ini
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6_
    - [ ]* 2.2 Tulis unit test untuk logika greeting
    - Uji setiap batas jam (05:00, 12:00, 18:00, 21:00, 00:00) menghasilkan string greeting yang benar
    - _Requirements: 1.3, 1.4, 1.5, 1.6_

- [ ] 3. Implementasi lapisan persistensi Local Storage
  - [ ] 3.1 Implementasi helper penyimpanan di dalam `js/app.js`
    - Tulis `saveToStorage(key, data)` yang melakukan serialisasi ke JSON dan menulis ke `localStorage`
    - Tulis `loadFromStorage(key)` yang membaca dan melakukan deserialisasi JSON dari `localStorage`
    - Tangani ketidaktersediaan / error `localStorage`: tampilkan banner peringatan dan gunakan state in-memory kosong sebagai fallback
    - _Requirements: 5.1, 5.2, 5.3, 5.5, 5.6_
  - [ ]* 3.2 Tulis unit test untuk helper penyimpanan
    - Uji round-trip: serialisasi lalu deserialisasi koleksi Task/Link dan pastikan kesetaraannya
    - Uji jalur error: simulasikan `localStorage` yang melempar error dan pastikan peringatan ditampilkan
    - _Requirements: 5.4, 5.5, 5.6_

- [ ] 4. Checkpoint — Pastikan greeting, jam, dan penyimpanan berjalan end-to-end
  - Pastikan semua test lulus.

- [ ] 5. Implementasi widget Focus Timer
  - [ ] 5.1 Implementasi logika hitung mundur timer di `js/app.js`
    - Durasi default: 25 menit (1500 detik)
    - Start: mulai `setInterval` yang mengurangi detik tersisa, perbarui tampilan MM:SS setiap tick
    - Stop: hapus interval, pertahankan waktu tersisa
    - Reset: hapus interval, kembalikan durasi ke default yang dikonfigurasi
    - Henti otomatis di 00:00 dan picu Notification API browser atau `alert()` sebagai peringatan
    - Terapkan class CSS active-state pada bagian timer saat hitung mundur berjalan
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7_
  - [ ] 5.2 Implementasi durasi timer yang dapat dikonfigurasi (fitur opsional)
    - Tambahkan kontrol input menit; validasi 1–120 menit, tampilkan pesan error inline untuk nilai di luar rentang
    - Simpan durasi kustom ke `localStorage`; pulihkan saat load
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_
  - [ ]* 5.3 Tulis unit test untuk logika timer
    - Uji transisi state start/stop/reset
    - Uji batas: hitung mundur mencapai 0 memicu stop dan alert
    - Uji validasi: durasi < 1 dan > 120 ditolak
    - _Requirements: 2.2, 2.3, 2.4, 2.5, 7.3_

- [ ] 6. Implementasi widget To-Do List
  - [ ] 6.1 Implementasi CRUD Task di `js/app.js`
    - Tambah: validasi input tidak kosong, tambahkan objek Task `{id, text, completed, createdAt}` ke list, simpan
    - Tolak input kosong dengan pesan validasi inline
    - Selesai: toggle flag `completed`, terapkan class CSS strikethrough, simpan
    - Edit: ganti teks task dengan input inline saat edit diaktifkan, simpan saat konfirmasi, persist
    - Hapus: hapus Task dari array, render ulang list, simpan
    - Saat load: pulihkan Tasks dari `localStorage`; tampilkan pesan empty-state jika tidak ada
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8_
  - [ ] 6.2 Implementasi pengurutan Task (fitur opsional)
    - Tambahkan kontrol sort dengan opsi: "Default", "Alfabetis (A–Z)", "Selesai terakhir"
    - Terapkan sort saat dipilih dan render ulang; simpan preferensi sort; pulihkan saat load
    - Pertahankan urutan sort saat Tasks ditambah, diedit, atau diselesaikan
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_
  - [ ]* 6.3 Tulis unit test untuk logika To-Do List
    - Uji tambah dengan input kosong ditolak
    - Uji toggle selesai memperbarui state dengan benar
    - Uji hapus menghilangkan item yang tepat
    - Uji setiap mode sort menghasilkan urutan yang benar
    - _Requirements: 3.1, 3.2, 3.3, 3.5, 8.2_

- [ ] 7. Implementasi widget Quick Links
  - [ ] 7.1 Implementasi logika tambah/hapus Link di `js/app.js`
    - Tambah: validasi label tidak kosong dan URL dimulai dengan `http://` atau `https://`, tambahkan objek Link `{id, label, url}`, simpan
    - Tolak URL tidak valid atau field kosong dengan pesan validasi inline
    - Buka: klik Link membuka URL di tab baru (`target="_blank"`)
    - Hapus: hapus Link dari array, render ulang panel, simpan
    - Saat load: pulihkan Links dari `localStorage`; tampilkan pesan empty-state jika tidak ada
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8_
  - [ ]* 7.2 Tulis unit test untuk logika Quick Links
    - Uji validasi URL menolak nilai non-http/https
    - Uji label/URL kosong ditolak
    - Uji hapus menghilangkan link yang tepat
    - _Requirements: 4.2, 4.3, 4.5_

- [ ] 8. Checkpoint — Pastikan timer, to-do list, dan quick links berjalan end-to-end
  - Pastikan semua test lulus, tanyakan kepada pengguna jika ada pertanyaan.

- [ ] 9. Implementasi Mode Terang / Gelap (fitur opsional)
  - [ ] 9.1 Implementasi toggle tema di `js/app.js` dan `css/styles.css`
    - Definisikan set variabel CSS terang/gelap pada `:root` dan selector `[data-theme="dark"]`
    - Tambahkan tombol toggle; saat diklik ganti atribut `data-theme` pada `<html>`, simpan preferensi ke `localStorage`
    - Saat load: pulihkan tema yang tersimpan; gunakan media query `prefers-color-scheme` sebagai fallback jika tidak ada
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5_

- [ ] 10. Hubungkan semua widget dan finalisasi `index.html`
  - [ ] 10.1 Hubungkan semua modul widget di `js/app.js`
    - Panggil fungsi init setiap widget pada `DOMContentLoaded`
    - Pastikan urutan load `localStorage`: tema → durasi timer → tasks → links
    - _Requirements: TC-4, 5.3_
  - [ ] 10.2 Terapkan desain visual dan layout responsif di `css/styles.css`
    - Implementasi layout grid/flexbox untuk panel widget
    - Pastikan tipografi yang mudah dibaca dan kontras warna yang cukup (NFR-3)
    - Pastikan layout menyesuaikan berbagai ukuran jendela browser
    - _Requirements: NFR-3_

- [ ] 11. Checkpoint akhir — Pastikan semua test lulus
  - Pastikan semua test lulus, tanyakan kepada pengguna jika ada pertanyaan.

## Catatan

- Tugas yang ditandai dengan `*` bersifat opsional dan dapat dilewati untuk MVP yang lebih cepat
- Setiap tugas mereferensikan requirement spesifik untuk keterlacakan
- Semua kode berada di tepat tiga file: `index.html`, `css/styles.css`, `js/app.js` (TC-4)
