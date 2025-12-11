// Inisialisasi Peta - Kecamatan Kembang, Kabupaten Jepara
const map = L.map('map').setView([-6.4872, 110.8036], 13); // Fokus ke Kecamatan Kembang

// Tambahkan Tile Layer (OpenStreetMap)
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors | Data GIS Kabupaten Jepara',
    maxZoom: 19
}).addTo(map);

// Layer Groups
const layers = {
    jalan: L.layerGroup(),
    sungai: L.layerGroup(),
    perbatasan: L.layerGroup(),
    rumahsakit: L.layerGroup(),
    puskesmas: L.layerGroup(),
    puskeswan: L.layerGroup(),
    pendidikan: L.layerGroup(),
    pemerintahan: L.layerGroup(),
    listrik: L.layerGroup(),
    air: L.layerGroup(),
    telekomunikasi: L.layerGroup(),
    sawah: L.layerGroup(),
    ladang: L.layerGroup(),
    kebun: L.layerGroup()
};

// Tambahkan semua layer ke peta
Object.values(layers).forEach(layer => {
    layer.addTo(map);
});

// Sample Data untuk Demo (Koordinat sekitar Jepara)
// Catatan: Untuk data real, perlu konversi shapefile ke GeoJSON

// Sample Jalan (Line) - Kecamatan Kembang
const sampleJalanKembang = [
    [-6.4800, 110.7900],
    [-6.4850, 110.8000],
    [-6.4900, 110.8100],
    [-6.4950, 110.8150],
    [-6.5000, 110.8200]
];

L.polyline(sampleJalanKembang, {
    color: '#FF6B6B',
    weight: 4,
    opacity: 0.8
}).addTo(layers.jalan).bindPopup('Jalan Utama Kecamatan Kembang');


// Sample Sungai (Line) - Kecamatan Kembang
const sampleSungaiKembang = [
    [-6.4750, 110.7850],
    [-6.4850, 110.7950],
    [-6.4950, 110.8050],
    [-6.5000, 110.8150]
];

L.polyline(sampleSungaiKembang, {
    color: '#4ECDC4',
    weight: 3,
    opacity: 0.8
}).addTo(layers.sungai).bindPopup('Sungai Kecamatan Kembang');


// Batas Kecamatan Kembang (Polygon) - Kabupaten Jepara
const batasKecamatanKembang = [
    [-6.4700, 110.7800], // Barat Daya
    [-6.5100, 110.7800], // Tenggara
    [-6.5150, 110.8300], // Timur Laut
    [-6.5050, 110.8350], // Utara
    [-6.4800, 110.8400], // Barat Laut
    [-6.4700, 110.8200], // Barat
    [-6.4700, 110.7800]  // Kembali ke titik awal
];

L.polygon(batasKecamatanKembang, {
    color: '#0066CC',        // Warna garis batas biru
    fillColor: '#4A90E2',    // Warna isi biru muda
    fillOpacity: 0.35,       // Transparansi 35%
    weight: 4,               // Ketebalan garis 4px
    dashArray: '15, 8'       // Garis putus-putus lebih panjang
}).addTo(layers.perbatasan).bindPopup('<b>🗺️ Batas Kecamatan Kembang</b><br>Kabupaten Jepara<br>Provinsi Jawa Tengah');


// Marker Pusat Kecamatan Kembang
const pusatKecamatan = L.marker([-6.4872, 110.8036], {
    icon: L.divIcon({
        className: 'pusat-kecamatan-marker',
        html: '<div style="background: #0066CC; color: white; border-radius: 50%; width: 45px; height: 45px; display: flex; align-items: center; justify-content: center; font-size: 24px; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3);">📍</div>',
        iconSize: [45, 45],
        iconAnchor: [22, 22]
    })
}).addTo(layers.perbatasan).bindPopup('<b>📍 Pusat Kecamatan Kembang</b><br>Kabupaten Jepara');


// Titik Penting di Kecamatan Kembang - Tersebar merata di seluruh wilayah
// Koordinat disebar di seluruh area: Lat -6.4700 sampai -6.5150, Lng 110.7800 sampai 110.8400
const titikPenting = [
    // Wisata & Alam - Tersebar di berbagai desa
    { 
        name: 'Air Terjun Songgo Langit', 
        coords: [-6.4872, 110.8036], 
        layer: 'pemerintahan', 
        icon: '🏞️', 
        category: 'Wisata Alam',
        description: 'Air terjun dengan ketinggian sekitar 80 meter dan lebar 2 meter. Terletak di Desa Bucu, menjadi destinasi wisata alam yang populer di Kecamatan Kembang.',
        alamat: 'Desa Bucu, Kecamatan Kembang',
        jam: '07:00 - 17:00 WIB'
    },
    { 
        name: 'Bukit Kembang', 
        coords: [-6.5050, 110.8250], 
        layer: 'pemerintahan', 
        icon: '⛰️', 
        category: 'Wisata Alam',
        description: 'Bukit dengan pemandangan panorama Kecamatan Kembang. Cocok untuk hiking dan fotografi.',
        alamat: 'Desa Kembang Utara, Kecamatan Kembang'
    },
    { 
        name: 'Taman Wisata Kembang', 
        coords: [-6.4750, 110.7900], 
        layer: 'pemerintahan', 
        icon: '🌳', 
        category: 'Wisata',
        description: 'Taman rekreasi keluarga dengan berbagai wahana dan fasilitas bermain.',
        alamat: 'Desa Kembang Barat'
    },
    
    // Pemerintahan - Tersebar di berbagai lokasi
    { 
        name: 'Kantor Kecamatan Kembang', 
        coords: [-6.4872, 110.8036], 
        layer: 'pemerintahan', 
        icon: '🏛️', 
        category: 'Pemerintahan',
        description: 'Kantor pusat pemerintahan Kecamatan Kembang. Melayani berbagai keperluan administrasi kependudukan dan pelayanan publik.',
        alamat: 'Jl. Raya Kembang No. 1',
        jam: 'Senin - Jumat: 08:00 - 15:00 WIB'
    },
    { 
        name: 'Kantor Polsek Kembang', 
        coords: [-6.4800, 110.7950], 
        layer: 'pemerintahan', 
        icon: '🚔', 
        category: 'Keamanan',
        description: 'Kantor Polisi Sektor Kembang. Melayani laporan kejahatan, kehilangan, dan keamanan masyarakat.',
        alamat: 'Jl. Raya Kembang, Kecamatan Kembang',
        jam: '24 Jam'
    },
    { 
        name: 'Kantor Koramil Kembang', 
        coords: [-6.5000, 110.8150], 
        layer: 'pemerintahan', 
        icon: '🪖', 
        category: 'Keamanan',
        description: 'Kantor Komando Rayon Militer Kembang. Melayani administrasi TNI dan kegiatan pertahanan.',
        alamat: 'Desa Kembang Utara'
    },
    { 
        name: 'Balai Desa Kembang', 
        coords: [-6.4720, 110.7850], 
        layer: 'pemerintahan', 
        icon: '🏛️', 
        category: 'Pemerintahan',
        description: 'Balai pertemuan untuk kegiatan desa dan acara masyarakat.',
        alamat: 'Desa Kembang Barat'
    },
    
    // Kesehatan - Tersebar di berbagai lokasi
    { 
        name: 'Puskesmas Kembang', 
        coords: [-6.4900, 110.8100], 
        layer: 'puskesmas', 
        icon: '💊', 
        category: 'Kesehatan',
        description: 'Pusat Kesehatan Masyarakat Kecamatan Kembang. Melayani pelayanan kesehatan dasar, imunisasi, dan pemeriksaan kesehatan.',
        alamat: 'Jl. Kesehatan No. 5, Kecamatan Kembang',
        jam: 'Senin - Sabtu: 07:00 - 14:00 WIB'
    },
    { 
        name: 'Apotek Kembang Sehat', 
        coords: [-6.4780, 110.7920], 
        layer: 'puskesmas', 
        icon: '💉', 
        category: 'Kesehatan',
        description: 'Apotek yang menyediakan berbagai obat-obatan dan alat kesehatan. Melayani resep dokter dan obat bebas.',
        alamat: 'Jl. Raya Kembang',
        jam: '08:00 - 20:00 WIB'
    },
    { 
        name: 'Klinik Pratama Kembang', 
        coords: [-6.5080, 110.8200], 
        layer: 'puskesmas', 
        icon: '🏥', 
        category: 'Kesehatan',
        description: 'Klinik kesehatan swasta yang melayani pemeriksaan umum, pengobatan, dan konsultasi kesehatan.',
        alamat: 'Jl. Kesehatan Kembang',
        jam: '08:00 - 17:00 WIB'
    },
    { 
        name: 'Posyandu Melati', 
        coords: [-6.4820, 110.7980], 
        layer: 'puskesmas', 
        icon: '👶', 
        category: 'Kesehatan',
        description: 'Pos Pelayanan Terpadu untuk kesehatan ibu dan anak. Melayani imunisasi, penimbangan bayi, dan konsultasi gizi.',
        alamat: 'Desa Kembang',
        jam: 'Setiap bulan (jadwal bervariasi)'
    },
    { 
        name: 'Rumah Sakit Kembang', 
        coords: [-6.4950, 110.8300], 
        layer: 'rumahsakit', 
        icon: '🏥', 
        category: 'Kesehatan',
        description: 'Rumah sakit swasta dengan layanan rawat inap dan rawat jalan.',
        alamat: 'Jl. Kesehatan Kembang Utara',
        jam: '24 Jam'
    },
    
    // Pendidikan - Tersebar di berbagai desa
    { 
        name: 'SD Negeri Kembang 01', 
        coords: [-6.4850, 110.8000], 
        layer: 'pendidikan', 
        icon: '📚', 
        category: 'Pendidikan',
        description: 'Sekolah Dasar Negeri terbesar di Kecamatan Kembang. Menyediakan pendidikan dasar untuk kelas 1-6.',
        alamat: 'Jl. Pendidikan No. 10, Desa Kembang',
        jam: 'Senin - Jumat: 07:00 - 12:00 WIB'
    },
    { 
        name: 'SD Negeri Kembang 02', 
        coords: [-6.5100, 110.8350], 
        layer: 'pendidikan', 
        icon: '📚', 
        category: 'Pendidikan',
        description: 'Sekolah Dasar Negeri di wilayah utara Kecamatan Kembang.',
        alamat: 'Desa Kembang Utara'
    },
    { 
        name: 'SD Negeri Kembang 03', 
        coords: [-6.4750, 110.7850], 
        layer: 'pendidikan', 
        icon: '📚', 
        category: 'Pendidikan',
        description: 'Sekolah Dasar Negeri di wilayah barat Kecamatan Kembang.',
        alamat: 'Desa Kembang Barat'
    },
    { 
        name: 'SMP Negeri 1 Kembang', 
        coords: [-6.4920, 110.8120], 
        layer: 'pendidikan', 
        icon: '🎓', 
        category: 'Pendidikan',
        description: 'Sekolah Menengah Pertama Negeri unggulan di Kecamatan Kembang. Menyediakan pendidikan tingkat menengah pertama.',
        alamat: 'Jl. Pendidikan Kembang',
        jam: 'Senin - Sabtu: 07:00 - 14:00 WIB'
    },
    { 
        name: 'SMK Kembang', 
        coords: [-6.4800, 110.8050], 
        layer: 'pendidikan', 
        icon: '🏫', 
        category: 'Pendidikan',
        description: 'Sekolah Menengah Kejuruan dengan berbagai program keahlian. Mempersiapkan siswa untuk siap kerja.',
        alamat: 'Jl. Pendidikan Kembang',
        jam: 'Senin - Sabtu: 07:00 - 15:00 WIB'
    },
    { 
        name: 'MI Al-Hidayah', 
        coords: [-6.5030, 110.8180], 
        layer: 'pendidikan', 
        icon: '📖', 
        category: 'Pendidikan',
        description: 'Madrasah Ibtidaiyah swasta yang mengintegrasikan pendidikan umum dengan pendidikan agama Islam.',
        alamat: 'Desa Kembang Utara'
    },
    { 
        name: 'PAUD Kembang Ceria', 
        coords: [-6.4770, 110.7880], 
        layer: 'pendidikan', 
        icon: '🎨', 
        category: 'Pendidikan',
        description: 'Pendidikan Anak Usia Dini untuk persiapan masuk sekolah dasar.',
        alamat: 'Desa Kembang Barat'
    },
    
    // Ibadah - Tersebar
    { 
        name: 'Masjid Agung Kembang', 
        coords: [-6.4872, 110.8036], 
        layer: 'pemerintahan', 
        icon: '🕌', 
        category: 'Ibadah',
        description: 'Masjid terbesar di Kecamatan Kembang. Menjadi pusat kegiatan keagamaan dan ibadah umat Islam.',
        alamat: 'Jl. Masjid Agung, Kecamatan Kembang',
        kapasitas: '500 jamaah'
    },
    { 
        name: 'Masjid Al-Ikhlas', 
        coords: [-6.5120, 110.8320], 
        layer: 'pemerintahan', 
        icon: '🕌', 
        category: 'Ibadah',
        description: 'Masjid di wilayah utara Kecamatan Kembang.',
        alamat: 'Desa Kembang Utara'
    },
    { 
        name: 'Masjid Al-Barokah', 
        coords: [-6.4730, 110.7820], 
        layer: 'pemerintahan', 
        icon: '🕌', 
        category: 'Ibadah',
        description: 'Masjid di wilayah barat Kecamatan Kembang.',
        alamat: 'Desa Kembang Barat'
    },
    { 
        name: 'Gereja Kembang', 
        coords: [-6.4950, 110.8150], 
        layer: 'pemerintahan', 
        icon: '⛪', 
        category: 'Ibadah',
        description: 'Gereja untuk umat Kristiani di Kecamatan Kembang. Melayani ibadah mingguan dan kegiatan rohani.',
        alamat: 'Jl. Gereja Kembang'
    },
    
    // Ekonomi & Perdagangan - Tersebar
    { 
        name: 'Pasar Kembang', 
        coords: [-6.4850, 110.8020], 
        layer: 'pemerintahan', 
        icon: '🏪', 
        category: 'Perdagangan',
        description: 'Pasar tradisional terbesar di Kecamatan Kembang. Menjual berbagai kebutuhan sehari-hari, sayuran, buah, dan bahan makanan.',
        alamat: 'Jl. Pasar Kembang',
        jam: 'Setiap hari: 06:00 - 17:00 WIB'
    },
    { 
        name: 'Bank BRI Kembang', 
        coords: [-6.4900, 110.8080], 
        layer: 'pemerintahan', 
        icon: '🏦', 
        category: 'Keuangan',
        description: 'Kantor Bank BRI Cabang Kembang. Melayani transaksi perbankan, tabungan, kredit, dan layanan keuangan lainnya.',
        alamat: 'Jl. Raya Kembang',
        jam: 'Senin - Jumat: 08:00 - 15:00 WIB'
    },
    { 
        name: 'Bank BCA Kembang', 
        coords: [-6.4780, 110.7950], 
        layer: 'pemerintahan', 
        icon: '🏦', 
        category: 'Keuangan',
        description: 'Kantor Bank BCA di Kecamatan Kembang.',
        alamat: 'Jl. Raya Kembang'
    },
    { 
        name: 'Warung Makan Sederhana', 
        coords: [-6.5050, 110.8220], 
        layer: 'pemerintahan', 
        icon: '🍽️', 
        category: 'Kuliner',
        description: 'Warung makan yang menyajikan masakan tradisional Jawa. Menu harian dengan harga terjangkau.',
        alamat: 'Jl. Raya Kembang Utara',
        jam: '06:00 - 20:00 WIB'
    },
    { 
        name: 'Toko Sembako Kembang', 
        coords: [-6.4740, 110.7870], 
        layer: 'pemerintahan', 
        icon: '🛒', 
        category: 'Perdagangan',
        description: 'Toko sembako yang menyediakan berbagai kebutuhan pokok sehari-hari.',
        alamat: 'Desa Kembang Barat',
        jam: '07:00 - 19:00 WIB'
    },
    
    // Transportasi
    { 
        name: 'Terminal Kembang', 
        coords: [-6.4700, 110.7800], 
        layer: 'pemerintahan', 
        icon: '🚌', 
        category: 'Transportasi',
        description: 'Terminal angkutan umum Kecamatan Kembang. Melayani rute ke berbagai kota di Jawa Tengah.',
        alamat: 'Jl. Terminal Kembang',
        jam: '05:00 - 20:00 WIB'
    },
    { 
        name: 'Stasiun Kembang', 
        coords: [-6.5100, 110.8300], 
        layer: 'pemerintahan', 
        icon: '🚂', 
        category: 'Transportasi',
        description: 'Stasiun kereta api untuk transportasi lintas daerah.',
        alamat: 'Jl. Stasiun Kembang'
    },
    
    // Fasilitas Umum
    { 
        name: 'Lapangan Olahraga Kembang', 
        coords: [-6.5000, 110.8100], 
        layer: 'pemerintahan', 
        icon: '⚽', 
        category: 'Olahraga',
        description: 'Lapangan olahraga serbaguna untuk sepak bola, voli, dan kegiatan olahraga lainnya. Digunakan untuk kegiatan masyarakat dan event olahraga.',
        alamat: 'Jl. Olahraga Kembang',
        fasilitas: 'Lapangan sepak bola, voli, basket'
    },
    { 
        name: 'Pos Ronda Kembang', 
        coords: [-6.4850, 110.8050], 
        layer: 'pemerintahan', 
        icon: '🛡️', 
        category: 'Keamanan',
        description: 'Pos keamanan lingkungan untuk ronda malam dan keamanan warga.',
        alamat: 'Desa Kembang'
    },
    { 
        name: 'Tempat Sampah Umum', 
        coords: [-6.4920, 110.8150], 
        layer: 'pemerintahan', 
        icon: '🗑️', 
        category: 'Fasilitas',
        description: 'Tempat pembuangan sampah umum untuk menjaga kebersihan lingkungan.',
        alamat: 'Desa Kembang'
    }
];

titikPenting.forEach(titik => {
    const marker = L.marker(titik.coords, {
        icon: L.divIcon({
            className: 'custom-marker',
            html: `<div style="font-size: 28px; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));">${titik.icon}</div>`,
            iconSize: [35, 35],
            iconAnchor: [17, 17]
        })
    }).bindPopup(`
        <div style="min-width: 280px; max-width: 350px;">
            <div style="border-bottom: 2px solid #0066CC; padding-bottom: 8px; margin-bottom: 10px;">
                <b style="color: #0066CC; font-size: 16px; display: block; margin-bottom: 5px;">${titik.icon} ${titik.name}</b>
                <span style="color: #666; font-size: 12px; background: #f0f0f0; padding: 3px 8px; border-radius: 4px; display: inline-block;">📍 ${titik.category || 'Fasilitas'}</span>
            </div>
            
            ${titik.description ? `
                <div style="margin-bottom: 10px;">
                    <p style="color: #555; font-size: 12px; line-height: 1.6; margin: 0;">${titik.description}</p>
                </div>
            ` : ''}
            
            <div style="background: #f8f9fa; padding: 8px; border-radius: 4px; margin-top: 10px;">
                ${titik.alamat ? `<div style="margin-bottom: 5px;"><strong style="color: #333; font-size: 11px;">📍 Alamat:</strong><br><span style="color: #666; font-size: 11px;">${titik.alamat}</span></div>` : ''}
                ${titik.jam ? `<div style="margin-bottom: 5px;"><strong style="color: #333; font-size: 11px;">🕐 Jam Operasional:</strong><br><span style="color: #666; font-size: 11px;">${titik.jam}</span></div>` : ''}
                ${titik.kapasitas ? `<div style="margin-bottom: 5px;"><strong style="color: #333; font-size: 11px;">👥 Kapasitas:</strong><br><span style="color: #666; font-size: 11px;">${titik.kapasitas}</span></div>` : ''}
                ${titik.fasilitas ? `<div style="margin-bottom: 5px;"><strong style="color: #333; font-size: 11px;">🏗️ Fasilitas:</strong><br><span style="color: #666; font-size: 11px;">${titik.fasilitas}</span></div>` : ''}
            </div>
            
            <div style="margin-top: 10px; padding-top: 8px; border-top: 1px solid #ddd;">
                <span style="color: #999; font-size: 10px;">Koordinat: ${titik.coords[0].toFixed(6)}, ${titik.coords[1].toFixed(6)}</span>
            </div>
        </div>
    `);
    
    layers[titik.layer].addLayer(marker);
});

// Event Listeners untuk Layer Toggle
document.getElementById('layer-jalan').addEventListener('change', function(e) {
    if (e.target.checked) {
        map.addLayer(layers.jalan);
    } else {
        map.removeLayer(layers.jalan);
    }
});

document.getElementById('layer-sungai').addEventListener('change', function(e) {
    if (e.target.checked) {
        map.addLayer(layers.sungai);
    } else {
        map.removeLayer(layers.sungai);
    }
});

document.getElementById('layer-perbatasan').addEventListener('change', function(e) {
    if (e.target.checked) {
        map.addLayer(layers.perbatasan);
    } else {
        map.removeLayer(layers.perbatasan);
    }
});

document.getElementById('layer-rumahsakit').addEventListener('change', function(e) {
    if (e.target.checked) {
        map.addLayer(layers.rumahsakit);
    } else {
        map.removeLayer(layers.rumahsakit);
    }
});

document.getElementById('layer-puskesmas').addEventListener('change', function(e) {
    if (e.target.checked) {
        map.addLayer(layers.puskesmas);
    } else {
        map.removeLayer(layers.puskesmas);
    }
});

document.getElementById('layer-puskeswan').addEventListener('change', function(e) {
    if (e.target.checked) {
        map.addLayer(layers.puskeswan);
    } else {
        map.removeLayer(layers.puskeswan);
    }
});

document.getElementById('layer-pendidikan').addEventListener('change', function(e) {
    if (e.target.checked) {
        map.addLayer(layers.pendidikan);
    } else {
        map.removeLayer(layers.pendidikan);
    }
});

document.getElementById('layer-pemerintahan').addEventListener('change', function(e) {
    if (e.target.checked) {
        map.addLayer(layers.pemerintahan);
    } else {
        map.removeLayer(layers.pemerintahan);
    }
});

document.getElementById('layer-listrik').addEventListener('change', function(e) {
    if (e.target.checked) {
        map.addLayer(layers.listrik);
    } else {
        map.removeLayer(layers.listrik);
    }
});

document.getElementById('layer-air').addEventListener('change', function(e) {
    if (e.target.checked) {
        map.addLayer(layers.air);
    } else {
        map.removeLayer(layers.air);
    }
});

document.getElementById('layer-telekomunikasi').addEventListener('change', function(e) {
    if (e.target.checked) {
        map.addLayer(layers.telekomunikasi);
    } else {
        map.removeLayer(layers.telekomunikasi);
    }
});

document.getElementById('layer-sawah').addEventListener('change', function(e) {
    if (e.target.checked) {
        map.addLayer(layers.sawah);
    } else {
        map.removeLayer(layers.sawah);
    }
});

document.getElementById('layer-ladang').addEventListener('change', function(e) {
    if (e.target.checked) {
        map.addLayer(layers.ladang);
    } else {
        map.removeLayer(layers.ladang);
    }
});

document.getElementById('layer-kebun').addEventListener('change', function(e) {
    if (e.target.checked) {
        map.addLayer(layers.kebun);
    } else {
        map.removeLayer(layers.kebun);
    }
});

// Update Koordinat dan Zoom Level
map.on('mousemove', function(e) {
    const coords = e.latlng;
    document.getElementById('coordinates').textContent = 
        `${coords.lat.toFixed(6)}, ${coords.lng.toFixed(6)}`;
});

map.on('zoomend', function() {
    document.getElementById('zoom-level').textContent = map.getZoom();
});

// Update zoom level saat pertama kali load
document.getElementById('zoom-level').textContent = map.getZoom();

// Reset View Button - Kembali ke Kecamatan Kembang
document.getElementById('btn-reset').addEventListener('click', function() {
    map.setView([-6.4872, 110.8036], 13);
});

// Fullscreen Button
document.getElementById('btn-fullscreen').addEventListener('click', function() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.log('Error attempting to enable fullscreen:', err);
        });
    } else {
        document.exitFullscreen();
    }
});

// Fungsi untuk Load GeoJSON (untuk data real)
function loadGeoJSON(url, layerGroup, style) {
    fetch(url)
        .then(response => response.json())
        .then(data => {
            L.geoJSON(data, {
                style: style,
                onEachFeature: function(feature, layer) {
                    if (feature.properties) {
                        let popupContent = '<b>' + (feature.properties.name || 'Feature') + '</b><br>';
                        for (let key in feature.properties) {
                            if (key !== 'name') {
                                popupContent += key + ': ' + feature.properties[key] + '<br>';
                            }
                        }
                        layer.bindPopup(popupContent);
                    }
                }
            }).addTo(layerGroup);
        })
        .catch(error => {
            console.error('Error loading GeoJSON:', error);
        });
}

// Catatan: Untuk menggunakan data shapefile real, konversi terlebih dahulu ke GeoJSON
// menggunakan tools seperti ogr2ogr atau QGIS
// Contoh penggunaan:
// loadGeoJSON('data/jalan.geojson', layers.jalan, { color: '#FF6B6B', weight: 4 });

console.log('Peta GIS Kabupaten Jepara telah dimuat!');
console.log('Untuk menggunakan data shapefile real, konversi ke GeoJSON terlebih dahulu.');


