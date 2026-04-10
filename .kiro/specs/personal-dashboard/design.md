# Design Document: Life Dashboard

## 1. Project Overview
Dashboard web pribadi yang dibangun dengan Vanilla JavaScript (tanpa framework). Aplikasi ini berfungsi sebagai pusat kontrol harian pengguna dengan fitur utama berupa jam, greeting, timer fokus, daftar tugas, dan link cepat.

## 2. Technical Constraints
Tech Stack: HTML5, CSS3, dan Vanilla JavaScript (no framework).
Storage: Browser Local Storage API sebagai satu-satunya penyimpanan data.
File Structure:
-index.html (root)
-css/styles.css (hanya 1 file)
-js/app.js (hanya 1 file)

## 3. Data Schema (Local Storage)
Data disimpan dalam objek JSON untuk menjaga sinkronisasi state aplikasi.

## 4. Widget Logic & Features
A. Greeting & Clock (MVP)
-Menampilkan waktu format HH:MM:SS (update setiap detik).

-Menampilkan ucapan (Good Morning/Afternoon/Evening/Night) berdasarkan jam sistem.

B. Focus Timer (Challenge)
-Default: 25 menit.

-Fitur: Start, Stop, Reset, dan custom durasi menit (Challenge).

-Logic: Menggunakan setInterval untuk hitung mundur dan update UI secara real-time.

C. To-Do List (Challenge)
Fitur CRUD: Tambah, Edit, Tandai Selesai, dan Hapus.

-Logic Sorting (Challenge):

-Alphabetical: Mengurutkan teks tugas A-Z.

-Completed Last: Memindahkan tugas yang sudah dicentang ke posisi paling bawah.

-Persistence: Setiap perubahan data langsung disimpan ke localStorage.


D. Quick Links
Menyimpan nama link dan URL.
Tombol dinamis yang membuka URL di tab baru.

E. Light / Dark Mode (Challenge)
-Menggunakan CSS Variables untuk perubahan warna tema secara instan tanpa reload.

-Menyimpan preferensi tema pengguna ke localStorage.

## 5. Non-Functional Requirements
-Simplicity: Antarmuka bersih dan hierarki visual yang jelas.

-Performance: Interaksi UI harus responsif.

-Responsiveness: Layout dapat beradaptasi dengan ukuran layar browser.