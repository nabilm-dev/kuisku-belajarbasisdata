window.KUISKU_QUIZZES = [
  {
    id: "kuis-erd-normalisasi",
    title: "Kuis 1: Pemodelan Data, ERD & Normalisasi",
    course: "Basis Data",
    durationMinutes: 20,
    badge: "Teori & Konsep",
    description: "Evaluasi pemahaman tentang Entity Relationship Diagram (ERD), Primary/Foreign Key, serta bentuk normal 1NF, 2NF, dan 3NF.",
    questions: [
      {
        id: 1,
        type: "mcq",
        text: "Atribut atau himpunan atribut yang dapat mengidentifikasi setiap baris (tuple) secara unik dalam sebuah tabel disebut...",
        options: [
          "Foreign Key",
          "Primary Key",
          "Composite Attribute",
          "Derived Attribute"
        ],
        answer: 1,
        explanation: "Primary Key adalah kandidat kunci yang dipilih untuk mengidentifikasi setiap baris secara unik dan tidak boleh bernilai NULL."
      },
      {
        id: 2,
        type: "mcq",
        text: "Syarat utama agar sebuah relasi memenuhi Bentuk Normal Pertama (1NF) adalah...",
        options: [
          "Tidak ada ketergantungan transitif antar atribut bukan kunci",
          "Semua atribut bukan kunci bergantung penuh pada Primary Key",
          "Setiap nilai atribut bersifat atomik (tidak bernilai ganda / multi-valued)",
          "Semua tabel hanya memiliki satu kolom kunci"
        ],
        answer: 2,
        explanation: "1NF mengharuskan setiap sel pada tabel berisi nilai tunggal (atomik) dan tidak ada kelompok berulang (repeating groups)."
      },
      {
        id: 3,
        type: "mcq",
        text: "Ketergantungan parsial (partial dependency) pada composite primary key dihilangkan pada tahap...",
        options: [
          "1NF (First Normal Form)",
          "2NF (Second Normal Form)",
          "3NF (Third Normal Form)",
          "BCNF (Boyce-Codd Normal Form)"
        ],
        answer: 1,
        explanation: "2NF mensyaratkan tabel sudah dalam 1NF dan setiap atribut bukan kunci bergantung penuh (fully functionally dependent) pada seluruh bagian Primary Key."
      },
      {
        id: 4,
        type: "mcq",
        text: "Relasi Many-to-Many (M:N) antara entitas Mahasiswa dan MataKuliah dalam implementasi tabel relasional dipecah menggunakan...",
        options: [
          "Menambahkan Foreign Key di salah satu tabel saja",
          "Menghapus Primary Key dari kedua tabel",
          "Membuat tabel penghubung (junction/associative table) seperti KRS",
          "Menggabungkan kedua tabel menjadi satu tabel besar"
        ],
        answer: 2,
        explanation: "Relasi M:N direpresentasikan dengan tabel perantara yang menyimpan Foreign Key dari kedua entitas."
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
        text: "Pada tabel <code>produk(id_produk, nama_produk, kategori, harga, stok)</code>, kolom yang paling tepat menjadi Primary Key adalah...",
        options: ["nama_produk", "kategori", "id_produk", "harga"],
        answer: 2,
        explanation: "id_produk unik untuk setiap produk dan tidak berubah."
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
    title: "Kuis 5: Evaluasi Akhir (ERD s.d GROUP BY)",
    course: "Basis Data",
    durationMinutes: 30,
    badge: "Evaluasi Lengkap",
    description: "Ujian simulasi campuran seluruh materi: PK/FK, Normalisasi 1NF–3NF, JOIN, fungsi agregat, GROUP BY, HAVING, dan LIMIT.",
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
        text: "Kolom bukan kunci yang bergantung pada kolom bukan kunci lainnya (<code>nim -> kode_prodi -> nama_prodi</code>) harus dipisahkan pada tahap...",
        options: ["1NF", "2NF", "3NF", "JOIN"],
        answer: 2,
        explanation: "Ketergantungan transitif (transitive dependency) dihilangkan pada tahap 3NF."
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
