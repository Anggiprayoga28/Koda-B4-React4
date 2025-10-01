# Login Form Application

Aplikasi login form modern yang dibangun dengan React, menggunakan React Hook Form untuk manajemen form dan Yup untuk validasi schema.

## Fitur

- ✨ Design modern dan responsive dengan Tailwind CSS
- 🔐 Validasi form yang ketat menggunakan Yup schema
- 📱 Tampilan mobile-friendly dengan grid responsive
- ⚡ Performa optimal dengan React Hook Form
- 🎨 Gradient background yang menarik
- ✅ Error handling dan feedback yang jelas
- 🔄 Reset form otomatis setelah login berhasil
- 💾 Opsi "Remember Me" untuk pengalaman pengguna yang lebih baik

## Teknologi yang Digunakan

- **React** - Library JavaScript untuk membangun user interface
- **Tailwind CSS** - Utility-first CSS framework
- **React Hook Form** - Library untuk manajemen form yang efisien
- **Yup** - Schema validation library
- **Vite** - Build tool dan development server


## Dependencies

```json
{
  "react": "^18.x",
  "react-dom": "^18.x",
  "react-hook-form": "^7.x",
  "@hookform/resolvers": "^3.x",
  "yup": "^1.x"
}
```

## Validasi Form

Aplikasi ini mengimplementasikan validasi yang ketat untuk keamanan:

### Username
- Tidak boleh kosong
- Minimal 3 karakter
- Maksimal 20 karakter

### Password
- Tidak boleh kosong
- Minimal 6 karakter
- Maksimal 30 karakter
- Harus mengandung huruf kecil
- Harus mengandung huruf besar
- Harus mengandung angka

## Cara Penggunaan

1. Masukkan username (minimal 3 karakter)
2. Masukkan password yang memenuhi kriteria:
   - Minimal 6 karakter
   - Mengandung huruf besar dan kecil
   - Mengandung minimal 1 angka
3. (Opsional) Centang "Remember Me" untuk menyimpan sesi
4. Klik tombol "Login"
5. Jika validasi berhasil, akan muncul pesan sukses

## Komponen Utama

### LoginForm
Komponen utama yang menangani:
- Manajemen state form dengan React Hook Form
- Validasi real-time dengan Yup schema
- Submit handling dan success feedback
- Auto-reset setelah login berhasil

### InputWithError
Komponen input field yang menampilkan:
- Label yang jelas
- Border merah saat ada error
- Pesan error dengan icon
- Accessibility attributes (aria-invalid, aria-describedby)

### WelcomeSection
Komponen visual dengan:
- Gradient background (orange ke purple)
- Logo aplikasi dengan efek rotasi
- Teks welcome yang bold dan modern

## Customization

### Mengubah Warna Tema
Edit kelas Tailwind di komponen untuk mengubah skema warna:
- Primary color: `purple-600` (button, links, focus states)
- Gradient: `from-orange-200 via-purple-300 to-purple-400`

### Mengubah Aturan Validasi
Edit file `src/schemas/validationSchema.js` untuk menyesuaikan aturan validasi.


## Best Practices yang Diterapkan

- ✅ Separation of concerns (komponen terpisah untuk setiap fungsi)
- ✅ Reusable components (Input, Checkbox, InputWithError)
- ✅ Schema-based validation untuk konsistensi
- ✅ Accessibility features (aria labels, semantic HTML)
- ✅ Error handling yang comprehensive
- ✅ Loading states untuk UX yang lebih baik
- ✅ JSDoc comments untuk dokumentasi kode


## Kontribusi

Kontribusi selalu diterima! Silakan buat pull request atau laporkan issue jika menemukan bug.

## Screenshot

### Hasil
![Hasil](/public/Hasil.png)

## Refrensi
![Refrensi](/public/Refrensi.png)