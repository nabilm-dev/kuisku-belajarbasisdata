window.KUISKU_DUOLINGO_UNITS = [
  {
    id: "unit-1",
    level: 1,
    title: "Query SQL Pertama: SELECT & FROM",
    subtitle: "Ambil semua kolom, kolom tertentu, DISTINCT & LIMIT",
    icon: "bi-table",
    color: "#16a34a",
    steps: [
      {
        type: "info",
        badge: "SQL Dasar",
        title: "Mengambil Data dengan SELECT",
        body: "Untuk membaca data dari tabel, tulis <code>SELECT</code> (kolom apa) lalu <code>FROM</code> (dari tabel mana). Pakai <code>*</code> jika ingin semua kolom, atau sebutkan nama kolomnya dipisah koma.",
        example: "SELECT * FROM mahasiswa;\nSELECT nama, ipk FROM mahasiswa;"
      },
      {
        type: "builder",
        prompt: "Susun query untuk menampilkan <strong>semua kolom</strong> dari tabel <code>mahasiswa</code>:",
        tokens: ["FROM", "SELECT", "mahasiswa;", "*"],
        correctOrder: ["SELECT", "*", "FROM", "mahasiswa;"],
        explanation: "SELECT * FROM mahasiswa; mengambil seluruh kolom dan baris."
      },
      {
        type: "mcq",
        prompt: "Perintah untuk menampilkan daftar <code>prodi</code> tanpa duplikat adalah...",
        options: ["SELECT UNIQUE prodi FROM mahasiswa;", "SELECT DISTINCT prodi FROM mahasiswa;", "SELECT ONLY prodi FROM mahasiswa;", "SELECT GROUP prodi FROM mahasiswa;"],
        answer: 1,
        explanation: "DISTINCT menghilangkan baris yang nilainya kembar pada hasil query."
      },
      {
        type: "builder",
        prompt: "Susun query untuk menampilkan 5 baris pertama dari tabel <code>produk</code>:",
        tokens: ["LIMIT 5;", "FROM produk", "SELECT *"],
        correctOrder: ["SELECT *", "FROM produk", "LIMIT 5;"],
        explanation: "LIMIT 5 membatasi jumlah baris yang ditampilkan maksimal 5 baris."
      }
    ]
  },
  {
    id: "unit-2",
    level: 2,
    title: "Praktikum 5: WHERE, AND/OR/NOT & LIKE",
    subtitle: "Perbandingan, logika, wildcard % dan _, IN, BETWEEN, IS NULL",
    icon: "bi-funnel",
    color: "#2563eb",
    steps: [
      {
        type: "info",
        badge: "Praktikum 5",
        title: "WHERE, Prioritas AND/OR & Wildcard _",
        body: "Di modul Praktikum 5:<br>• <code>AND</code> punya prioritas lebih tinggi dari <code>OR</code>, jadi pakai tanda kurung: <code>WHERE prodi = 'Informatika' AND (semester = 2 OR semester = 4)</code>.<br>• Pada <code>LIKE</code>, <code>%</code> = banyak karakter, sedangkan <code>_</code> = tepat 1 karakter (misal <code>'A__'</code>).",
        example: "SELECT * FROM mahasiswa\nWHERE prodi IN ('Informatika', 'Sistem Informasi')\nAND ipk >= 3.20;"
      },
      {
        type: "builder",
        prompt: "Susun query untuk menampilkan mahasiswa dari prodi <code>'Informatika'</code> dengan <code>ipk > 3.00</code>:",
        tokens: ["AND ipk > 3.00;", "WHERE prodi = 'Informatika'", "FROM mahasiswa", "SELECT *"],
        correctOrder: ["SELECT *", "FROM mahasiswa", "WHERE prodi = 'Informatika'", "AND ipk > 3.00;"],
        explanation: "AND mewajibkan kedua kondisi bernilai benar."
      },
      {
        type: "mcq",
        prompt: "Pada operator <code>LIKE</code>, pola mana yang mencari nama dengan <strong>tepat 3 karakter</strong> dan diawali huruf A?",
        options: ["LIKE 'A%'", "LIKE 'A__'", "LIKE '%A%'", "LIKE 'A*'"],
        answer: 1,
        explanation: "Dua tanda garis bawah (__) mewakili tepat dua karakter setelah huruf A."
      },
      {
        type: "mcq",
        prompt: "Untuk mengecek mahasiswa yang belum memiliki nilai IPK (bernilai NULL), kondisi yang benar adalah...",
        options: ["WHERE ipk = NULL", "WHERE ipk IS NULL", "WHERE ipk == 0", "WHERE NOT ipk"],
        answer: 1,
        explanation: "Gunakan IS NULL atau IS NOT NULL untuk memeriksa nilai NULL."
      }
    ]
  },
  {
    id: "unit-3",
    level: 3,
    title: "Query SQL Pertama Kamu",
    subtitle: "SELECT, FROM, WHERE & ORDER BY",
    icon: "bi-terminal",
    color: "#7c3aed",
    steps: [
      {
        type: "info",
        badge: "Pola SELECT",
        title: "Cara Membaca Data dengan SQL",
        body: "Untuk mengambil data dari tabel, ingat urutan ajaib ini:<br><code>SELECT</code> (kolom apa) → <code>FROM</code> (dari tabel mana) → <code>WHERE</code> (syaratnya apa) → <code>ORDER BY</code> (urutkan bagaimana).",
        example: "SELECT nama, ipk\nFROM mahasiswa\nWHERE ipk >= 3.50\nORDER BY ipk DESC;"
      },
      {
        type: "builder",
        prompt: "Susun potongan query untuk menampilkan <strong>semua kolom</strong> dari tabel <code>mahasiswa</code>:",
        tokens: ["FROM", "SELECT", "mahasiswa;", "*"],
        correctOrder: ["SELECT", "*", "FROM", "mahasiswa;"],
        explanation: "Tanda * artinya semua kolom. Jadi: SELECT * FROM mahasiswa;"
      },
      {
        type: "builder",
        prompt: "Susun query untuk menampilkan <code>nama</code> dari <code>mahasiswa</code> yang <code>ipk >= 3.50</code>:",
        tokens: ["WHERE", "mahasiswa", "SELECT", "ipk >= 3.50;", "nama", "FROM"],
        correctOrder: ["SELECT", "nama", "FROM", "mahasiswa", "WHERE", "ipk >= 3.50;"],
        explanation: "Urutan yang benar: SELECT nama FROM mahasiswa WHERE ipk >= 3.50;"
      },
      {
        type: "mcq",
        prompt: "Kata kunci untuk mengurutkan data dari nilai terbesar ke terkecil (Z–A) adalah...",
        options: ["ORDER BY ... ASC", "ORDER BY ... DESC", "GROUP BY ... MAX", "WHERE ... TOP"],
        answer: 1,
        explanation: "DESC (Descending) mengurutkan dari terbesar ke terkecil, sedangkan ASC dari terkecil ke terbesar."
      }
    ]
  },
  {
    id: "unit-4",
    level: 4,
    title: "Menggabungkan Tabel (JOIN)",
    subtitle: "INNER JOIN, LEFT JOIN & Alias",
    icon: "bi-diagram-2",
    color: "#ea580c",
    steps: [
      {
        type: "info",
        badge: "JOIN",
        title: "Kenapa Pakai JOIN?",
        body: "Karena tabel <code>mahasiswa</code> hanya menyimpan <code>kode_prodi</code>, kita pakai <code>JOIN</code> untuk mengambil <code>nama_prodi</code> dari tabel <code>prodi</code> berdasarkan kolom yang sama.",
        example: "FROM mahasiswa m\nINNER JOIN prodi p ON m.kode_prodi = p.kode_prodi"
      },
      {
        type: "mcq",
        prompt: "JOIN yang menampilkan SEMUA baris dari tabel kiri, dan bernilai NULL jika tidak ada pasangan di tabel kanan adalah...",
        options: ["INNER JOIN", "LEFT JOIN", "CROSS JOIN", "SELF JOIN"],
        answer: 1,
        explanation: "LEFT JOIN mempertahankan seluruh baris tabel kiri meskipun tidak cocok di tabel kanan."
      },
      {
        type: "builder",
        prompt: "Susun bagian JOIN untuk menghubungkan <code>mahasiswa m</code> dan <code>prodi p</code>:",
        tokens: ["ON m.kode_prodi = p.kode_prodi", "INNER JOIN", "FROM mahasiswa m", "prodi p"],
        correctOrder: ["FROM mahasiswa m", "INNER JOIN", "prodi p", "ON m.kode_prodi = p.kode_prodi"],
        explanation: "Setelah FROM tabel_kiri, tulis INNER JOIN tabel_kanan ON kondisi_kunci."
      }
    ]
  },
  {
    id: "unit-5",
    level: 5,
    title: "Praktikum 6: db_banquet_event",
    subtitle: "10 soal JOIN 4 tabel, GROUP BY & ORDER BY (Hotel/Event)",
    icon: "bi-building",
    color: "#4338ca",
    steps: [
      {
        type: "info",
        badge: "Praktikum 6 • Studi Kasus",
        title: "Database db_banquet_event",
        body: "Di Praktikum 6 ada 4 tabel utama:<br>• <code>data_venue(Venue_id, Nama_venue, Harga_sewa)</code><br>• <code>data_klien(Klien_id, Nama_organisasi_klien, Kategori_klien)</code><br>• <code>data_event(Event_id, Nama_event, Jenis_event, Jumlah_peserta, Venue_id, Klien_id)</code><br>• <code>booking_order(Booking_id, Event_id, Status_Booking, Total_biaya_venue, Sisa_pembayaran)</code>",
        example: "SELECT Jenis_event, COUNT(*) AS Jumlah_Event\nFROM data_event\nGROUP BY Jenis_event\nORDER BY Jumlah_Event DESC;"
      },
      {
        type: "mcq",
        prompt: "Menurut modul Praktikum 6, urutan konseptual pemrosesan query SQL yang benar adalah...",
        options: [
          "SELECT -> FROM & JOIN -> ON -> GROUP BY -> ORDER BY",
          "FROM & JOIN -> ON -> GROUP BY -> ORDER BY -> SELECT",
          "ON -> GROUP BY -> FROM & JOIN -> ORDER BY -> SELECT",
          "SELECT -> ORDER BY -> GROUP BY -> FROM & JOIN"
        ],
        answer: 1,
        explanation: "Secara konseptual SQL memproses FROM & JOIN -> ON -> GROUP BY -> ORDER BY -> SELECT."
      },
      {
        type: "builder",
        prompt: "Tampilkan <code>Nama_venue, Harga_sewa</code> dari <code>data_venue</code> urut dari harga sewa termurah:",
        tokens: ["ORDER BY Harga_sewa ASC;", "FROM data_venue", "SELECT Nama_venue, Harga_sewa"],
        correctOrder: ["SELECT Nama_venue, Harga_sewa", "FROM data_venue", "ORDER BY Harga_sewa ASC;"],
        explanation: "Percobaan 3 ORDER BY Praktikum 6: gunakan ORDER BY Harga_sewa ASC."
      },
      {
        type: "builder",
        prompt: "Gabungkan <code>data_event</code> dengan <code>data_venue</code> lewat <code>Venue_id</code>:",
        tokens: ["ON data_event.Venue_id = data_venue.Venue_id;", "INNER JOIN data_venue", "FROM data_event"],
        correctOrder: ["FROM data_event", "INNER JOIN data_venue", "ON data_event.Venue_id = data_venue.Venue_id;"],
        explanation: "INNER JOIN mencocokkan Venue_id di kedua tabel."
      },
      {
        type: "mcq",
        prompt: "Agar semua klien tetap muncul di hasil query meskipun belum pernah menyelenggarakan event, gunakan...",
        options: ["INNER JOIN", "LEFT JOIN dari data_klien ke data_event", "RIGHT JOIN dari data_klien ke data_event", "WHERE Klien_id IS NULL"],
        answer: 1,
        explanation: "LEFT JOIN dari tabel data_klien mempertahankan seluruh data klien."
      },
      {
        type: "builder",
        prompt: "Hitung total <code>Jumlah_peserta</code> berdasarkan <code>Jenis_event</code>:",
        tokens: ["GROUP BY Jenis_event;", "FROM data_event", "SELECT Jenis_event, SUM(Jumlah_peserta)"],
        correctOrder: ["SELECT Jenis_event, SUM(Jumlah_peserta)", "FROM data_event", "GROUP BY Jenis_event;"],
        explanation: "SUM(Jumlah_peserta) dijumlahkan per Jenis_event."
      },
      {
        type: "builder",
        prompt: "Tampilkan <code>Status_Booking</code> dan total biaya venue dari <code>booking_order</code>:",
        tokens: ["GROUP BY Status_Booking;", "FROM booking_order", "SELECT Status_Booking, SUM(Total_biaya_venue)"],
        correctOrder: ["SELECT Status_Booking, SUM(Total_biaya_venue)", "FROM booking_order", "GROUP BY Status_Booking;"],
        explanation: "Percobaan 6 Praktikum 6: GROUP BY Status_Booking."
      },
      {
        type: "mcq",
        prompt: "Pada <code>ORDER BY id_prodi ASC, nama DESC;</code> yang terjadi adalah...",
        options: [
          "Diurutkan berdasarkan id_prodi naik dulu, lalu nama turun di tiap id_prodi",
          "Diurutkan berdasarkan nama dulu, baru id_prodi",
          "Hanya kolom terakhir yang dipakai",
          "Query error"
        ],
        answer: 0,
        explanation: "ORDER BY multi-kolom mengurutkan dari kolom pertama ke kolom kedua."
      },
      {
        type: "builder",
        prompt: "Tampilkan event yang pesertanya minimal <code>100</code>, hitung per <code>Jenis_event</code>:",
        tokens: ["GROUP BY Jenis_event;", "WHERE Jumlah_peserta >= 100", "FROM data_event", "SELECT Jenis_event, COUNT(*)"],
        correctOrder: ["SELECT Jenis_event, COUNT(*)", "FROM data_event", "WHERE Jumlah_peserta >= 100", "GROUP BY Jenis_event;"],
        explanation: "WHERE menyaring baris peserta >= 100 sebelum dikelompokkan GROUP BY."
      },
      {
        type: "builder",
        prompt: "Tampilkan <code>Jenis_event</code> yang rata-rata pesertanya lebih dari <code>150</code>:",
        tokens: ["HAVING AVG(Jumlah_peserta) > 150;", "GROUP BY Jenis_event", "FROM data_event", "SELECT Jenis_event, AVG(Jumlah_peserta)"],
        correctOrder: ["SELECT Jenis_event, AVG(Jumlah_peserta)", "FROM data_event", "GROUP BY Jenis_event", "HAVING AVG(Jumlah_peserta) > 150;"],
        explanation: "Syarat rata-rata peserta > 150 memakai HAVING setelah GROUP BY."
      },
      {
        type: "mcq",
        prompt: "Untuk mencari total sisa pembayaran dari seluruh booking yang masih memiliki tagihan, kondisi WHERE yang tepat adalah...",
        options: ["WHERE Sisa_pembayaran > 0", "WHERE Sisa_pembayaran = 0", "HAVING Sisa_pembayaran IS NULL", "ORDER BY Sisa_pembayaran"],
        answer: 0,
        explanation: "Booking yang masih memiliki tagihan memiliki Sisa_pembayaran > 0."
      }
    ]
  }
,
  {
    id: "unit-6",
    level: 6,
    title: "Praktikum 7: Agregat, GROUP BY & HAVING",
    subtitle: "SUM, AVG, COUNT(DISTINCT), GROUP BY & HAVING",
    icon: "bi-bar-chart-line",
    color: "#0f766e",
    steps: [
      {
        type: "info",
        badge: "Praktikum 7",
        title: "Aggregate, GROUP BY & WHERE vs HAVING",
        body: "Di modul Praktikum 7 (<code>db_penjualan</code>):<br>• <code>COUNT(*)</code> hitung semua baris, <code>COUNT(DISTINCT kolom)</code> hitung nilai unik.<br>• <code>WHERE</code> menyaring baris <em>sebelum</em> <code>GROUP BY</code>, sedangkan <code>HAVING</code> menyaring hasil kelompok <em>setelah</em> <code>GROUP BY</code>.",
        example: "SELECT id_produk, SUM(total_harga) AS total_penjualan\nFROM transaksi\nGROUP BY id_produk\nHAVING SUM(total_harga) > 1000000\nORDER BY total_penjualan DESC;"
      },
      {
        type: "mcq",
        prompt: "Klausa SQL yang digunakan untuk menyaring hasil pengelompokan setelah fungsi agregat (SUM, AVG, COUNT) dijalankan adalah...",
        options: ["WHERE", "ORDER BY", "HAVING", "DISTINCT"],
        answer: 2,
        explanation: "WHERE menyaring sebelum GROUP BY, sedangkan HAVING menyaring setelah GROUP BY dan agregasi."
      },
      {
        type: "mcq",
        prompt: "Fungsi untuk menghitung <strong>jumlah produk berbeda</strong> (nilai unik) pada tabel <code>transaksi</code> adalah...",
        options: ["COUNT(*)", "COUNT(id_produk)", "COUNT(DISTINCT id_produk)", "SUM(id_produk)"],
        answer: 2,
        explanation: "COUNT(DISTINCT kolom) menghitung jumlah nilai unik yang tidak NULL."
      },
      {
        type: "builder",
        prompt: "Susun query untuk menghitung total penjualan per <code>id_produk</code> pada tabel <code>transaksi</code>:",
        tokens: ["GROUP BY id_produk;", "FROM transaksi", "SELECT id_produk, SUM(total_harga)"],
        correctOrder: ["SELECT id_produk, SUM(total_harga)", "FROM transaksi", "GROUP BY id_produk;"],
        explanation: "Kolom non-agregat (id_produk) di SELECT wajib ditulis ulang di GROUP BY."
      }
    ]
  },
  {
    id: "unit-7",
    level: 7,
    title: "Studi Kasus: Toko Online",
    subtitle: "10 soal praktik tabel produk, pelanggan & pesanan",
    icon: "bi-cart3",
    color: "#db2777",
    steps: [
      {
        type: "info",
        badge: "Use Case Toko Online",
        title: "Mengenal Tabel Toko Online",
        body: "Di level ini kita latihan pakai 3 tabel sederhana:<br>• <code>produk(id_produk, nama_produk, kategori, harga, stok)</code><br>• <code>pelanggan(id_pelanggan, nama, kota)</code><br>• <code>pesanan(id_pesanan, id_pelanggan, total)</code>",
        example: "SELECT nama_produk, harga FROM produk WHERE harga < 100000;"
      },
      {
        type: "mcq",
        prompt: "Untuk mencari produk yang harganya antara <code>50000</code> sampai <code>150000</code>, operator WHERE yang tepat adalah...",
        options: ["WHERE harga IN (50000, 150000)", "WHERE harga BETWEEN 50000 AND 150000", "WHERE harga LIKE 50000-150000", "HAVING harga = 50000"],
        answer: 1,
        explanation: "BETWEEN 50000 AND 150000 menyaring rentang angka dari 50000 sampai 150000."
      },
      {
        type: "builder",
        prompt: "Tampilkan semua kolom dari tabel <code>produk</code>:",
        tokens: ["produk;", "FROM", "*", "SELECT"],
        correctOrder: ["SELECT", "*", "FROM", "produk;"],
        explanation: "SELECT * FROM produk; mengambil seluruh kolom dan baris dari tabel produk."
      },
      {
        type: "builder",
        prompt: "Tampilkan <code>nama_produk</code> dan <code>harga</code> untuk produk yang kategorinya <code>'Elektronik'</code>:",
        tokens: ["WHERE kategori = 'Elektronik';", "SELECT nama_produk, harga", "FROM produk"],
        correctOrder: ["SELECT nama_produk, harga", "FROM produk", "WHERE kategori = 'Elektronik';"],
        explanation: "Nilai teks di dalam WHERE diapit tanda kutip tunggal ('Elektronik')."
      },
      {
        type: "mcq",
        prompt: "Untuk mencari produk yang stoknya habis (<code>stok</code> sama dengan 0), klausa WHERE yang benar adalah...",
        options: ["WHERE stok = 0", "WHERE stok IS NULL", "HAVING stok = 0", "ORDER BY stok 0"],
        answer: 0,
        explanation: "Angka 0 dicek dengan operator = 0, bukan IS NULL."
      },
      {
        type: "builder",
        prompt: "Urutkan produk dari harga termurah ke termahal:",
        tokens: ["ORDER BY harga ASC;", "FROM produk", "SELECT *"],
        correctOrder: ["SELECT *", "FROM produk", "ORDER BY harga ASC;"],
        explanation: "ASC mengurutkan dari nilai terkecil (termurah) ke terbesar."
      },
      {
        type: "mcq",
        prompt: "Operator SQL untuk mencari pelanggan yang berasal dari <code>'Jakarta'</code> atau <code>'Bandung'</code> adalah...",
        options: ["WHERE kota = 'Jakarta' AND 'Bandung'", "WHERE kota IN ('Jakarta', 'Bandung')", "WHERE kota BETWEEN 'Jakarta' AND 'Bandung'", "GROUP BY kota"],
        answer: 1,
        explanation: "IN ('Jakarta', 'Bandung') mengecek apakah nilai cocok dengan salah satu isi daftar."
      },
      {
        type: "builder",
        prompt: "Hitung jumlah total seluruh produk di tabel <code>produk</code>:",
        tokens: ["FROM produk;", "SELECT COUNT(*)"],
        correctOrder: ["SELECT COUNT(*)", "FROM produk;"],
        explanation: "COUNT(*) menghitung total baris dalam tabel."
      },
      {
        type: "builder",
        prompt: "Hitung rata-rata harga produk per <code>kategori</code>:",
        tokens: ["GROUP BY kategori;", "SELECT kategori, AVG(harga)", "FROM produk"],
        correctOrder: ["SELECT kategori, AVG(harga)", "FROM produk", "GROUP BY kategori;"],
        explanation: "AVG(harga) menghitung rata-rata dan GROUP BY kategori mengelompokkannya per kategori."
      },
      {
        type: "mcq",
        prompt: "Fungsi agregat untuk menghitung total omzet seluruh pesanan dari kolom <code>total</code> adalah...",
        options: ["COUNT(total)", "MAX(total)", "SUM(total)", "AVG(total)"],
        answer: 2,
        explanation: "SUM(kolom) menjumlahkan seluruh nilai angka pada kolom tersebut."
      },
      {
        type: "builder",
        prompt: "Gabungkan tabel <code>pesanan ps</code> dengan <code>pelanggan pl</code> berdasarkan <code>id_pelanggan</code>:",
        tokens: ["ON ps.id_pelanggan = pl.id_pelanggan;", "FROM pesanan ps", "INNER JOIN pelanggan pl"],
        correctOrder: ["FROM pesanan ps", "INNER JOIN pelanggan pl", "ON ps.id_pelanggan = pl.id_pelanggan;"],
        explanation: "INNER JOIN menghubungkan dua tabel melalui PK dan FK yang cocok."
      }
    ]
  },
  {
    id: "unit-8",
    level: 8,
    title: "Studi Kasus: Perpustakaan",
    subtitle: "10 soal tabel anggota, buku & peminjaman",
    icon: "bi-book-half",
    color: "#0284c7",
    steps: [
      {
        type: "info",
        badge: "Use Case Perpustakaan",
        title: "Tabel Perpustakaan Kampus",
        body: "Gunakan 3 tabel berikut:<br>• <code>buku(id_buku, judul, penulis, tahun, kategori)</code><br>• <code>anggota(id_anggota, nama, fakultas)</code><br>• <code>peminjaman(id_pinjam, id_anggota, id_buku, status)</code>",
        example: "SELECT judul FROM buku WHERE tahun >= 2020;"
      },
      {
        type: "mcq",
        prompt: "Untuk menampilkan daftar <code>kategori</code> buku tanpa duplikat dari tabel <code>buku</code>, perintahnya adalah...",
        options: ["SELECT UNIQUE kategori FROM buku;", "SELECT DISTINCT kategori FROM buku;", "SELECT ONLY kategori FROM buku;", "SELECT GROUP kategori FROM buku;"],
        answer: 1,
        explanation: "SELECT DISTINCT menghilangkan nilai kategori yang kembar."
      },
      {
        type: "builder",
        prompt: "Tampilkan <code>judul</code> dan <code>penulis</code> dari tabel <code>buku</code>:",
        tokens: ["FROM buku;", "SELECT judul, penulis"],
        correctOrder: ["SELECT judul, penulis", "FROM buku;"],
        explanation: "Pilih kolom judul dan penulis dipisah koma."
      },
      {
        type: "builder",
        prompt: "Cari buku yang terbit dari tahun <code>2020</code> ke atas:",
        tokens: ["WHERE tahun >= 2020;", "SELECT *", "FROM buku"],
        correctOrder: ["SELECT *", "FROM buku", "WHERE tahun >= 2020;"],
        explanation: "Operator >= berarti lebih besar atau sama dengan."
      },
      {
        type: "mcq",
        prompt: "Untuk mencari buku yang judulnya mengandung kata <code>'Basis Data'</code>, kondisi WHERE yang tepat adalah...",
        options: ["WHERE judul = 'Basis Data'", "WHERE judul LIKE '%Basis Data%'", "WHERE judul IN 'Basis Data'", "WHERE judul > 'Basis Data'"],
        answer: 1,
        explanation: "Tanda % pada LIKE mencocokkan karakter apa saja sebelum dan sesudah kata."
      },
      {
        type: "builder",
        prompt: "Hitung jumlah buku untuk setiap <code>kategori</code>:",
        tokens: ["GROUP BY kategori;", "FROM buku", "SELECT kategori, COUNT(*)"],
        correctOrder: ["SELECT kategori, COUNT(*)", "FROM buku", "GROUP BY kategori;"],
        explanation: "COUNT(*) + GROUP BY kategori menghitung banyak buku per kategori."
      },
      {
        type: "mcq",
        prompt: "Ingin menampilkan SEMUA anggota perpustakaan beserta buku yang dipinjam (anggota yang belum pernah pinjam tetap muncul dengan nilai NULL). Gunakan...",
        options: ["INNER JOIN", "LEFT JOIN", "CROSS JOIN", "WHERE"],
        answer: 1,
        explanation: "LEFT JOIN mempertahankan seluruh baris tabel kiri (anggota) meski belum punya pasangan di peminjaman."
      },
      {
        type: "builder",
        prompt: "Tampilkan peminjaman yang statusnya masih <code>'Dipinjam'</code>:",
        tokens: ["WHERE status = 'Dipinjam';", "FROM peminjaman", "SELECT *"],
        correctOrder: ["SELECT *", "FROM peminjaman", "WHERE status = 'Dipinjam';"],
        explanation: "Filter baris dengan WHERE status = 'Dipinjam'."
      },
      {
        type: "builder",
        prompt: "Tampilkan kategori buku yang punya lebih dari <code>10</code> judul buku:",
        tokens: ["HAVING COUNT(*) > 10;", "GROUP BY kategori", "SELECT kategori, COUNT(*)", "FROM buku"],
        correctOrder: ["SELECT kategori, COUNT(*)", "FROM buku", "GROUP BY kategori", "HAVING COUNT(*) > 10;"],
        explanation: "HAVING menyaring kelompok setelah GROUP BY dan COUNT(*)."
      },
      {
        type: "mcq",
        prompt: "Untuk mencari anggota yang bukan berasal dari fakultas <code>'Teknik'</code>, kondisi WHERE yang tepat adalah...",
        options: ["WHERE fakultas != 'Teknik'", "WHERE fakultas NOT 'Teknik'", "WHERE fakultas == 'Teknik'", "HAVING fakultas != 'Teknik'"],
        answer: 0,
        explanation: "Operator != (atau <>) berarti tidak sama dengan."
      },
      {
        type: "builder",
        prompt: "Urutkan buku dari tahun terbit paling baru ke paling lama:",
        tokens: ["ORDER BY tahun DESC;", "SELECT judul, tahun", "FROM buku"],
        correctOrder: ["SELECT judul, tahun", "FROM buku", "ORDER BY tahun DESC;"],
        explanation: "DESC mengurutkan dari angka tahun terbesar (terbaru) ke terkecil."
      }
    ]
  },
  {
    id: "unit-9",
    level: 9,
    title: "Studi Kasus: Klinik Kesehatan",
    subtitle: "10 soal tabel pasien, dokter & kunjungan",
    icon: "bi-heart-pulse",
    color: "#dc2626",
    steps: [
      {
        type: "info",
        badge: "Use Case Klinik",
        title: "Mengolah Data Pasien & Dokter",
        body: "Tabel yang dipakai:<br>• <code>pasien(id_pasien, nama, umur, kota)</code><br>• <code>dokter(id_dokter, nama_dokter, spesialis)</code><br>• <code>kunjungan(id_kunjungan, id_pasien, id_dokter, biaya)</code>",
        example: "SELECT COUNT(*) FROM kunjungan WHERE biaya > 100000;"
      },
      {
        type: "builder",
        prompt: "Tampilkan <code>nama</code> dan <code>umur</code> semua pasien:",
        tokens: ["FROM pasien;", "SELECT nama, umur"],
        correctOrder: ["SELECT nama, umur", "FROM pasien;"],
        explanation: "Ambil kolom nama dan umur dari tabel pasien."
      },
      {
        type: "builder",
        prompt: "Cari pasien yang berumur antara <code>20</code> sampai <code>40</code> tahun:",
        tokens: ["WHERE umur BETWEEN 20 AND 40;", "SELECT *", "FROM pasien"],
        correctOrder: ["SELECT *", "FROM pasien", "WHERE umur BETWEEN 20 AND 40;"],
        explanation: "BETWEEN 20 AND 40 menyaring rentang nilai secara inklusif."
      },
      {
        type: "mcq",
        prompt: "Untuk mengecek pasien yang nomor teleponnya kosong (<code>NULL</code>), kondisi WHERE yang benar adalah...",
        options: ["WHERE no_hp = NULL", "WHERE no_hp IS NULL", "WHERE no_hp == NULL", "WHERE no_hp = ''"],
        answer: 1,
        explanation: "Nilai NULL di SQL dicek dengan IS NULL atau IS NOT NULL."
      },
      {
        type: "builder",
        prompt: "Hitung rata-rata biaya kunjungan di klinik:",
        tokens: ["FROM kunjungan;", "SELECT AVG(biaya)"],
        correctOrder: ["SELECT AVG(biaya)", "FROM kunjungan;"],
        explanation: "AVG(biaya) menghitung nilai rata-rata dari kolom biaya."
      },
      {
        type: "mcq",
        prompt: "Untuk mencari biaya kunjungan paling mahal, fungsi agregat yang dipakai adalah...",
        options: ["MIN(biaya)", "MAX(biaya)", "COUNT(biaya)", "SUM(biaya)"],
        answer: 1,
        explanation: "MAX() mencari nilai terbesar, sedangkan MIN() mencari nilai terkecil."
      },
      {
        type: "builder",
        prompt: "Hitung jumlah dokter pada setiap <code>spesialis</code>:",
        tokens: ["GROUP BY spesialis;", "FROM dokter", "SELECT spesialis, COUNT(*)"],
        correctOrder: ["SELECT spesialis, COUNT(*)", "FROM dokter", "GROUP BY spesialis;"],
        explanation: "Kelompokkan berdasarkan spesialis lalu hitung dengan COUNT(*)."
      },
      {
        type: "builder",
        prompt: "Gabungkan <code>kunjungan k</code> dengan <code>pasien p</code> berdasarkan <code>id_pasien</code>:",
        tokens: ["ON k.id_pasien = p.id_pasien;", "INNER JOIN pasien p", "FROM kunjungan k"],
        correctOrder: ["FROM kunjungan k", "INNER JOIN pasien p", "ON k.id_pasien = p.id_pasien;"],
        explanation: "Alias k dan p membuat penulisan kondisi ON lebih ringkas."
      },
      {
        type: "mcq",
        prompt: "Klausa untuk menampilkan daftar <code>kota</code> pasien secara unik (tanpa duplikat) adalah...",
        options: ["SELECT UNIQUE kota", "SELECT DISTINCT kota", "SELECT GROUP kota", "SELECT ONLY kota"],
        answer: 1,
        explanation: "SELECT DISTINCT menghilangkan baris duplikat pada hasil query."
      },
      {
        type: "builder",
        prompt: "Hitung total biaya kunjungan per <code>id_pasien</code>:",
        tokens: ["GROUP BY id_pasien;", "SELECT id_pasien, SUM(biaya)", "FROM kunjungan"],
        correctOrder: ["SELECT id_pasien, SUM(biaya)", "FROM kunjungan", "GROUP BY id_pasien;"],
        explanation: "SUM(biaya) dihitung untuk masing-masing id_pasien."
      },
      {
        type: "mcq",
        prompt: "Untuk menampilkan dokter dengan spesialis <code>'Anak'</code> atau <code>'Gigi'</code>, operator WHERE yang paling ringkas adalah...",
        options: ["WHERE spesialis IN ('Anak', 'Gigi')", "WHERE spesialis BETWEEN 'Anak' AND 'Gigi'", "WHERE spesialis LIKE 'Anak,Gigi'", "HAVING spesialis IN ('Anak', 'Gigi')"],
        answer: 0,
        explanation: "IN ('Anak', 'Gigi') mencocokkan nilai dengan salah satu isi daftar."
      }
    ]
  },
  {
    id: "unit-10",
    level: 10,
    title: "Studi Kasus: Nilai & KRS",
    subtitle: "10 soal tabel mahasiswa, matakuliah & nilai",
    icon: "bi-mortarboard",
    color: "#059669",
    steps: [
      {
        type: "info",
        badge: "Use Case Akademik",
        title: "Data KRS & Nilai Kampus",
        body: "Tabel yang dipakai:<br>• <code>mahasiswa(nim, nama, prodi, ipk)</code><br>• <code>matakuliah(kode_mk, nama_mk, sks)</code><br>• <code>krs(id_krs, nim, kode_mk, nilai_angka)</code>",
        example: "SELECT prodi, AVG(ipk) FROM mahasiswa GROUP BY prodi;"
      },
      {
        type: "mcq",
        prompt: "Untuk menampilkan 3 mahasiswa dengan nilai tertinggi setelah <code>ORDER BY nilai DESC</code>, tambahkan klausa...",
        options: ["TOP 3", "LIMIT 3", "COUNT 3", "HAVING 3"],
        answer: 1,
        explanation: "LIMIT 3 membatasi hasil query menjadi 3 baris teratas."
      },
      {
        type: "builder",
        prompt: "Tampilkan <code>nama</code> dan <code>ipk</code> mahasiswa yang <code>ipk >= 3.50</code>:",
        tokens: ["WHERE ipk >= 3.50;", "FROM mahasiswa", "SELECT nama, ipk"],
        correctOrder: ["SELECT nama, ipk", "FROM mahasiswa", "WHERE ipk >= 3.50;"],
        explanation: "Gunakan WHERE ipk >= 3.50 untuk menyaring mahasiswa berprestasi."
      },
      {
        type: "builder",
        prompt: "Hitung rata-rata IPK per <code>prodi</code>:",
        tokens: ["GROUP BY prodi;", "FROM mahasiswa", "SELECT prodi, AVG(ipk)"],
        correctOrder: ["SELECT prodi, AVG(ipk)", "FROM mahasiswa", "GROUP BY prodi;"],
        explanation: "AVG(ipk) dikelompokkan berdasarkan prodi."
      },
      {
        type: "builder",
        prompt: "Tampilkan prodi yang rata-rata IPK-nya di atas <code>3.20</code>:",
        tokens: ["HAVING AVG(ipk) > 3.20;", "GROUP BY prodi", "FROM mahasiswa", "SELECT prodi, AVG(ipk)"],
        correctOrder: ["SELECT prodi, AVG(ipk)", "FROM mahasiswa", "GROUP BY prodi", "HAVING AVG(ipk) > 3.20;"],
        explanation: "Syarat yang memakai AVG(ipk) harus ditaruh di HAVING, bukan WHERE."
      },
      {
        type: "mcq",
        prompt: "Pada query <code>SELECT prodi, nama, COUNT(*) FROM mahasiswa GROUP BY prodi;</code> kenapa terjadi error?",
        options: [
          "COUNT(*) tidak boleh di SELECT",
          "Kolom nama ada di SELECT tapi tidak ada di GROUP BY",
          "FROM harus di akhir",
          "prodi tidak boleh di GROUP BY"
        ],
        answer: 1,
        explanation: "Setiap kolom non-agregat di SELECT wajib ikut masuk ke GROUP BY."
      },
      {
        type: "builder",
        prompt: "Hitung total SKS dari seluruh mata kuliah:",
        tokens: ["FROM matakuliah;", "SELECT SUM(sks)"],
        correctOrder: ["SELECT SUM(sks)", "FROM matakuliah;"],
        explanation: "SUM(sks) menjumlahkan seluruh kolom sks."
      },
      {
        type: "builder",
        prompt: "Gabungkan <code>krs k</code> dengan <code>matakuliah mk</code> menggunakan <code>kode_mk</code>:",
        tokens: ["ON k.kode_mk = mk.kode_mk;", "INNER JOIN matakuliah mk", "FROM krs k"],
        correctOrder: ["FROM krs k", "INNER JOIN matakuliah mk", "ON k.kode_mk = mk.kode_mk;"],
        explanation: "Sambungkan FK k.kode_mk dengan PK mk.kode_mk."
      },
      {
        type: "mcq",
        prompt: "Jika ingin menampilkan 5 mahasiswa dengan IPK tertinggi, selain <code>ORDER BY ipk DESC</code> kita bisa tambahkan...",
        options: ["LIMIT 5", "GROUP BY 5", "HAVING 5", "COUNT 5"],
        answer: 0,
        explanation: "LIMIT 5 membatasi hasil query hanya 5 baris teratas."
      },
      {
        type: "builder",
        prompt: "Cari mata kuliah dengan <code>sks = 3</code> dan urutkan berdasarkan <code>nama_mk</code>:",
        tokens: ["ORDER BY nama_mk ASC;", "WHERE sks = 3", "FROM matakuliah", "SELECT nama_mk"],
        correctOrder: ["SELECT nama_mk", "FROM matakuliah", "WHERE sks = 3", "ORDER BY nama_mk ASC;"],
        explanation: "Urutan klausa: SELECT -> FROM -> WHERE -> ORDER BY."
      },
      {
        type: "mcq",
        prompt: "Nilai yang menandakan data kosong/belum diisi pada suatu kolom (bukan 0 dan bukan spasi) adalah...",
        options: ["EMPTY", "VOID", "NULL", "NONE"],
        answer: 2,
        explanation: "NULL merepresentasikan nilai yang tidak ada / belum diketahui."
      }
    ]
  },
  {
    id: "unit-11",
    level: 11,
    title: "Boss Level: Tantangan SQL",
    subtitle: "10 soal campuran semua materi (ERD s.d GROUP BY)",
    icon: "bi-award",
    color: "#b45309",
    steps: [
      {
        type: "info",
        badge: "Final Challenge",
        title: "Siap Hadapi Kuis Asli!",
        body: "Di Boss Level ini ada 10 soal campuran dari semua studi kasus (ERD, Normalisasi, SELECT, JOIN, GROUP BY, dan HAVING). Selesaikan untuk menamatkan seluruh peta belajar!",
        example: "SELECT ... FROM ... JOIN ... WHERE ... GROUP BY ... HAVING ... ORDER BY ...;"
      },
      {
        type: "mcq",
        prompt: "Urutan penulisan klausa SQL yang BENAR dari awal sampai akhir adalah...",
        options: [
          "SELECT -> WHERE -> FROM -> GROUP BY -> ORDER BY",
          "SELECT -> FROM -> WHERE -> GROUP BY -> HAVING -> ORDER BY",
          "FROM -> SELECT -> WHERE -> HAVING -> GROUP BY",
          "SELECT -> FROM -> HAVING -> WHERE -> GROUP BY"
        ],
        answer: 1,
        explanation: "Urutan standar penulisan SQL: SELECT -> FROM -> WHERE -> GROUP BY -> HAVING -> ORDER BY."
      },
      {
        type: "builder",
        prompt: "Hitung jumlah pesanan per <code>id_pelanggan</code> yang total pesanannya lebih dari <code>3</code>:",
        tokens: ["HAVING COUNT(*) > 3;", "GROUP BY id_pelanggan", "FROM pesanan", "SELECT id_pelanggan, COUNT(*)"],
        correctOrder: ["SELECT id_pelanggan, COUNT(*)", "FROM pesanan", "GROUP BY id_pelanggan", "HAVING COUNT(*) > 3;"],
        explanation: "COUNT(*) per pelanggan disaring setelah GROUP BY memakai HAVING."
      },
      {
        type: "mcq",
        prompt: "Untuk mengganti nama tampilan kolom <code>COUNT(*)</code> menjadi <code>jumlah</code> di hasil SELECT, kata kunci yang dipakai adalah...",
        options: ["AS jumlah", "NAME jumlah", "ALIAS jumlah", "TO jumlah"],
        answer: 0,
        explanation: "Kata kunci AS digunakan untuk memberi nama alias pada kolom atau tabel."
      },
      {
        type: "builder",
        prompt: "Tampilkan <code>nama</code> mahasiswa dan <code>nama_prodi</code> dengan INNER JOIN:",
        tokens: ["ON m.kode_prodi = p.kode_prodi;", "INNER JOIN prodi p", "FROM mahasiswa m", "SELECT m.nama, p.nama_prodi"],
        correctOrder: ["SELECT m.nama, p.nama_prodi", "FROM mahasiswa m", "INNER JOIN prodi p", "ON m.kode_prodi = p.kode_prodi;"],
        explanation: "Menggabungkan mahasiswa dan prodi lewat kode_prodi."
      },
      {
        type: "mcq",
        prompt: "Klausa mana yang dijalankan lebih dulu untuk menyaring baris sebelum proses pengelompokan?",
        options: ["HAVING", "ORDER BY", "WHERE", "LIMIT"],
        answer: 2,
        explanation: "WHERE menyaring baris mentah sebelum GROUP BY."
      },
      {
        type: "builder",
        prompt: "Cari produk dengan harga di atas <code>50000</code> dan urutkan dari yang termahal:",
        tokens: ["ORDER BY harga DESC;", "WHERE harga > 50000", "FROM produk", "SELECT nama_produk, harga"],
        correctOrder: ["SELECT nama_produk, harga", "FROM produk", "WHERE harga > 50000", "ORDER BY harga DESC;"],
        explanation: "WHERE menyaring harga > 50000, lalu ORDER BY harga DESC mengurutkan dari tertinggi."
      },
      {
        type: "mcq",
        prompt: "Manakah yang termasuk fungsi agregat dalam SQL?",
        options: ["WHERE, LIKE, IN", "COUNT, SUM, AVG, MIN, MAX", "ASC, DESC, LIMIT", "INNER, LEFT, RIGHT"],
        answer: 1,
        explanation: "COUNT, SUM, AVG, MIN, dan MAX adalah fungsi agregat untuk meringkas banyak baris."
      },
      {
        type: "builder",
        prompt: "Tampilkan kota dan jumlah pelanggan di tiap kota (urutkan dari terbanyak):",
        tokens: ["ORDER BY jumlah DESC;", "GROUP BY kota", "FROM pelanggan", "SELECT kota, COUNT(*) AS jumlah"],
        correctOrder: ["SELECT kota, COUNT(*) AS jumlah", "FROM pelanggan", "GROUP BY kota", "ORDER BY jumlah DESC;"],
        explanation: "Alias 'jumlah' dari COUNT(*) bisa langsung dipakai di ORDER BY jumlah DESC."
      },
      {
        type: "mcq",
        prompt: "Jika dua tabel digabung dengan <code>LEFT JOIN</code> dan baris di tabel kanan tidak ada yang cocok, maka kolom dari tabel kanan akan bernilai...",
        options: ["0", "String kosong", "NULL", "Error"],
        answer: 2,
        explanation: "LEFT JOIN mengisi kolom tabel kanan yang tidak memiliki pasangan dengan NULL."
      },
      {
        type: "builder",
        prompt: "Tampilkan <code>nama</code> mahasiswa yang bukan berasal dari prodi <code>'TI'</code>:",
        tokens: ["WHERE prodi != 'TI';", "FROM mahasiswa", "SELECT nama"],
        correctOrder: ["SELECT nama", "FROM mahasiswa", "WHERE prodi != 'TI';"],
        explanation: "Operator != (atau <>) berarti tidak sama dengan."
      }
    ]
  }
];
