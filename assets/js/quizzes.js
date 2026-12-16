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
  }
];
