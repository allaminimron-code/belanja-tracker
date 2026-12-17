# 🐱 Tracker Belanja Bulanan

Aplikasi web untuk mencatat & memantau belanja bulanan. Dibuat dengan **React + Vite + TypeScript + Tailwind CSS + Supabase**.

Login hanya untuk **2 Admin** (tanpa fitur Daftar/Register), memakai **Username + Password** yang disimpan di file `.env`.

| Admin | Username | Password (dari `.env`)   |
| ----- | -------- | ------------------------ |
| Admin 1 | `Twig` | `VITE_ADMIN_TWIG_PASS`   |
| Admin 2 | `Kimy` | `VITE_ADMIN_KIMY_PASS`   |

---

## ✨ Fitur

- **Login Admin saja** (Username + Password, bukan email). Tanpa fitur register.
- Proteksi halaman: dashboard tidak bisa dibuka sebelum login (session disimpan di `localStorage` dengan key `admin_session`).
- Header menampilkan **"Halo, Admin Twig"** / **"Halo, Admin Kimy"** + tombol **Logout**.
- Form belanja: Tanggal, Nama Barang, Kategori, Qty, Harga Satuan, Toko, Catatan → **Total otomatis**.
- Kolom **"Diinput oleh"** (Twig / Kimy) di daftar belanja.
- Dashboard: **Total Bulan Ini**, **Jumlah Item**, **Budget Bulanan + Progress Bar**, **Grafik Donut per Kategori**.
- Filter: **Search**, **Kategori**, **Bulan**, **Admin** (Twig / Kimy / Semua).
- **Export CSV** (sesuai data yang sedang difilter).
- **Tema berbeda per admin** (Twig = Ungu/Lilac, Kimy = Pink/Rose) yang diterapkan otomatis ke seluruh halaman.
- Desain modern, mobile-responsive, font **Inter**.

---

## 🎨 Tema per Admin

Tema berubah otomatis sesuai admin yang login (tanpa 2 file CSS terpisah, murni class Tailwind kondisional):

| Admin | Tema | Warna utama | Header | Emoji | Salam |
| ----- | ---- | ----------- | ------ | ----- | ----- |
| Twig  | Ungu / Lilac | violet-500, purple-500, fuchsia-400 | gradient violet → fuchsia | 🐱 | "Halo, Twig! 🐾" |
| Kimy  | Pink / Rose  | pink-500, rose-500, rose-400 | gradient pink → rose | 🐰 | "Halo, Kimy! 🌸" |
| —     | Default (Emerald) | emerald | gradient emerald → teal | 🐈 | "Halo, Admin" |

- Konfigurasi tema ada di [`src/lib/theme.ts`](./src/lib/theme.ts), diakses lewat hook `useTheme()` di [`src/context/ThemeContext.tsx`](./src/context/ThemeContext.tsx).
- Saat login, `theme` (twig/kimy) ikut disimpan di `admin_session`. Saat logout, tema kembali ke default (emerald).
- Di halaman Login, card otomatis berubah warna mengikuti username yang diketik (Twig = ungu, Kimy = pink), lengkap dengan toggle preview di atas form.
- Badge "Diinput oleh" di daftar belanja juga ikut tema (Twig = ungu, Kimy = pink).
- Progress bar budget & warna grafik donut mengikuti tema admin yang login.

---

## 🚀 Cara Menjalankan

### 1. Install dependency

```bash
npm install
```

### 2. Buat file `.env`

Salin dari contoh, lalu isi nilainya:

```bash
cp .env.example .env
```

Isi `.env` (password admin + kredensial Supabase):

```env
# Akun Admin
VITE_ADMIN_TWIG_USER=Twig
VITE_ADMIN_TWIG_PASS=Kucingkita
VITE_ADMIN_KIMY_USER=Kimy
VITE_ADMIN_KIMY_PASS=Kucingkita

# Supabase (ambil dari: Supabase Dashboard > Project Settings > API)
VITE_SUPABASE_URL=https://xxxxxxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=isi-anon-key-project-kamu
```

> 🔒 Password **tidak di-hardcode** di file `.tsx`, semuanya dibaca dari `import.meta.env`.
> File `.env` sudah masuk `.gitignore` (jangan di-commit).

### 3. Siapkan database Supabase

- Buka **Supabase Dashboard → SQL Editor**.
- Tempel seluruh isi file [`supabase.sql`](./supabase.sql), lalu klik **Run**.
- (Detail cara mengaktifkan RLS ada di komentar bagian bawah file tersebut.)

### 4. Jalankan aplikasi

```bash
npm run dev
```

Buka `http://localhost:5173`, login dengan username `Twig` atau `Kimy`.

---

## 📁 Struktur Folder

```
src/
├── components/
│   ├── AuthForm.tsx      # Form Login Admin (tanpa register) + preview tema
│   ├── Dashboard.tsx     # Statistik, filter, grafik, export CSV
│   ├── BelanjaForm.tsx   # Form tambah belanja (total otomatis)
│   ├── BelanjaList.tsx   # Tabel daftar belanja + kolom "Diinput oleh"
│   ├── BudgetCard.tsx    # Total bulan ini, jumlah item, budget + progress bar
│   └── Header.tsx        # Avatar + salam admin + tombol logout
├── context/
│   └── ThemeContext.tsx  # ThemeProvider + hook useTheme()
├── lib/
│   ├── supabaseClient.ts # Koneksi Supabase + tipe data
│   ├── auth.ts           # loginAdmin, logout, getSession, isLoggedIn
│   └── theme.ts          # THEMES (Twig ungu, Kimy pink) + helper tema
├── pages/
│   ├── LoginPage.tsx
│   └── HomePage.tsx
├── App.tsx
├── main.tsx
└── index.css
```

---

## 🗄️ Skema Tabel

Tabel `public.belanja_bulanan`:

| Kolom         | Tipe        | Keterangan                         |
| ------------- | ----------- | ---------------------------------- |
| id            | bigint (PK) | auto increment                     |
| created_at    | timestamptz | default now()                      |
| tanggal       | date        | tanggal belanja                    |
| nama_barang   | text        | nama item                          |
| kategori      | text        | Makanan, Minuman, ...              |
| qty           | numeric     | jumlah                             |
| harga_satuan  | numeric     | harga per satuan (Rp)              |
| total_harga   | numeric     | qty × harga_satuan                 |
| toko          | text        | nama toko (opsional)               |
| catatan       | text        | catatan (opsional)                 |
| bulan         | text        | `YYYY-MM` (untuk filter)           |
| created_by    | text        | username admin yang input          |

Kategori: **Makanan, Minuman, Bahan Dapur, Kebersihan, Pet Suplies, Others**.

---

## 🛠️ Build Produksi

```bash
npm run build
npm run preview
```

---

## 📝 Catatan

- Budget bulanan bisa diubah langsung di **BudgetCard** dan tersimpan di `localStorage`.
- Untuk mengaktifkan **RLS** saat naik produksi, ikuti komentar di bagian bawah `supabase.sql`.
- Lupa logout? Cukup hapus key `admin_session` di `localStorage` browser.
