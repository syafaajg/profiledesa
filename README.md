# Peta GIS Kabupaten Jepara

Aplikasi web interaktif untuk menampilkan data Sistem Informasi Geografis (GIS) Kabupaten Jepara.

## 🚀 Fitur

- **Peta Interaktif**: Peta interaktif menggunakan Leaflet.js dengan OpenStreetMap
- **Layer Management**: Toggle on/off berbagai layer peta
- **Informasi Real-time**: Menampilkan koordinat dan zoom level saat ini
- **Responsive Design**: Dapat diakses dari desktop dan mobile
- **Modern UI**: Desain yang menarik dan user-friendly

## 📋 Layer yang Tersedia

### Infrastruktur Dasar
- 🛣️ Jalan
- 🌊 Sungai
- 📍 Perbatasan

### Fasilitas Kesehatan
- 🏥 Rumah Sakit
- 💊 Puskesmas
- 🐾 Puskeswan

### Fasilitas Lainnya
- 📚 Pendidikan
- 🏛️ Pemerintahan
- ⚡ Listrik
- 💧 Air Minum
- 📡 Telekomunikasi
- 🌾 Sawah
- 🌱 Ladang
- 🌳 Kebun

## 🛠️ Cara Menggunakan

1. **Buka file `index.html`** di browser web modern (Chrome, Firefox, Edge, dll)
2. **Gunakan sidebar** di sebelah kiri untuk mengaktifkan/menonaktifkan layer
3. **Klik pada peta** untuk melihat informasi detail
4. **Gunakan tombol kontrol** di pojok kanan atas untuk reset view atau fullscreen

## 📁 Struktur File

```
.
├── index.html      # File HTML utama
├── styles.css      # Styling CSS
├── script.js       # JavaScript untuk interaktivitas
└── README.md       # Dokumentasi
```

## 🔄 Menggunakan Data Shapefile Real

Aplikasi ini saat ini menggunakan data sample untuk demonstrasi. Untuk menggunakan data shapefile real dari folder project:

### Konversi Shapefile ke GeoJSON

1. **Menggunakan QGIS:**
   - Buka QGIS
   - Load shapefile (jalan.shp, Sungai.shp, dll)
   - Klik kanan layer → Export → Save Features As
   - Pilih format GeoJSON
   - Simpan file

2. **Menggunakan ogr2ogr (Command Line):**
   ```bash
   ogr2ogr -f GeoJSON jalan.geojson jalan.shp
   ```

3. **Tambahkan ke aplikasi:**
   - Simpan file GeoJSON di folder `data/`
   - Uncomment dan modifikasi fungsi `loadGeoJSON()` di `script.js`
   - Sesuaikan path file GeoJSON

### Contoh Implementasi

```javascript
// Di script.js, tambahkan:
loadGeoJSON('data/jalan.geojson', layers.jalan, { 
    color: '#FF6B6B', 
    weight: 4 
});

loadGeoJSON('data/Sungai.geojson', layers.sungai, { 
    color: '#4ECDC4', 
    weight: 3 
});
```

## 🎨 Kustomisasi

### Mengubah Warna Layer

Edit file `script.js` dan ubah properti style pada setiap layer:

```javascript
L.polyline(sampleJalan, {
    color: '#FF6B6B',  // Ubah warna di sini
    weight: 4,
    opacity: 0.8
})
```

### Menambah Layer Baru

1. Tambahkan checkbox di `index.html`
2. Buat layer group baru di `script.js`
3. Tambahkan event listener untuk toggle

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Edge
- Safari
- Opera

## 📝 Catatan

- Aplikasi ini menggunakan CDN untuk Leaflet.js, jadi memerlukan koneksi internet
- Untuk penggunaan offline, download Leaflet.js dan host lokal
- Data shapefile perlu dikonversi ke GeoJSON untuk digunakan di web browser

## 🔗 Resources

- [Leaflet Documentation](https://leafletjs.com/)
- [OpenStreetMap](https://www.openstreetmap.org/)
- [GeoJSON Specification](https://geojson.org/)

## 📄 Lisensi

Project ini dibuat untuk keperluan akademik dan demonstrasi.

---

**Dibuat dengan ❤️ untuk Kabupaten Jepara**


