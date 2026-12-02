/**
 * Data referensi Fakultas, Program Studi, Lokasi Kampus Universitas Telkom,
 * serta data awal laporan KTM untuk demonstrasi sistem.
 */

window.TELU_FACULTIES = {
  FIF: {
    name: 'Fakultas Informatika (FIF)',
    prodi: [
      'S1 Informatika',
      'S1 Rekayasa Perangkat Lunak',
      'S1 Teknologi Informasi',
      'S1 Sains Data',
      'S2 Informatika',
      'S2 Ilmu Forensik'
    ]
  },
  FTE: {
    name: 'Fakultas Teknik Elektro (FTE)',
    prodi: [
      'S1 Teknik Telekomunikasi',
      'S1 Teknik Elektro',
      'S1 Teknik Komputer',
      'S1 Teknik Fisika',
      'S1 Teknik Biomedis',
      'S1 Smart Science and Technology'
    ]
  },
  FRI: {
    name: 'Fakultas Rekayasa Industri (FRI)',
    prodi: [
      'S1 Teknik Industri',
      'S1 Sistem Informasi',
      'S1 Teknik Logistik',
      'S1 Manajemen Rekayasa'
    ]
  },
  FEB: {
    name: 'Fakultas Ekonomi dan Bisnis (FEB)',
    prodi: [
      'S1 Manajemen Bisnis Telekomunikasi & Informatika (MBTI)',
      'S1 Akuntansi',
      'S1 Leisure Management',
      'S2 Manajemen'
    ]
  },
  FKS: {
    name: 'Fakultas Komunikasi dan Ilmu Sosial (FKS)',
    prodi: [
      'S1 Ilmu Komunikasi',
      'S1 Administrasi Bisnis',
      'S1 Hubungan Masyarakat (Digital PR)',
      'S1 Penyiaran Konten Digital'
    ]
  },
  FIK: {
    name: 'Fakultas Industri Kreatif (FIK)',
    prodi: [
      'S1 Desain Komunikasi Visual',
      'S1 Desain Produk',
      'S1 Desain Interior',
      'S1 Kriya',
      'S1 Seni Rupa'
    ]
  },
  FIT: {
    name: 'Fakultas Ilmu Terapan (FIT)',
    prodi: [
      'D3 Teknik Telekomunikasi',
      'D3 Rekayasa Perangkat Lunak Aplikasi',
      'D3 Sistem Informasi',
      'D3 Sistem Informasi Akuntansi',
      'D3 Teknologi Komputer',
      'D3 Manajemen Pemasaran',
      'D3 Perhotelan',
      'D4 Teknologi Rekayasa Multimedia'
    ]
  }
};

window.TELU_LOCATIONS = [
  'Telkom University Landmark Tower (TULT)',
  'Gedung Tokong Nanas (GKU)',
  'Gedung Bangkit (Rektorat / SSC)',
  'Gedung Manterawu / Open Library',
  'Gedung Cacuk Sudarijanto (A/B)',
  'Gedung Deli',
  'Gedung Karang / FIK',
  'Gedung Fakultas Ilmu Terapan (Selaru)',
  'Student Center & Tel-U Coffee',
  'Masjid Syamsul Ulum (MSU)',
  'Asrama Putra / Putri Tel-U',
  'Area Parkir Motor / Mobil Utama',
  'Gerbang Utama / Pos Security',
  'Lainnya (Tulis Manual)'
];

window.INITIAL_REPORTS = [
  {
    id: 'KTM-2601',
    type: 'found',
    studentName: 'Nadia Putri Maharani',
    nim: '1301223108',
    faculty: 'FIF',
    prodi: 'S1 Informatika',
    location: 'Telkom University Landmark Tower (TULT)',
    date: '2026-12-01',
    dropoff: 'Dititipkan di Meja Security Lobby TULT Lt. 1',
    notes: 'KTM ditemukan di sekitar area lift lantai 6 TULT setelah jam kuliah siang. Terdapat stiker kecil di sudut kanan belakang.',
    reporterName: 'Bagas (Security TULT)',
    contact: '081223445566',
    createdAt: '2026-12-01T14:20:00.000Z',
    history: [
      { time: '2026-12-01T14:20:00.000Z', label: 'Laporan penemuan dibuat & dititipkan di Lobby TULT Lt. 1' }
    ]
  },
  {
    id: 'KTM-2602',
    type: 'lost',
    studentName: 'Nadia Putri Maharani',
    nim: '1301223108',
    faculty: 'FIF',
    prodi: 'S1 Informatika',
    location: 'Telkom University Landmark Tower (TULT)',
    date: '2026-12-01',
    dropoff: 'Belum ditemukan',
    notes: 'Sepertinya terjatuh dari saku jaket saat keluar ruang kelas lantai 6 TULT menuju lift.',
    reporterName: 'Nadia Putri Maharani',
    contact: 'nadiaputri@student.telkomuniversity.ac.id',
    createdAt: '2026-12-01T16:05:00.000Z',
    history: [
      { time: '2026-12-01T16:05:00.000Z', label: 'Laporan kehilangan didaftarkan oleh pemilik' }
    ]
  },
  {
    id: 'KTM-2603',
    type: 'lost',
    studentName: 'Rafi Akbar Wijaya',
    nim: '1101230214',
    faculty: 'FTE',
    prodi: 'S1 Teknik Telekomunikasi',
    location: 'Gedung Tokong Nanas (GKU)',
    date: '2026-11-30',
    dropoff: 'Belum ditemukan',
    notes: 'Terakhir dipakai saat absensi di ruang KU3.02.04. Menggunakan lanyard warna merah marun Tel-U.',
    reporterName: 'Rafi Akbar Wijaya',
    contact: '085712349876',
    createdAt: '2026-11-30T11:40:00.000Z',
    history: [
      { time: '2026-11-30T11:40:00.000Z', label: 'Laporan kehilangan didaftarkan oleh pemilik' }
    ]
  },
  {
    id: 'KTM-2604',
    type: 'found',
    studentName: 'Aulia Rahma Kusuma',
    nim: '1202220089',
    faculty: 'FRI',
    prodi: 'S1 Sistem Informasi',
    location: 'Gedung Manterawu / Open Library',
    date: '2026-12-02',
    dropoff: 'Diserahkan ke Layanan Sirkulasi Open Library',
    notes: 'Tertinggal di mesin peminjaman buku mandiri Open Library lantai 2 pukul 10.15 WIB.',
    reporterName: 'Petugas Open Library',
    contact: 'openlib@telkomuniversity.ac.id',
    createdAt: '2026-12-02T03:30:00.000Z',
    history: [
      { time: '2026-12-02T03:30:00.000Z', label: 'KTM diamankan di Layanan Sirkulasi Open Library' }
    ]
  },
  {
    id: 'KTM-2605',
    type: 'lost',
    studentName: 'Dimas Prasetyo Nugroho',
    nim: '1401213412',
    faculty: 'FEB',
    prodi: 'S1 Manajemen Bisnis Telekomunikasi & Informatika (MBTI)',
    location: 'Masjid Syamsul Ulum (MSU)',
    date: '2026-11-29',
    dropoff: 'Belum ditemukan',
    notes: 'Kemungkinan terjatuh di area tempat wudhu atau rak sepatu sisi utara Masjid Syamsul Ulum.',
    reporterName: 'Dimas Prasetyo Nugroho',
    contact: '081398765432',
    createdAt: '2026-11-29T09:15:00.000Z',
    history: [
      { time: '2026-11-29T09:15:00.000Z', label: 'Laporan kehilangan didaftarkan oleh pemilik' }
    ]
  },
  {
    id: 'KTM-2606',
    type: 'returned',
    studentName: 'Siti Nurhaliza Zahra',
    nim: '1601220041',
    faculty: 'FIK',
    prodi: 'S1 Desain Komunikasi Visual',
    location: 'Gedung Karang / FIK',
    date: '2026-11-27',
    dropoff: 'Sudah diterima kembali oleh pemilik',
    notes: 'Ditemukan di studio gambar FIK lantai 2 dan telah diverifikasi langsung oleh pemilik.',
    reporterName: 'Hendra Saputra',
    contact: '082144556677',
    createdAt: '2026-11-27T08:00:00.000Z',
    history: [
      { time: '2026-11-27T08:00:00.000Z', label: 'Laporan penemuan dibuat oleh Hendra Saputra' },
      { time: '2026-11-27T13:10:00.000Z', label: 'Dikembalikan & diterima oleh Siti Nurhaliza Zahra' }
    ]
  },
  {
    id: 'KTM-2607',
    type: 'found',
    studentName: 'Fajar Ramadhan',
    nim: '6706233019',
    faculty: 'FIT',
    prodi: 'D3 Rekayasa Perangkat Lunak Aplikasi',
    location: 'Asrama Putra / Putri Tel-U',
    date: '2026-12-01',
    dropoff: 'Dititipkan di Pos Security Asrama Putra Gedung 4',
    notes: 'Ditemukan di dekat lapangan basket asrama putra sore hari.',
    reporterName: 'Rizwan (Kakak Asrama)',
    contact: '087811223344',
    createdAt: '2026-12-01T11:00:00.000Z',
    history: [
      { time: '2026-12-01T11:00:00.000Z', label: 'Laporan penemuan dibuat & dititipkan di Pos Asrama' }
    ]
  }
];
