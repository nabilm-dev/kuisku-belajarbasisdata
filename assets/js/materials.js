window.KUISKU_MATERIALS = [
  {
    id: "modul-where-dasar",
    title: "Modul 1 (Praktikum 5): WHERE, Perbandingan & Logika (AND, OR, NOT)",
    badge: "Praktikum 5 • Bagian 1",
    summary: "Materi dosen menggunakan tabel mahasiswa(nim, nama, prodi, semester, ipk) untuk menyaring data dengan WHERE.",
    sections: [
      {
        heading: "1. Operator Perbandingan",
        points: [
          "<code>=</code> (sama dengan), <code>!=</code> atau <code>&lt;&gt;</code> (tidak sama dengan).",
          "<code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code> untuk angka seperti <code>ipk</code> dan <code>semester</code>.",
          "<strong>Catatan dosen:</strong> Nilai bertipe teks pakai tanda petik satu (<code>'Informatika'</code>), sedangkan numerik tidak pakai tanda petik (<code>semester = 2</code>)."
        ]
      },
      {
        heading: "2. Operator Logika: AND, OR, NOT",
        points: [
          "<code>AND</code>: seluruh kondisi harus terpenuhi.",
          "<code>OR</code>: salah satu kondisi terpenuhi.",
          "<code>NOT</code>: membalikkan kondisi (contoh: <code>WHERE NOT prodi = 'Informatika'</code> sama dengan <code>WHERE prodi &lt;&gt; 'Informatika'</code>).",
          "<strong>Catatan Penting:</strong> <code>AND</code> punya prioritas lebih tinggi daripada <code>OR</code>, jadi gunakan tanda kurung: <code>WHERE prodi = 'Informatika' AND (semester = 2 OR semester = 4);</code>"
        ]
      }
    ],
    codeExample: `-- Contoh Praktikum 5 (tabel mahasiswa):
SELECT * FROM mahasiswa
WHERE prodi = 'Informatika' AND (semester = 2 OR semester = 4);`,
    tip: "Kalau ada gabungan AND dan OR, selalu bungkus kondisi OR di dalam tanda kurung (...)."
  },
  {
    id: "modul-where-lanjut",
    title: "Modul 2 (Praktikum 5): LIKE (% dan _), IN, BETWEEN & IS NULL",
    badge: "Praktikum 5 • Bagian 2",
    summary: "Pencarian pola karakter, daftar nilai, rentang angka, dan pengecekan nilai kosong (NULL).",
    sections: [
      {
        heading: "1. Operator LIKE (% dan _)",
        points: [
          "<code>%</code> mewakili nol, satu, atau banyak karakter. Contoh: <code>'D%'</code> (diawali D), <code>'%i'</code> (diakhiri i), <code>'%an%'</code> (mengandung an).",
          "<code>_</code> (underscore) mewakili <strong>tepat satu karakter</strong>. Contoh: <code>WHERE nama LIKE 'A__';</code> mencari nama 3 huruf yang diawali A."
        ]
      },
      {
        heading: "2. Operator IN, BETWEEN & IS NULL",
        points: [
          "<code>WHERE prodi IN ('Informatika', 'Sistem Informasi')</code>: alternatif ringkas dari OR berulang.",
          "<code>WHERE ipk BETWEEN 3.00 AND 3.50</code>: rentang nilai (batas awal dan akhir ikut masuk).",
          "<code>WHERE ipk IS NULL</code> / <code>IS NOT NULL</code>: memeriksa apakah kolom bernilai kosong (NULL) atau sudah terisi."
        ]
      }
    ],
    codeExample: `SELECT * FROM mahasiswa
WHERE prodi IN ('Informatika', 'Sistem Informasi')
AND ipk >= 3.20;`,
    tip: "Ingat bedanya: % untuk banyak karakter, _ untuk tepat 1 karakter!"
  },
  {
    id: "modul-p6-join-orderby",
    title: "Modul 3 (Praktikum 6): JOIN (INNER/LEFT/RIGHT), ORDER BY 2 Kolom & db_banquet_event",
    badge: "Praktikum 6 • Lengkap",
    summary: "Materi dosen Praktikum 6: JOIN antar 2–4 tabel, ORDER BY multi-kolom, urutan konseptual query, dan studi kasus db_banquet_event.",
    sections: [
      {
        heading: "1. INNER JOIN, LEFT JOIN & RIGHT JOIN",
        points: [
          "<strong>INNER JOIN:</strong> Hanya data yang punya pasangan cocok di kedua tabel.",
          "<strong>LEFT JOIN:</strong> Seluruh data tabel kiri tetap tampil (yang tidak punya pasangan bernilai <code>NULL</code>, dan jika dihitung <code>COUNT(tabel_kanan.id)</code> hasilnya <code>0</code>).",
          "<strong>RIGHT JOIN:</strong> Kebalikan LEFT JOIN — seluruh data tabel kanan tetap tampil."
        ]
      },
      {
        heading: "2. ORDER BY 2 Kolom & Urutan Konseptual SQL",
        points: [
          "<strong>ORDER BY 2 kolom:</strong> <code>ORDER BY id_prodi ASC, nama DESC;</code> mengurutkan <code>id_prodi</code> naik dulu, lalu <code>nama</code> turun di tiap prodi.",
          "<strong>Urutan proses konseptual SQL:</strong> 1) <code>FROM</code> & <code>JOIN</code> → 2) <code>ON</code> → 3) <code>GROUP BY</code> → 4) <code>ORDER BY</code> → 5) <code>SELECT</code>. <em>(Catatan: saat menulis query, <code>SELECT</code> tetap ditulis paling awal!)</em>"
        ]
      },
      {
        heading: "3. Tabel Studi Kasus db_banquet_event (Praktikum 6)",
        points: [
          "<code>data_venue(venue_id, nama_venue, jenis_venue, kapasitas_max, harga_sewa, lokasi)</code>",
          "<code>data_klien(klien_id, nama_organisasi_klien, kategori_klien, nama_pic, kota)</code>",
          "<code>data_event(event_id, nama_event, jenis_event, tanggal_event, jumlah_peserta, venue_id, klien_id)</code>",
          "<code>booking_order(booking_id, event_id, status_booking, total_biaya_venue, sisa_pembayaran)</code>"
        ]
      }
    ],
    codeExample: `-- Contoh Praktikum 6 (LEFT JOIN + GROUP BY + ORDER BY):
SELECT prodi.nama_prodi, COUNT(mahasiswa.nim) AS jumlah_mahasiswa
FROM prodi
LEFT JOIN mahasiswa ON prodi.id_prodi = mahasiswa.id_prodi
GROUP BY prodi.id_prodi, prodi.nama_prodi
ORDER BY jumlah_mahasiswa DESC;`,
    tip: "Di Praktikum 6, untuk menghitung jumlah event tiap venue (termasuk venue yang 0 event), gunakan LEFT JOIN lalu COUNT(data_event.Event_id)!"
  }
,
  {
    id: "modul-aggregate",
    title: "Modul 4 (Praktikum 7): Aggregate Function (SUM, AVG, COUNT)",
    badge: "Praktikum 7 • Bagian 1",
    summary: "Materi dosen db_penjualan menggunakan tabel kategori, produk, dan transaksi untuk menghitung laporan.",
    sections: [
      {
        heading: "1. Fungsi Agregat Utama",
        points: [
          "<code>SUM(total_harga)</code>: menjumlahkan seluruh nilai kolom numerik.",
          "<code>AVG(total_harga)</code>: menghitung nilai rata-rata.",
          "<code>COUNT(*)</code>: menghitung jumlah baris data.",
          "<code>MIN(kolom)</code> & <code>MAX(kolom)</code>: nilai terkecil dan terbesar."
        ]
      },
      {
        heading: "2. Perbedaan COUNT(*), COUNT(kolom) & COUNT(DISTINCT kolom)",
        points: [
          "<code>COUNT(*)</code>: menghitung <strong>seluruh baris data</strong>.",
          "<code>COUNT(kolom)</code>: menghitung baris yang kolomnya <strong>tidak NULL</strong>.",
          "<code>COUNT(DISTINCT kolom)</code>: menghitung <strong>jumlah nilai unik</strong> yang tidak NULL (contoh: jumlah produk berbeda yang pernah ditransaksikan)."
        ]
      }
    ],
    codeExample: `-- Contoh db_penjualan (tabel transaksi):
SELECT SUM(total_harga) AS total_penjualan FROM transaksi WHERE total_harga > 1000000;
SELECT COUNT(DISTINCT id_produk) AS produk_berbeda FROM transaksi;`,
    tip: "COUNT() menghitung jumlah baris, sedangkan SUM() menjumlahkan nilai angka."
  },
  {
    id: "modul-groupby-having",
    title: "Modul 5 (Praktikum 7): GROUP BY, HAVING & Perbedaan WHERE vs HAVING",
    badge: "Praktikum 7 • Bagian 2",
    summary: "Mengelompokkan data transaksi dan menyaring hasil kelompok dengan HAVING serta ORDER BY.",
    sections: [
      {
        heading: "1. GROUP BY & Beberapa Agregat Sekaligus",
        points: [
          "<code>GROUP BY id_produk</code> mengelompokkan baris berdasarkan kolom yang nilainya sama.",
          "Kita bisa memakai <code>COUNT(*)</code>, <code>SUM()</code>, dan <code>AVG()</code> bersamaan dalam satu query."
        ]
      },
      {
        heading: "2. Perbedaan WHERE vs HAVING (Penting!)",
        points: [
          "<strong>WHERE:</strong> Menyaring <strong>baris data</strong>, digunakan <strong>sebelum GROUP BY</strong>, tidak bisa memfilter hasil agregat (SUM/AVG/COUNT).",
          "<strong>HAVING:</strong> Menyaring <strong>hasil pengelompokan</strong>, digunakan <strong>setelah GROUP BY</strong>, bisa memfilter hasil <code>SUM()</code>, <code>AVG()</code>, <code>COUNT()</code>, serta mendukung <code>AND</code>/<code>OR</code>."
        ]
      }
    ],
    codeExample: `SELECT id_produk, SUM(total_harga) AS total_penjualan
FROM transaksi
GROUP BY id_produk
HAVING SUM(total_harga) > 1000000
ORDER BY total_penjualan DESC;`,
    tip: "Urutan standar: SELECT -> FROM -> WHERE -> GROUP BY -> HAVING -> ORDER BY."
  },
  {
    id: "modul-join-groupby",
    title: "Modul 6 (Praktikum 7): Praktikum JOIN, GROUP BY & HAVING",
    badge: "Praktikum 7 • Bagian 3",
    summary: "Menggabungkan tabel transaksi, produk, dan kategori pada db_penjualan untuk laporan lengkap.",
    sections: [
      {
        heading: "Struktur Tabel db_penjualan (Dosen)",
        points: [
          "<code>kategori(id_kategori, nama_kategori)</code>",
          "<code>produk(id_produk, nama_produk, id_kategori, harga)</code>",
          "<code>transaksi(id_transaksi, tanggal, id_produk, jumlah, total_harga)</code>"
        ]
      },
      {
        heading: "Menggabungkan JOIN + GROUP BY + HAVING",
        points: [
          "Gabungkan <code>transaksi</code> dengan <code>produk</code> lewat <code>ON transaksi.id_produk = produk.id_produk</code>.",
          "Semua kolom non-agregat di <code>SELECT</code> (misal <code>produk.id_produk, produk.nama_produk</code>) ikut ditulis di <code>GROUP BY</code>."
        ]
      }
    ],
    codeExample: `SELECT produk.nama_produk, SUM(transaksi.total_harga) AS total_penjualan
FROM transaksi
JOIN produk ON transaksi.id_produk = produk.id_produk
GROUP BY produk.id_produk, produk.nama_produk
HAVING SUM(transaksi.total_harga) > 2000000;`,
    tip: "Untuk menghubungkan transaksi ke nama_kategori, kamu bisa JOIN ke produk dulu lalu JOIN lagi ke kategori!"
  },
  {
    id: "modul-dml-crud",
    title: "Modul 7: Manipulasi Data (INSERT, UPDATE, DELETE)",
    badge: "DML • Lengkap",
    summary: "Perintah Data Manipulation Language (DML) untuk menambah baris baru, mengubah nilai kolom, dan menghapus baris data.",
    sections: [
      {
        heading: "1. Menambah Data (INSERT INTO)",
        points: [
          "<code>INSERT INTO nama_tabel (kolom1, kolom2) VALUES (nilai1, nilai2);</code>",
          "Nilai teks wajib diapit tanda petik satu (<code>'Jakarta'</code>), sedangkan angka ditulis langsung (<code>4.8</code>)."
        ]
      },
      {
        heading: "2. Mengubah & Menghapus Data (UPDATE & DELETE)",
        points: [
          "<code>UPDATE nama_tabel SET kolom1 = nilai_baru WHERE kondisi;</code>",
          "<code>DELETE FROM nama_tabel WHERE kondisi;</code>",
          "<strong>Peringatan Penting:</strong> Selalu sertakan klausa <code>WHERE</code> pada <code>UPDATE</code> dan <code>DELETE</code> agar tidak mengubah/menghapus seluruh baris tabel!"
        ]
      }
    ],
    codeExample: `INSERT INTO driver (id_driver, nama_driver, kota, rating, kendaraan) VALUES ('DRV06', 'Nadia', 'Yogyakarta', 4.8, 'Motor');
UPDATE menu SET harga = 25000 WHERE id_menu = 'M01';
DELETE FROM perjalanan WHERE status = 'Dibatalkan';`,
    tip: "Sebelum menjalankan UPDATE atau DELETE di database nyata, biasakan cek dulu datanya pakai SELECT dengan kondisi WHERE yang sama!"
  }
];
