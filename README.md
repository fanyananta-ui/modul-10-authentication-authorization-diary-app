# Praktikum 10 - Authentication dan Authorization Diary App

**Nama:** Fany Ananta Rahma  
**NIM:** 2430511045  
**Kelas:** 5C  
**Mata Kuliah:** Mobile Multi Platform

## Deskripsi

Diary App merupakan aplikasi pencatatan diary berbasis mobile yang dikembangkan menggunakan React Native dan Expo. Aplikasi ini menerapkan authentication dan authorization untuk menjaga keamanan akun serta membatasi akses data diary berdasarkan pengguna yang sedang login.

## Tujuan Praktikum

1. Memahami penerapan authentication dan authorization pada aplikasi mobile.
2. Mempelajari penggunaan JSON Web Token (JWT) untuk proses autentikasi pengguna.
3. Memahami penggunaan bcryptjs untuk mengamankan password.
4. Mengimplementasikan fitur CRUD diary dengan backend dan database MySQL.
5. Menerapkan pembatasan akses data berdasarkan pemilik akun.

## Fitur Aplikasi

- Register akun baru
- Login dan logout
- Authentication menggunakan JWT
- Password disimpan dalam bentuk hash
- CRUD diary (Create, Read, Update, Delete)
- Authorization berdasarkan pemilik diary
- Penyimpanan sesi login
- Penyimpanan data menggunakan MySQL

## Teknologi yang Digunakan

- React Native
- Expo
- TypeScript
- Node.js
- Express.js
- MySQL
- Redux Toolkit
- JSON Web Token (JWT)
- bcryptjs

## Struktur Folder

```text
modul10/
|-- diary-api10/
|   |-- src/
|   |-- package.json
|   |-- schema.sql
|-- diary-app10/
|   |-- app/
|   |-- src/
|   |-- package.json
|-- README.md
```

## Pengujian Aplikasi

Pengujian dilakukan untuk memastikan seluruh fitur aplikasi berjalan dengan baik, meliputi:

- Pengujian register akun
- Pengujian login menggunakan akun terdaftar
- Pengujian tambah, tampil, edit, dan hapus diary
- Pengujian logout
- Pengujian authentication menggunakan token
- Pengujian authorization untuk membatasi akses diary pengguna
- Pengujian penyimpanan sesi login

Hasil pengujian menunjukkan bahwa pengguna dapat melakukan pengelolaan diary dan data yang tersimpan dibatasi sesuai akun masing-masing. Akses tanpa token ditolak, dan pengguna tidak dapat mengakses diary milik akun lain.

## Kesimpulan

Praktikum 10 berhasil menerapkan authentication dan authorization pada aplikasi Diary App. Penggunaan JWT membantu proses autentikasi pengguna, sedangkan bcryptjs digunakan untuk mengamankan password. Fitur CRUD diary berhasil diimplementasikan dengan penyimpanan data pada MySQL. Pengujian juga menunjukkan bahwa pembatasan akses berdasarkan pemilik akun berjalan dengan baik sehingga keamanan dan privasi data diary pengguna dapat lebih terjaga.
