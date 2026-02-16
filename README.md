# 📚 BacaKu - Aplikasi Manajemen Buku Bacaan

Website modern dan interaktif untuk mengelola daftar buku yang ingin Anda baca dengan fitur lengkap dan animasi yang memukau!

## ✨ Fitur Utama

### 🔐 Sistem Login
- **Username**: ANISA PUTRI
- **Password**: CANTIKBANGET
- Autentikasi dengan session management
- Password toggle (show/hide)
- Error handling dengan animasi shake

### 📊 Dashboard Statistik
- **Total Buku** - Jumlah semua buku dalam koleksi
- **Sedang Dibaca** - Buku yang sedang dibaca
- **Selesai Dibaca** - Buku yang sudah selesai
- **Favorit** - Buku favorit yang ditandai
- Animasi counter yang smooth

### 📖 Manajemen Buku (CRUD)
- ✅ **Tambah Buku** - Tambahkan buku baru dengan judul, penulis, status, dan deskripsi
- ✏️ **Edit Buku** - Ubah informasi buku yang sudah ada
- 🗑️ **Hapus Buku** - Hapus buku dengan konfirmasi
- ❤️ **Toggle Favorit** - Tandai/hapus buku dari favorit
- 📝 **Status Baca** - Pilih antara "Sedang Dibaca" atau "Selesai Dibaca"

### 🎨 Tema & Tampilan
- 🌞 **Mode Siang** - Tema terang yang nyaman
- 🌙 **Mode Malam** - Tema gelap untuk mata
- Toggle tema dengan satu klik
- Transisi smooth antar tema

### 🎭 Animasi Interaktif
- **Background Animasi**:
  - Bubbles yang naik di halaman login
  - Particles yang mengambang di dashboard
  - Gradient yang bergerak
- **Hover Effects**:
  - Kartu buku yang terangkat saat di-hover
  - Tombol dengan efek ripple
  - Icon yang berputar dan membesar
- **Micro-interactions**:
  - Heart animation saat favorit
  - Shake animation saat error
  - Slide-in notifications
  - Modal dengan scale animation
  - Counter yang animated

### 💾 Penyimpanan Data
- Local Storage untuk data buku
- Session Storage untuk status login
- Data persisten di browser

### 📱 Responsive Design
- Optimal di desktop, tablet, dan mobile
- Grid yang adaptif
- Touch-friendly untuk mobile

## 🚀 Cara Menggunakan

### 1. Login
1. Buka `index.html` di browser
2. Masukkan kredensial:
   - **Username**: `ANISA PUTRI`
   - **Password**: `CANTIKBANGET`
3. Klik tombol "Masuk"

### 2. Menambah Buku
1. Klik tombol **"Tambah Buku"** di header
2. Isi form:
   - Judul Buku (wajib)
   - Penulis (wajib)
   - Status Baca (wajib)
   - Deskripsi (opsional)
   - Centang "Favorit" jika ingin menandai sebagai favorit
3. Klik **"Simpan Buku"**

### 3. Mengedit Buku
1. Klik tombol **"Edit"** pada kartu buku
2. Ubah informasi yang diinginkan
3. Klik **"Simpan Buku"**

### 4. Menghapus Buku
1. Klik tombol **"Hapus"** pada kartu buku
2. Konfirmasi penghapusan
3. Buku akan dihapus dari koleksi

### 5. Menandai Favorit
- Klik icon **❤️** di pojok kanan atas kartu buku
- Icon akan terisi jika buku menjadi favorit
- Klik lagi untuk menghapus dari favorit

### 6. Mengubah Tema
- Klik icon **☀️/🌙** di header
- Tema akan berubah antara mode siang dan malam
- Preferensi tema tersimpan otomatis

### 7. Logout
- Klik icon **logout** di header
- Konfirmasi logout
- Akan kembali ke halaman login

## 🎨 Fitur Desain

### Animasi Background
- **Login Page**: Bubbles yang naik dengan berbagai ukuran dan kecepatan
- **Dashboard**: Particles yang mengambang dengan gerakan smooth

### Kartu Statistik
- Gradient background yang berbeda untuk setiap kategori
- Wave effect di bagian bawah
- Pulse animation pada icon
- Hover effect yang mengangkat kartu

### Kartu Buku
- Shadow yang dalam saat di-hover
- Radial gradient overlay
- Scale animation saat muncul
- Smooth transitions pada semua interaksi

### Notifikasi
- Slide-in dari kanan
- Auto-dismiss setelah 5 detik
- Close button manual
- Warna berbeda untuk success, error, dan info

## 🛠️ Teknologi

- **HTML5** - Struktur semantic
- **CSS3** - Styling modern dengan variables, gradients, animations
- **JavaScript (Vanilla)** - Logic tanpa framework
- **Google Fonts** - Poppins font family
- **SVG** - Icons yang scalable

## 📁 Struktur File

```
Baca Buku Online/
├── index.html          # Halaman login
├── dashboard.html      # Halaman dashboard
├── styles.css          # Semua styling dan animasi
├── login.js            # Logic untuk login
├── dashboard.js        # Logic untuk dashboard
└── README.md           # Dokumentasi ini
```

## 🎯 Fitur Animasi Detail

### Login Page
- ✨ Bubbles yang naik dari bawah
- 🔄 Logo yang bounce
- 💫 Form shake saat error
- ✅ Success pulse saat login berhasil

### Dashboard
- 🌊 Floating particles di background
- 📊 Animated counter untuk statistik
- 💓 Heart beat animation untuk favorit
- 🎴 Card scale-in saat load
- 🌈 Wave gradient pada stat cards
- 🎭 Modal slide-up animation
- 📬 Notification slide-in dari kanan

## 💡 Tips

1. **Backup Data**: Data tersimpan di browser, clear cache akan menghapus data
2. **Deskripsi**: Tulis deskripsi singkat untuk mengingat isi buku
3. **Favorit**: Gunakan favorit untuk buku yang paling ingin dibaca
4. **Status**: Update status saat mulai atau selesai membaca
5. **Tema**: Pilih tema sesuai waktu (siang/malam) untuk kenyamanan mata

## 🎨 Palet Warna

### Light Mode
- Background: #f5f7fa
- Card: #ffffff
- Primary: #667eea → #764ba2 (gradient)
- Text: #1a202c

### Dark Mode
- Background: #0f1419
- Card: #1a1f2e
- Primary: #667eea → #764ba2 (gradient)
- Text: #e9ecef

## 📱 Kompatibilitas

- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Opera
- ✅ Mobile Browsers

## 🔒 Keamanan

- Session-based authentication
- Data tersimpan lokal di browser
- Tidak ada koneksi ke server eksternal
- Privacy terjaga 100%

## 🌟 Highlight Features

1. **Animasi Background yang Bisa Digerakkan** ✨
   - Particles mengikuti pola pergerakan yang smooth
   - Bubbles dengan berbagai kecepatan
   
2. **Interaktif di Setiap Bagian** 🎯
   - Hover effects pada semua elemen
   - Click animations
   - Smooth transitions
   
3. **Modern & Responsif** 📱
   - Grid system yang adaptif
   - Touch-friendly
   - Mobile-first approach

4. **Notifikasi Real-time** 🔔
   - Feedback untuk setiap aksi
   - Auto-dismiss
   - Multiple notifications support

---

**Dibuat dengan ❤️ untuk ANISA PUTRI**

*Selamat membaca! 📚*
