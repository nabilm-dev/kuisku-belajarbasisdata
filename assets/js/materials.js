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
    id: "modul-aggregate",
    title: "Modul 3 (Praktikum 7): Aggregate Function (SUM, AVG, COUNT)",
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
    title: "Modul 4 (Praktikum 7): GROUP BY, HAVING & Perbedaan WHERE vs HAVING",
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
    title: "Modul 5 (Praktikum 7): Praktikum JOIN, GROUP BY & HAVING",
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
  }
];
