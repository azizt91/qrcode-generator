# QR Code Generator

Aplikasi web QR Code Generator modern dan lengkap, dibangun dengan React, Vite, dan Tailwind CSS. Buat QR code kustom untuk URL, WiFi, WhatsApp, dan vCard dengan berbagai opsi personalisasi.

## ✨ Fitur

### Tipe QR Code
- **Text/URL** - Buat QR code untuk teks atau URL website apapun
- **WiFi** - Buat QR code untuk berbagi jaringan WiFi (SSID, password, enkripsi)
- **WhatsApp** - Buat link chat WhatsApp dengan pesan preset
- **vCard** - Buat kartu nama digital dengan informasi kontak

### Opsi Kustomisasi
- 🎨 **Warna QR Kustom** - Pilih dari preset atau pilih warna apapun
- 🖼️ **Warna Background** - Sesuaikan warna latar belakang QR code
- 🏷️ **Dukungan Logo** - Tambahkan logo di tengah QR code
- 🔘 **Desain Rounded** - Titik dan sudut dengan desain modern membulat
- ✅ **Error Correction Tinggi** - Level H (30%) untuk reliabilitas maksimal

### Opsi Ekspor
- 📦 **Download PNG** - Gambar raster berkualitas tinggi
- 📐 **Download SVG** - Format vektor yang dapat diskalakan

### UI/UX
- 📱 **Desain Responsif** - Bekerja di mobile, tablet, dan desktop
- ⚡ **Preview Real-time** - Lihat perubahan secara instan
- 🎯 **Antarmuka Intuitif** - Layout berbasis kartu yang bersih
- 🌙 **Desain Modern** - Aksen gradien dan animasi halus

## 🚀 Mulai Cepat

### Prasyarat
- Node.js 18+ 
- npm atau yarn

### Instalasi

```bash
# Clone repository
git clone https://github.com/azizt91/qrcode-generator.git

# Masuk ke direktori proyek
cd qrcode-generator

# Install dependencies
npm install

# Jalankan development server
npm run dev
```

Aplikasi akan tersedia di `http://localhost:5173`

### Build untuk Production

```bash
# Build proyek
npm run build

# Preview production build
npm run preview
```

## 📁 Struktur Proyek

```
qrcode/
├── public/
│   └── qr-icon.svg          # Favicon
├── src/
│   ├── components/
│   │   ├── forms/
│   │   │   ├── TextURLForm.jsx
│   │   │   ├── WiFiForm.jsx
│   │   │   ├── WhatsAppForm.jsx
│   │   │   ├── VCardForm.jsx
│   │   │   └── index.js
│   │   ├── ColorPicker.jsx
│   │   ├── DownloadButtons.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── LogoUploader.jsx
│   │   ├── QRCodeGenerator.jsx
│   │   ├── QRTypeSelector.jsx
│   │   ├── ToggleSwitch.jsx
│   │   └── index.js
│   ├── hooks/
│   │   └── useQRCode.js     # Custom hook untuk generasi QR
│   ├── utils/
│   │   └── qrFormatters.js  # Formatter data QR
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🔧 Tech Stack

- **React 19** - UI Framework
- **Vite 7** - Build Tool
- **Tailwind CSS 4** - Styling
- **qr-code-styling** - Generasi QR Code

## 🛠️ Extending Proyek

### Menambahkan Tipe QR Baru

1. **Buat formatter** di `src/utils/qrFormatters.js`:
```javascript
export const formatTipeBaru = (data) => {
  // Return string yang diformat untuk QR code
  return `data-terformat-${data}`;
};
```

2. **Buat komponen form** di `src/components/forms/TipeBaruForm.jsx`

3. **Tambahkan ke QRTypeSelector** di `src/components/QRTypeSelector.jsx`

4. **Integrasikan di QRCodeGenerator** di `src/components/QRCodeGenerator.jsx`

### Menyesuaikan Warna

Edit preset warna di `src/components/ColorPicker.jsx`:
```javascript
const presetColors = [
  { name: 'Kustom', color: '#warna-anda' },
  // Tambahkan preset lainnya
];
```

## 🚀 Deployment

### Netlify

1. Push kode ke GitHub
2. Hubungkan repository ke Netlify
3. Pengaturan build:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy!

### Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## 📝 Lisensi

Proyek ini dilisensikan di bawah MIT License - lihat file [LICENSE](LICENSE) untuk detail.

## 🤝 Kontribusi

Kontribusi sangat diterima! Silakan ajukan Pull Request.

## 📧 Dukungan

Untuk pertanyaan atau masalah, silakan buka GitHub issue atau hubungi maintainer.

---

Dibuat dengan ❤️ menggunakan React, Vite & Tailwind CSS
