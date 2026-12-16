window.KUISKU_MATERIALS = [
  {
    id: "modul-pengenalan-erd",
    title: "Modul 1: Pengenalan Basis Data, Tabel, Kunci (PK/FK) & Relasi",
    badge: "Langkah 1 • Pemula",
    summary: "Mulai dari nol: memahami apa itu tabel, baris, kolom, Primary Key, Foreign Key, serta cara menghubungkan dua tabel.",
    sections: [
      {
        heading: "1. Analogi Sederhana: Tabel Seperti Lembar Excel",
        points: [
          "<strong>Basis Data (Database):</strong> Kumpulan data yang tersimpan rapi di komputer agar mudah dicari, diubah, dan dihitung.",
          "<strong>Tabel:</strong> Seperti satu sheet di Excel (misalnya tabel <code>mahasiswa</code> atau tabel <code>prodi</code>).",
          "<strong>Kolom (Field / Atribut):</strong> Judul data di bagian atas, misalnya <code>nim</code>, <code>nama</code>, <code>ipk</code>.",
          "<strong>Baris (Record / Tuple):</strong> Satu data utuh milik satu orang/objek, misalnya satu baris data milik Budi."
        ]
      },
      {
        heading: "2. Primary Key (PK) vs Foreign Key (FK)",
        points: [
          "<strong>Primary Key (PK):</strong> Kolom yang menjadi <em>identitas unik</em> setiap baris. Syaratnya: <strong>tidak boleh kembar</strong> dan <strong>tidak boleh kosong (NULL)</strong>. Contoh: <code>nim</code> pada tabel <code>mahasiswa</code>.",
          "<strong>Foreign Key (FK):</strong> Kolom di suatu tabel yang merujuk ke Primary Key di tabel lain untuk menghubungkan keduanya. Contoh: kolom <code>kode_prodi</code> di tabel <code>mahasiswa</code> merujuk ke <code>kode_prodi</code> di tabel <code>prodi</code>."
        ]
      },
      {
        heading: "3. Jenis Relasi Antar Tabel (Kardinalitas)",
        points: [
          "<strong>One-to-One (1:1):</strong> 1 data hanya berpasangan dengan maksimal 1 data lain (contoh: 1 mahasiswa punya 1 KTM).",
          "<strong>One-to-Many (1:N):</strong> 1 data bisa punya banyak pasangan (contoh: 1 Prodi punya banyak Mahasiswa). Aturan: taruh Foreign Key di sisi <em>Many</em> (tabel <code>mahasiswa</code>).",
          "<strong>Many-to-Many (M:N):</strong> Banyak ke banyak (contoh: 1 Mahasiswa ambil banyak MataKuliah, dan 1 MataKuliah diambil banyak Mahasiswa). Aturan: <strong>wajib buat tabel penghubung (junction table)</strong> di tengahnya, misalnya tabel <code>krs</code> yang menyimpan <code>nim</code> dan <code>kode_mk</code>."
        ]
      }
    ],
    codeExample: `-- Contoh struktur 2 tabel yang saling terhubung:
Tabel prodi:       [ kode_prodi (PK) | nama_prodi ]
                   [ TI              | Teknik Informatika ]

Tabel mahasiswa:   [ nim (PK)  | nama  | kode_prodi (FK) | ipk ]
                   [ 230101001 | Budi  | TI              | 3.75 ]`,
    tip: "Kalau ketemu soal relasi M:N (banyak ke banyak), kuncinya selalu: pecah dengan tabel penghubung (junction/associative table)!"
  },
  {
    id: "modul-normalisasi",
    title: "Modul 2: Normalisasi (1NF, 2NF, 3NF) dari Nol",
    badge: "Langkah 2 • Konsep",
    summary: "Belajar merapikan tabel yang berantakan agar tidak ada data ganda atau error saat mengubah data.",
    sections: [
      {
        heading: "Kenapa Tabel Harus Dinormalisasi?",
        points: [
          "Kalau semua data ditumpuk di satu tabel besar, nanti ada data yang ditulis berulang-ulang (boros & rawan salah ketik saat update)."
        ]
      },
      {
        heading: "1. Bentuk Normal Pertama (1NF) — Harus Atomik",
        points: [
          "Setiap kotak (sel) hanya boleh berisi <strong>1 nilai tunggal (atomik)</strong>, tidak boleh ada daftar yang dipisah koma.",
          "Tidak boleh ada kolom berulang seperti <code>hobi1, hobi2, hobi3</code>."
        ]
      },
      {
        heading: "2. Bentuk Normal Kedua (2NF) — Hilangkan Ketergantungan Parsial",
        points: [
          "Syarat: sudah lolos <strong>1NF</strong>.",
          "Berlaku jika Primary Key-nya gabungan dari 2+ kolom (<em>composite key</em>), misalnya <code>(nim, kode_mk)</code> di tabel nilai.",
          "Kolom non-kunci tidak boleh hanya bergantung pada <em>sebagian</em> Primary Key. Contoh: <code>nama_mhs</code> hanya bergantung pada <code>nim</code> (bukan pada <code>kode_mk</code>), jadi <code>nama_mhs</code> harus dipindah ke tabel <code>mahasiswa</code>."
        ]
      },
      {
        heading: "3. Bentuk Normal Ketiga (3NF) — Hilangkan Ketergantungan Transitif",
        points: [
          "Syarat: sudah lolos <strong>2NF</strong>.",
          "Kolom biasa (non-kunci) tidak boleh bergantung pada kolom biasa lainnya.",
          "Contoh: di tabel <code>mahasiswa</code> ada <code>nim -> kode_prodi -> nama_prodi</code>. Karena <code>nama_prodi</code> bergantung pada <code>kode_prodi</code> (bukan langsung ke <code>nim</code>), maka pisahkan <code>kode_prodi</code> dan <code>nama_prodi</code> ke tabel <code>prodi</code>."
        ]
      }
    ],
    codeExample: `-- Sebelum 1NF (SALAH karena kolom hobi berisi banyak nilai):
| nim | nama | hobi            |
| 001 | Ani  | Coding, Basket  |

-- Sesudah 1NF (BENAR, setiap sel 1 nilai):
| nim | nama | hobi   |
| 001 | Ani  | Coding |
| 001 | Ani  | Basket |`,
    tip: "Cara cepat mengingat: 1NF = Satu nilai per sel | 2NF = Bergantung penuh pada seluruh PK | 3NF = Tidak ada kolom biasa bergantung pada kolom biasa lain."
  },
  {
    id: "modul-sql-dasar",
    title: "Modul 3: Dasar SQL (SELECT, WHERE & ORDER BY)",
    badge: "Langkah 3 • SQL Dasar",
    summary: "Belajar perintah dasar SQL untuk mengambil data, menyaring kondisi tertentu, dan mengurutkan hasilnya.",
    sections: [
      {
        heading: "1. Mengambil Kolom dengan SELECT & FROM",
        points: [
          "<code>SELECT * FROM mahasiswa;</code> artinya: ambil <strong>semua kolom</strong> dari tabel <code>mahasiswa</code>.",
          "<code>SELECT nama, ipk FROM mahasiswa;</code> artinya: hanya ambil kolom <code>nama</code> dan <code>ipk</code> saja."
        ]
      },
      {
        heading: "2. Menyaring Baris dengan WHERE",
        points: [
          "<code>WHERE</code> dipakai untuk memilih baris yang memenuhi syarat tertentu.",
          "Operator yang sering dipakai: <code>=</code> (sama dengan), <code>!=</code> atau <code>&lt;&gt;</code> (tidak sama), <code>&gt;</code>, <code>&gt;=</code>, <code>&lt;</code>, <code>&lt;=</code>.",
          "Gabungan kondisi: <code>AND</code> (keduanya harus benar) dan <code>OR</code> (salah satu benar).",
          "Pencarian teks sebagian: <code>WHERE nama LIKE 'A%'</code> (mencari nama yang diawali huruf A)."
        ]
      },
      {
        heading: "3. Mengurutkan Hasil dengan ORDER BY",
        points: [
          "<code>ORDER BY kolom ASC</code>: mengurutkan dari <strong>kecil ke besar</strong> / A–Z (default jika tidak ditulis).",
          "<code>ORDER BY kolom DESC</code>: mengurutkan dari <strong>besar ke kecil</strong> / Z–A (misal IPK tertinggi ke terendah)."
        ]
      }
    ],
    codeExample: `-- Contoh 1: Ambil semua data mahasiswa
SELECT * FROM mahasiswa;

-- Contoh 2: Ambil nama & IPK mahasiswa yang IPK-nya >= 3.50, urut dari tertinggi
SELECT nama, ipk
FROM mahasiswa
WHERE ipk >= 3.50
ORDER BY ipk DESC;`,
    tip: "Ingat urutan tulisnya: SELECT -> FROM -> WHERE -> ORDER BY. Jangan terbalik menaruh WHERE setelah ORDER BY!"
  },
  {
    id: "modul-sql-join",
    title: "Modul 4: Menggabungkan Tabel dengan JOIN",
    badge: "Langkah 4 • SQL Lanjutan",
    summary: "Cara menggabungkan data dari 2 tabel atau lebih berdasarkan kolom kunci (PK & FK) yang sama.",
    sections: [
      {
        heading: "Kenapa Butuh JOIN?",
        points: [
          "Setelah normalisasi, data dipisah ke beberapa tabel (misal tabel <code>mahasiswa</code> cuma punya <code>kode_prodi</code>, sedangkan <code>nama_prodi</code> ada di tabel <code>prodi</code>). Untuk menampilkannya bersamaan, kita pakai <code>JOIN</code>."
        ]
      },
      {
        heading: "Jenis-Jenis JOIN yang Sering Keluar",
        points: [
          "<strong>INNER JOIN:</strong> Hanya menampilkan baris yang punya pasangan cocok di <strong>kedua tabel</strong>.",
          "<strong>LEFT JOIN:</strong> Menampilkan <strong>semua baris dari tabel kiri</strong> (tabel pertama), ditambah data yang cocok dari tabel kanan. Jika di tabel kanan tidak ada pasangannya, nilainya tampil <code>NULL</code>.",
          "<strong>RIGHT JOIN:</strong> Kebalikan LEFT JOIN — semua baris dari tabel kanan tetap ditampilkan."
        ]
      },
      {
        heading: "Tips Memakai Alias Tabel",
        points: [
          "Agar query tidak panjang, beri nama panggilan (alias) setelah nama tabel, misalnya <code>mahasiswa m</code> dan <code>prodi p</code>, lalu panggil kolomnya dengan <code>m.nama</code> dan <code>p.nama_prodi</code>."
        ]
      }
    ],
    codeExample: `-- Menggabungkan tabel mahasiswa (m) dan prodi (p) berdasarkan kode_prodi
SELECT m.nim, m.nama, p.nama_prodi
FROM mahasiswa m
INNER JOIN prodi p ON m.kode_prodi = p.kode_prodi;`,
    tip: "Bagian ON ... = ... adalah syarat jembatan antara Primary Key dan Foreign Key kedua tabel."
  },
  {
    id: "modul-sql-groupby",
    title: "Modul 5: Fungsi Agregat, GROUP BY & HAVING",
    badge: "Langkah 5 • SQL Agregasi",
    summary: "Cara menghitung jumlah, rata-rata, total, serta mengelompokkan data per kategori dengan GROUP BY dan HAVING.",
    sections: [
      {
        heading: "1. Lima Fungsi Agregat Utama",
        points: [
          "<code>COUNT(*)</code>: Menghitung <strong>jumlah baris</strong> data.",
          "<code>SUM(kolom)</code>: Menjumlahkan seluruh nilai angka.",
          "<code>AVG(kolom)</code>: Menghitung nilai <strong>rata-rata</strong>.",
          "<code>MAX(kolom)</code> & <code>MIN(kolom)</code>: Mencari nilai terbesar & terkecil."
        ]
      },
      {
        heading: "2. Cara Kerja GROUP BY",
        points: [
          "<code>GROUP BY</code> mengelompokkan baris yang nilainya sama ke dalam satu grup agar bisa dihitung per kategori (misal: jumlah mahasiswa <em>per prodi</em>).",
          "Aturan emas: setiap kolom biasa yang ada di <code>SELECT</code> (yang bukan di dalam <code>COUNT/SUM/AVG</code>) <strong>wajib</strong> ikut ditulis di <code>GROUP BY</code>."
        ]
      },
      {
        heading: "3. Perbedaan Penting: WHERE vs HAVING",
        points: [
          "<strong>WHERE:</strong> Menyaring baris data mentah <em>sebelum</em> dikelompokkan (tidak boleh pakai fungsi agregat seperti <code>COUNT</code>).",
          "<strong>HAVING:</strong> Menyaring hasil kelompok <em>setelah</em> <code>GROUP BY</code> dan fungsi agregat dijalankan (misal: tampilkan prodi yang jumlah mahasiswanya lebih dari 10)."
        ]
      }
    ],
    codeExample: `-- Hitung jumlah mahasiswa dan rata-rata IPK per prodi
SELECT prodi, COUNT(*) AS jumlah_mhs, AVG(ipk) AS rata_ipk
FROM mahasiswa
GROUP BY prodi
HAVING COUNT(*) >= 5
ORDER BY jumlah_mhs DESC;

-- Urutan lengkap penulisan SQL:
-- SELECT -> FROM -> JOIN -> WHERE -> GROUP BY -> HAVING -> ORDER BY`,
    tip: "Kalau soal bertanya klausa untuk menyaring hasil SETELAH fungsi agregat (COUNT/SUM/AVG), jawabannya selalu HAVING, bukan WHERE!"
  }
];
