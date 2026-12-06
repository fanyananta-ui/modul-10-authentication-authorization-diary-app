
# Praktikum 10 - Authentication dan Authorization Diary App

**Nama:** Fany Ananta Rahma  
**NIM:** 2430511045  
**Kelas:** 5C  
**Mata Kuliah:** Mobile Multi Platform

## Deskripsi

Diary App merupakan aplikasi pencatatan diary berbasis mobile yang dibuat menggunakan React Native dan Expo. Aplikasi ini dilengkapi dengan fitur authentication dan authorization untuk menjaga keamanan akun serta data diary pengguna.

## Fitur Aplikasi

- Register akun baru
- Login dan logout
- Authentication menggunakan JSON Web Token (JWT)
- Password disimpan dalam bentuk hash
- CRUD diary (Create, Read, Update, Delete)
- Authorization untuk membatasi akses diary sesuai pemilik akun
- Penyimpanan sesi login
- Data diary tersimpan di database MySQL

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
├── diary-api10/
│   ├── src/
│   ├── package.json
│   └── schema.sql
├── diary-app10/
│   ├── app/
│   ├── src/
│   └── package.json
└── README.md
```

## Cara Menjalankan Backend

1. Masuk ke folder backend:

   ```bash
   cd diary-api10
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Buat file `.env` berdasarkan konfigurasi backend. Isi konfigurasi database MySQL dan JWT secret sesuai kebutuhan aplikasi.

4. Buat database MySQL dan jalankan file `schema.sql`.

5. Jalankan backend:

   ```bash
   npm run dev
   ```

## Cara Menjalankan Aplikasi Mobile

1. Buka terminal baru dan masuk ke folder frontend:

   ```bash
   cd diary-app10
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Buat file `.env` dan atur `EXPO_PUBLIC_API_URL` sesuai alamat IP laptop dan port backend.

4. Jalankan Expo:

   ```bash
   npx expo start
   ```

5. Buka aplikasi menggunakan Expo Go pada perangkat mobile.

## Pengujian

Pengujian dilakukan pada fitur register, login, CRUD diary, logout, authentication, authorization, dan pemulihan sesi login.

Pengujian authorization dilakukan dengan memastikan pengguna tidak dapat mengakses diary milik akun lain.


