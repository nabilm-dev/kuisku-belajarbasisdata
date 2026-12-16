window.KUISKU_MATERIALS = [
  {
    id: "modul-sql-select",
    title: "Modul 1: Dasar Query SQL (SELECT, FROM, DISTINCT & LIMIT)",
    badge: "Langkah 1 • SQL Dasar",
    summary: "Memulai dari nol: cara mengambil data dari tabel menggunakan SELECT, memilih kolom tertentu, dan membuang duplikat.",
    sections: [
      {
        heading: "1. Mengambil Semua atau Sebagian Kolom",
        points: [
          "<code>SELECT * FROM mahasiswa;</code> mengambil <strong>semua kolom</strong> dari tabel <code>mahasiswa</code>.",
          "<code>SELECT nama, ipk FROM mahasiswa;</code> hanya mengambil kolom <code>nama</code> dan <code>ipk</code> saja (dipisah koma)."
        ]
      },
      {
        heading: "2. DISTINCT & LIMIT",
        points: [
          "<code>SELECT DISTINCT prodi FROM mahasiswa;</code> menghilangkan nilai ganda (duplikat) pada hasil query.",
          "<code>LIMIT 5</code> membatasi hasil query agar hanya menampilkan 5 baris pertama."
        ]
      }
    ],
    codeExample: `-- Ambil semua kolom
SELECT * FROM mahasiswa;

-- Ambil daftar prodi yang unik (tanpa duplikat)
SELECT DISTINCT prodi FROM mahasiswa;`,
    tip: "Selalu akhiri query SQL dengan tanda titik koma (;) sebagai kebiasaan yang rapi."
  },
  {
    id: "modul-sql-where",
    title: "Modul 2: Menyaring Data dengan WHERE (LIKE, BETWEEN, IN)",
    badge: "Langkah 2 • Filter Data",
    summary: "Belajar menyaring baris yang memenuhi syarat tertentu menggunakan klausa WHERE dan berbagai operatornya.",
    sections: [
      {
        heading: "1. Operator Perbandingan & Logika",
        points: [
          "Operator dasar: <code>=</code>, <code>!=</code> (atau <code>&lt;&gt;</code>), <code>&gt;</code>, <code>&gt;=</code>, <code>&lt;</code>, <code>&lt;=</code>.",
          "Gabungkan syarat dengan <code>AND</code> (keduanya harus benar) atau <code>OR</code> (salah satu benar).",
          "Untuk mengecek nilai kosong, gunakan <code>IS NULL</code> atau <code>IS NOT NULL</code> (bukan <code>= NULL</code>)."
        ]
      },
      {
        heading: "2. LIKE, BETWEEN, dan IN",
        points: [
          "<code>WHERE nama LIKE 'A%'</code> mencari nama yang diawali huruf A. Pakai <code>'%Basis Data%'</code> untuk mencari kata di posisi mana saja.",
          "<code>WHERE umur BETWEEN 20 AND 40</code> menyaring rentang angka dari 20 sampai 40.",
          "<code>WHERE kota IN ('Jakarta', 'Bandung')</code> mengecek apakah nilai cocok dengan salah satu isi daftar."
        ]
      }
    ],
    codeExample: `SELECT nama, ipk
FROM mahasiswa
WHERE ipk >= 3.50 AND prodi IN ('TI', 'SI');`,
    tip: "Nilai teks di SQL wajib diapit tanda kutip tunggal ('TI'), sedangkan angka ditulis langsung (3.50)."
  },
  {
    id: "modul-sql-orderby",
    title: "Modul 3: Mengurutkan Hasil dengan ORDER BY & Alias (AS)",
    badge: "Langkah 3 • Urutkan Data",
    summary: "Mengatur urutan tampilan data dari terkecil ke terbesar (ASC) atau terbesar ke terkecil (DESC).",
    sections: [
      {
        heading: "1. ASC vs DESC",
        points: [
          "<code>ORDER BY kolom ASC</code>: mengurutkan dari <strong>kecil ke besar</strong> (A–Z / termurah ke termahal). Ini default jika tidak ditulis.",
          "<code>ORDER BY kolom DESC</code>: mengurutkan dari <strong>besar ke kecil</strong> (Z–A / IPK tertinggi ke terendah)."
        ]
      },
      {
        heading: "2. Memberi Nama Alias Kolom (AS)",
        points: [
          "<code>SELECT COUNT(*) AS jumlah_mhs</code> memberi nama kolom sementara <code>jumlah_mhs</code> pada hasil query agar lebih mudah dibaca dan bisa dipakai di <code>ORDER BY</code>."
        ]
      }
    ],
    codeExample: `SELECT nama, ipk
FROM mahasiswa
WHERE ipk >= 3.00
ORDER BY ipk DESC
LIMIT 5;`,
    tip: "Urutan klausa selalu: SELECT -> FROM -> WHERE -> ORDER BY -> LIMIT."
  },
  {
    id: "modul-sql-join",
    title: "Modul 4: Menggabungkan Tabel dengan JOIN",
    badge: "Langkah 4 • JOIN",
    summary: "Mengambil data dari dua tabel sekaligus berdasarkan kolom penghubung yang cocok.",
    sections: [
      {
        heading: "Jenis-Jenis JOIN",
        points: [
          "<strong>INNER JOIN:</strong> Hanya menampilkan baris yang punya pasangan cocok di <strong>kedua tabel</strong>.",
          "<strong>LEFT JOIN:</strong> Menampilkan <strong>semua baris dari tabel kiri</strong>, dan data yang cocok dari tabel kanan (bernilai <code>NULL</code> jika tidak ada pasangan).",
          "<strong>RIGHT JOIN:</strong> Kebalikan LEFT JOIN — semua baris dari tabel kanan tetap tampil."
        ]
      },
      {
        heading: "Memakai Alias Tabel",
        points: [
          "Tulis <code>mahasiswa m INNER JOIN prodi p ON m.kode_prodi = p.kode_prodi</code> agar query lebih singkat dan jelas."
        ]
      }
    ],
    codeExample: `SELECT m.nim, m.nama, p.nama_prodi
FROM mahasiswa m
INNER JOIN prodi p ON m.kode_prodi = p.kode_prodi;`,
    tip: "Bagian ON adalah syarat pencocokan antara kolom penghubung kedua tabel."
  },
  {
    id: "modul-sql-groupby",
    title: "Modul 5: Fungsi Agregat, GROUP BY & HAVING",
    badge: "Langkah 5 • Agregasi",
    summary: "Menghitung jumlah, total, rata-rata, serta mengelompokkan data per kategori dengan GROUP BY dan HAVING.",
    sections: [
      {
        heading: "1. Fungsi Agregat",
        points: [
          "<code>COUNT(*)</code>: Menghitung jumlah baris.",
          "<code>SUM(kolom)</code>: Menjumlahkan total angka.",
          "<code>AVG(kolom)</code>: Menghitung rata-rata.",
          "<code>MAX(kolom)</code> & <code>MIN(kolom)</code>: Nilai terbesar & terkecil."
        ]
      },
      {
        heading: "2. GROUP BY & WHERE vs HAVING",
        points: [
          "Setiap kolom biasa di <code>SELECT</code> (selain di dalam <code>COUNT/SUM/AVG</code>) wajib ditulis ulang di <code>GROUP BY</code>.",
          "<strong>WHERE</strong> menyaring baris <em>sebelum</em> dikelompokkan. <strong>HAVING</strong> menyaring kelompok <em>setelah</em> <code>GROUP BY</code> dan fungsi agregat."
        ]
      }
    ],
    codeExample: `SELECT prodi, COUNT(*) AS jumlah_mhs, AVG(ipk) AS rata_ipk
FROM mahasiswa
GROUP BY prodi
HAVING COUNT(*) >= 5
ORDER BY jumlah_mhs DESC;`,
    tip: "Urutan lengkap query SQL: SELECT -> FROM -> JOIN -> WHERE -> GROUP BY -> HAVING -> ORDER BY -> LIMIT."
  }
];
