# Tel-U KTM Care — Portal Pencarian & Pelaporan Kehilangan KTM Universitas Telkom

Website statis interaktif (tanpa dependensi eksternal / tanpa build step) untuk mencari dan melaporkan kehilangan serta penemuan Kartu Tanda Mahasiswa (KTM) di lingkungan **Universitas Telkom**.

## Fitur Utama

1. **Pencarian & Filter Real-Time**
   - Cari berdasarkan **NIM**, **Nama Mahasiswa**, **Program Studi**, **Fakultas**, atau **Lokasi Kampus**.
   - Filter berdasarkan status (**Semua**, **Hilang**, **Ditemukan**, **Dikembalikan**), **7 Fakultas Tel-U** (FIF, FTE, FRI, FEB, FKS, FIK, FIT), dan lokasi kampus.
2. **Pelaporan Dua Arah (Kehilangan & Penemuan)**
   - **Lapor Kehilangan KTM**: Untuk mahasiswa yang kehilangan KTM.
   - **Lapor Penemuan KTM**: Untuk penemu/petugas yang menemukan KTM beserta titik penitipan (misal Pos Security TULT, Open Library, SSC Gedung Bangkit).
3. **Deteksi Kecocokan Otomatis (Smart Match)**
   - Sistem otomatis mendeteksi apabila ada laporan *Kehilangan* dan *Penemuan* dengan NIM atau Nama Mahasiswa yang sama.
4. **Verifikasi Klaim & Pembaruan Status**
   - Preview kartu KTM virtual pada modal detail, kontak cepat via WhatsApp / salin kontak, serta verifikasi 4 digit terakhir NIM sebelum mengubah status menjadi **Dikembalikan**.
5. **Penyimpanan Lokal & Ekspor JSON**
   - Seluruh laporan tersimpan otomatis di `localStorage` browser dan dapat diekspor ke file `.json`.

## Cara Menjalankan

Cukup buka file `index.html` langsung di browser (Chrome, Edge, Firefox), atau jalankan melalui web server statis apa pun.
