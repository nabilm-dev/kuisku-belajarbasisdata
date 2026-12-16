window.KUISKU_QUIZZES = [
  {
    id: "kuis-sql-dasar",
    title: "Kuis 1: SQL Dasar (SELECT, WHERE & ORDER BY)",
    course: "Basis Data",
    durationMinutes: 15,
    badge: "SQL Dasar",
    description: "Latihan dasar pengambilan data dengan SELECT, penyaringan baris WHERE, DISTINCT, LIKE, dan pengurutan ORDER BY.",
    questions: [
      {
        id: 1,
        type: "mcq",
        text: "Perintah SQL untuk menampilkan kolom <code>kota</code> dari tabel <code>pelanggan</code> tanpa menampilkan nama kota yang duplikat adalah...",
        options: [
          "SELECT UNIQUE kota FROM pelanggan;",
          "SELECT DISTINCT kota FROM pelanggan;",
          "SELECT ONLY kota FROM pelanggan;",
          "SELECT GROUP kota FROM pelanggan;"
        ],
        answer: 1,
        explanation: "SELECT DISTINCT digunakan untuk menghilangkan baris duplikat pada hasil query."
      },
      {
        id: 2,
        type: "mcq",
        text: "Kata kunci untuk mengurutkan hasil query dari nilai terbesar ke terkecil (misalnya IPK tertinggi ke terendah) adalah...",
        options: [
          "ORDER BY ipk ASC",
          "ORDER BY ipk DESC",
          "GROUP BY ipk DESC",
          "WHERE ipk MAX"
        ],
        answer: 1,
        explanation: "DESC (Descending) mengurutkan dari nilai terbesar ke terkecil."
      },
      {
        id: 3,
        type: "sql",
        text: "Tuliskan query SQL untuk menampilkan semua kolom dari tabel <code>mahasiswa</code> yang berasal dari prodi <code>'TI'</code>.",
        placeholder: "SELECT * FROM ...",
        sampleAnswer: "SELECT * FROM mahasiswa WHERE prodi = 'TI';",
        requiredTokens: ["select", "*", "from", "mahasiswa", "where", "prodi", "'ti'"],
        explanation: "Gunakan SELECT * FROM mahasiswa WHERE prodi = 'TI';"
      },
      {
        id: 4,
        type: "sql",
        text: "Tuliskan query SQL untuk menampilkan <code>nama</code> dan <code>ipk</code> dari tabel <code>mahasiswa</code> yang memiliki <code>ipk >= 3.50</code>, diurutkan dari IPK tertinggi.",
        placeholder: "SELECT nama, ipk FROM ...",
        sampleAnswer: "SELECT nama, ipk FROM mahasiswa WHERE ipk >= 3.50 ORDER BY ipk DESC;",
        requiredTokens: ["select", "nama", "ipk", "from", "mahasiswa", "where", "3.5", "order by", "desc"],
        explanation: "Gunakan WHERE ipk >= 3.50 dan ORDER BY ipk DESC."
      }
    ]
  },
  {
    id: "kuis-sql-dml-query",
    title: "Kuis 2: Query SQL (SELECT, JOIN & Agregasi)",
    course: "Basis Data",
    durationMinutes: 25,
    badge: "SQL Praktikum",
    description: "Latihan penulisan dan pemahaman perintah SELECT, WHERE, JOIN, GROUP BY, dan HAVING pada sistem basis data relasional.",
    questions: [
      {
        id: 1,
        type: "mcq",
        text: "Klausa SQL yang digunakan untuk menyaring hasil pengelompokan setelah fungsi agregat (seperti COUNT, SUM, AVG) dijalankan adalah...",
        options: [
          "WHERE",
          "ORDER BY",
          "HAVING",
          "DISTINCT"
        ],
        answer: 2,
        explanation: "WHERE menyaring baris sebelum pengelompokan, sedangkan HAVING menyaring grup setelah GROUP BY dan fungsi agregat."
      },
      {
        id: 2,
        type: "mcq",
        text: "Jenis JOIN yang mengembalikan seluruh baris dari tabel kiri dan hanya baris yang cocok dari tabel kanan (bernilai NULL jika tidak cocok) adalah...",
        options: [
          "INNER JOIN",
          "LEFT JOIN",
          "RIGHT JOIN",
          "CROSS JOIN"
        ],
        answer: 1,
        explanation: "LEFT JOIN mempertahankan semua baris dari tabel kiri meskipun tidak ada pasangan yang cocok di tabel kanan."
      },
      {
        id: 3,
        type: "sql",
        text: "Tuliskan query SQL untuk menampilkan kolom <code>nama</code> dan <code>ipk</code> dari tabel <code>mahasiswa</code> yang memiliki <code>ipk</code> lebih besar atau sama dengan <code>3.50</code>, diurutkan dari IPK tertinggi.",
        placeholder: "SELECT ...",
        sampleAnswer: "SELECT nama, ipk FROM mahasiswa WHERE ipk >= 3.50 ORDER BY ipk DESC;",
        requiredTokens: ["select", "nama", "ipk", "from", "mahasiswa", "where", "3.5", "order by", "desc"],
        explanation: "Gunakan SELECT nama, ipk FROM mahasiswa WHERE ipk >= 3.50 ORDER BY ipk DESC;"
      },
      {
        id: 4,
        type: "sql",
        text: "Tuliskan query SQL untuk menghitung jumlah mahasiswa pada setiap <code>prodi</code> dari tabel <code>mahasiswa</code> (gunakan GROUP BY).",
        placeholder: "SELECT prodi, COUNT(*) ...",
        sampleAnswer: "SELECT prodi, COUNT(*) AS jumlah FROM mahasiswa GROUP BY prodi;",
        requiredTokens: ["select", "prodi", "count(", "from", "mahasiswa", "group by", "prodi"],
        explanation: "Gunakan fungsi agregat COUNT(*) bersama GROUP BY prodi."
      }
    ]
  },
  {
    id: "kuis-toko-online",
    title: "Kuis 3: Studi Kasus Toko Online",
    course: "Basis Data",
    durationMinutes: 20,
    badge: "Use Case E-Commerce",
    description: "Latihan query pada tabel produk, pelanggan, dan pesanan (WHERE, IN, ORDER BY, SUM, AVG, GROUP BY).",
    questions: [
      {
        id: 1,
        type: "mcq",
        text: "Operator SQL untuk mencari produk yang harganya antara <code>50000</code> sampai <code>150000</code> adalah...",
        options: [
          "WHERE harga IN (50000, 150000)",
          "WHERE harga BETWEEN 50000 AND 150000",
          "WHERE harga LIKE 50000-150000",
          "HAVING harga = 50000"
        ],
        answer: 1,
        explanation: "BETWEEN nilai_awal AND nilai_akhir menyaring rentang nilai secara inklusif."
      },
      {
        id: 2,
        type: "mcq",
        text: "Operator SQL untuk mencari pelanggan yang berasal dari <code>'Jakarta'</code> atau <code>'Bandung'</code> secara ringkas adalah...",
        options: [
          "WHERE kota IN ('Jakarta', 'Bandung')",
          "WHERE kota BETWEEN 'Jakarta' AND 'Bandung'",
          "WHERE kota = 'Jakarta' AND 'Bandung'",
          "HAVING kota = 'Jakarta'"
        ],
        answer: 0,
        explanation: "IN ('Jakarta', 'Bandung') mengecek kecocokan dengan salah satu nilai di dalam daftar."
      },
      {
        id: 3,
        type: "sql",
        text: "Tuliskan query SQL untuk menampilkan <code>nama_produk</code> dan <code>harga</code> dari tabel <code>produk</code> yang stoknya habis (<code>stok = 0</code>), diurutkan dari harga termurah.",
        placeholder: "SELECT nama_produk, harga FROM ...",
        sampleAnswer: "SELECT nama_produk, harga FROM produk WHERE stok = 0 ORDER BY harga ASC;",
        requiredTokens: ["select", "nama_produk", "harga", "from", "produk", "where", "stok", "0", "order by", "harga"],
        explanation: "Gunakan WHERE stok = 0 lalu ORDER BY harga ASC."
      },
      {
        id: 4,
        type: "sql",
        text: "Tuliskan query SQL untuk menghitung rata-rata <code>harga</code> produk per <code>kategori</code> pada tabel <code>produk</code>.",
        placeholder: "SELECT kategori, AVG(harga) ...",
        sampleAnswer: "SELECT kategori, AVG(harga) AS rata_harga FROM produk GROUP BY kategori;",
        requiredTokens: ["select", "kategori", "avg(", "harga", "from", "produk", "group by", "kategori"],
        explanation: "Gunakan AVG(harga) dan GROUP BY kategori."
      }
    ]
  },
  {
    id: "kuis-perpustakaan-klinik",
    title: "Kuis 4: Studi Kasus Perpustakaan & Klinik",
    course: "Basis Data",
    durationMinutes: 20,
    badge: "Use Case JOIN & Filter",
    description: "Evaluasi penggunaan LIKE, BETWEEN, DISTINCT, LEFT JOIN, serta HAVING pada kasus perpustakaan dan klinik.",
    questions: [
      {
        id: 1,
        type: "mcq",
        text: "Untuk mencari buku yang judulnya mengandung kata <code>'Basis Data'</code> di mana saja, klausa WHERE yang tepat adalah...",
        options: [
          "WHERE judul = 'Basis Data'",
          "WHERE judul LIKE '%Basis Data%'",
          "WHERE judul IN ('Basis Data')",
          "WHERE judul BETWEEN 'Basis Data'"
        ],
        answer: 1,
        explanation: "Wildcard % di depan dan belakang mencocokkan teks apa pun sebelum dan sesudah kata tersebut."
      },
      {
        id: 2,
        type: "mcq",
        text: "Klausa SQL untuk menampilkan daftar <code>kota</code> pasien tanpa duplikat adalah...",
        options: [
          "SELECT UNIQUE kota FROM pasien",
          "SELECT DISTINCT kota FROM pasien",
          "SELECT ONLY kota FROM pasien",
          "SELECT GROUP kota FROM pasien"
        ],
        answer: 1,
        explanation: "SELECT DISTINCT menghapus baris duplikat pada hasil."
      },
      {
        id: 3,
        type: "sql",
        text: "Tuliskan query SQL untuk menampilkan semua kolom dari tabel <code>pasien</code> yang umurnya antara <code>20</code> dan <code>40</code> (gunakan BETWEEN).",
        placeholder: "SELECT * FROM pasien WHERE ...",
        sampleAnswer: "SELECT * FROM pasien WHERE umur BETWEEN 20 AND 40;",
        requiredTokens: ["select", "*", "from", "pasien", "where", "umur", "between", "20", "and", "40"],
        explanation: "Gunakan WHERE umur BETWEEN 20 AND 40."
      },
      {
        id: 4,
        type: "sql",
        text: "Tuliskan query SQL untuk menampilkan <code>kategori</code> dan jumlah buku (<code>COUNT(*)</code>) dari tabel <code>buku</code> yang jumlah bukunya lebih dari <code>10</code>.",
        placeholder: "SELECT kategori, COUNT(*) ...",
        sampleAnswer: "SELECT kategori, COUNT(*) FROM buku GROUP BY kategori HAVING COUNT(*) > 10;",
        requiredTokens: ["select", "kategori", "count(", "from", "buku", "group by", "kategori", "having", "10"],
        explanation: "Saring kelompok berdasarkan COUNT(*) > 10 menggunakan HAVING."
      }
    ]
  },
  {
    id: "kuis-evaluasi-akhir",
    title: "Kuis 5: Evaluasi Akhir Query SQL (SELECT s.d GROUP BY)",
    course: "Basis Data",
    durationMinutes: 30,
    badge: "Evaluasi Lengkap",
    description: "Ujian simulasi campuran seluruh materi Query SQL: SELECT, WHERE, JOIN, fungsi agregat, GROUP BY, HAVING, dan ORDER BY.",
    questions: [
      {
        id: 1,
        type: "mcq",
        text: "Urutan penulisan klausa SQL yang BENAR dari awal hingga akhir adalah...",
        options: [
          "SELECT -> WHERE -> FROM -> GROUP BY -> HAVING -> ORDER BY",
          "SELECT -> FROM -> WHERE -> GROUP BY -> HAVING -> ORDER BY",
          "FROM -> SELECT -> WHERE -> GROUP BY -> HAVING -> ORDER BY",
          "SELECT -> FROM -> HAVING -> WHERE -> GROUP BY -> ORDER BY"
        ],
        answer: 1,
        explanation: "Urutan standar SQL: SELECT -> FROM -> WHERE -> GROUP BY -> HAVING -> ORDER BY."
      },
      {
        id: 2,
        type: "mcq",
        text: "Jika ingin menampilkan 5 baris teratas setelah diurutkan dengan <code>ORDER BY ipk DESC</code>, klausa tambahan yang digunakan adalah...",
        options: ["TOP 5", "LIMIT 5", "GROUP BY 5", "HAVING 5"],
        answer: 1,
        explanation: "LIMIT 5 membatasi hasil query menjadi maksimal 5 baris."
      },
      {
        id: 3,
        type: "sql",
        text: "Tuliskan query SQL untuk menampilkan <code>m.nama</code> dan <code>p.nama_prodi</code> dengan menggabungkan <code>mahasiswa m</code> dan <code>prodi p</code> melalui <code>kode_prodi</code> (INNER JOIN).",
        placeholder: "SELECT m.nama, p.nama_prodi FROM ...",
        sampleAnswer: "SELECT m.nama, p.nama_prodi FROM mahasiswa m INNER JOIN prodi p ON m.kode_prodi = p.kode_prodi;",
        requiredTokens: ["select", "m.nama", "p.nama_prodi", "from", "mahasiswa", "join", "prodi", "on", "kode_prodi"],
        explanation: "Gunakan INNER JOIN prodi p ON m.kode_prodi = p.kode_prodi."
      },
      {
        id: 4,
        type: "sql",
        text: "Tuliskan query SQL untuk menampilkan <code>prodi</code> dan rata-rata IPK (<code>AVG(ipk)</code>) dari tabel <code>mahasiswa</code>, hanya untuk prodi yang rata-rata IPK-nya di atas <code>3.20</code>.",
        placeholder: "SELECT prodi, AVG(ipk) ...",
        sampleAnswer: "SELECT prodi, AVG(ipk) FROM mahasiswa GROUP BY prodi HAVING AVG(ipk) > 3.20;",
        requiredTokens: ["select", "prodi", "avg(", "ipk", "from", "mahasiswa", "group by", "prodi", "having", "3.2"],
        explanation: "Gunakan GROUP BY prodi dan HAVING AVG(ipk) > 3.20."
      }
    ]
  }
];
