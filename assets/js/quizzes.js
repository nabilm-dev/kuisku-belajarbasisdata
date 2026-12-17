window.KUISKU_QUIZZES = [
  {
    id: "kuis-p5-where-dasar",
    title: "Kuis 1 (Praktikum 5): WHERE, Perbandingan & Logika",
    course: "Basis Data",
    durationMinutes: 20,
    badge: "Praktikum 5 • Full Query",
    description: "Latihan menulis query SQL Praktikum 5 pada tabel mahasiswa(nim, nama, prodi, semester, ipk) menggunakan perbandingan dan AND/OR/NOT.",
    questions: [
      {
        id: 1,
        type: "sql",
        text: "Tuliskan query untuk menampilkan kolom <code>nim</code>, <code>nama</code>, dan <code>ipk</code> dari tabel <code>mahasiswa</code> yang berasal dari prodi <code>'Informatika'</code> dan memiliki <code>ipk > 3.00</code>.",
        placeholder: "SELECT nim, nama, ipk FROM mahasiswa WHERE ...",
        sampleAnswer: "SELECT nim, nama, ipk FROM mahasiswa WHERE prodi = 'Informatika' AND ipk > 3.00;",
        requiredTokens: ["select", "nim", "nama", "ipk", "from", "mahasiswa", "where", "prodi", "'informatika'", "and", "ipk", ">", "3"],
        explanation: "Pilih kolom spesifik: SELECT nim, nama, ipk FROM mahasiswa WHERE prodi = 'Informatika' AND ipk > 3.00;"
      },
      {
        id: 2,
        type: "sql",
        text: "Tuliskan query untuk menampilkan kolom <code>nama</code> dan <code>semester</code> dari tabel <code>mahasiswa</code> yang <strong>tidak</strong> berada pada <code>semester = 2</code> (gunakan <code>NOT</code> atau <code>&lt;&gt;</code>).",
        placeholder: "SELECT nama, semester FROM mahasiswa WHERE ...",
        sampleAnswer: "SELECT nama, semester FROM mahasiswa WHERE NOT semester = 2;",
        requiredTokens: ["select", "nama", "semester", "from", "mahasiswa", "where", "semester", "2"],
        explanation: "Bisa memakai WHERE NOT semester = 2; atau WHERE semester <> 2;"
      },
      {
        id: 3,
        type: "sql",
        text: "Latihan Dosen 5a: Tuliskan query untuk menampilkan <code>nama</code>, <code>prodi</code>, dan <code>ipk</code> dari tabel <code>mahasiswa</code> yang memiliki <code>ipk > 3.20</code>, diurutkan dari IPK tertinggi.",
        placeholder: "SELECT nama, prodi, ipk FROM mahasiswa ...",
        sampleAnswer: "SELECT nama, prodi, ipk FROM mahasiswa WHERE ipk > 3.20 ORDER BY ipk DESC;",
        requiredTokens: ["select", "nama", "prodi", "ipk", "from", "mahasiswa", "where", "ipk", ">", "3.2", "order by", "desc"],
        explanation: "Gabungkan pemilihan kolom, WHERE ipk > 3.20, dan ORDER BY ipk DESC;"
      },
      {
        id: 4,
        type: "sql",
        text: "Latihan Dosen 5b: Tuliskan query untuk menampilkan <code>nim</code> dan <code>nama</code> mahasiswa prodi <code>'Informatika'</code> dengan <code>ipk >= 3.00</code> dan <code>semester = 2</code>.",
        placeholder: "SELECT nim, nama FROM mahasiswa WHERE ...",
        sampleAnswer: "SELECT nim, nama FROM mahasiswa WHERE prodi = 'Informatika' AND ipk >= 3.00 AND semester = 2;",
        requiredTokens: ["select", "nim", "nama", "from", "mahasiswa", "where", "prodi", "'informatika'", "and", "ipk", ">=", "3", "semester", "2"],
        explanation: "Gabungkan seluruh syarat dengan operator AND."
      },
      {
        id: 5,
        type: "sql",
        text: "Latihan Dosen 5d: Tampilkan <code>nama</code>, <code>semester</code>, dan <code>ipk</code> mahasiswa pada <code>semester = 2</code> atau <code>semester = 4</code> yang memiliki <code>ipk > 3.00</code> (gunakan tanda kurung pada OR).",
        placeholder: "SELECT nama, semester, ipk FROM mahasiswa WHERE (...)",
        sampleAnswer: "SELECT nama, semester, ipk FROM mahasiswa WHERE (semester = 2 OR semester = 4) AND ipk > 3.00;",
        requiredTokens: ["select", "nama", "semester", "ipk", "from", "mahasiswa", "where", "(", "semester = 2", "or", "semester = 4", ")", "and", "ipk > 3"],
        explanation: "Karena AND lebih kuat dari OR, kondisi (semester = 2 OR semester = 4) wajib dibungkus tanda kurung."
      },
      {
        id: 6,
        type: "sql",
        text: "Latihan Dosen 5d: Tampilkan <code>nim</code>, <code>nama</code>, dan <code>prodi</code> mahasiswa yang berada di <code>semester = 4</code> atau <code>6</code>, tetapi bukan dari prodi <code>'Manajemen'</code>.",
        placeholder: "SELECT nim, nama, prodi FROM mahasiswa WHERE (...)",
        sampleAnswer: "SELECT nim, nama, prodi FROM mahasiswa WHERE (semester = 4 OR semester = 6) AND prodi <> 'Manajemen';",
        requiredTokens: ["select", "nim", "nama", "prodi", "from", "mahasiswa", "where", "(", "semester = 4", "or", "semester = 6", ")", "and", "prodi", "'manajemen'"],
        explanation: "Gunakan (semester = 4 OR semester = 6) AND prodi <> 'Manajemen'."
      }
    ]
  },
  {
    id: "kuis-p5-like-in-between",
    title: "Kuis 2 (Praktikum 5): LIKE, IN, BETWEEN & IS NULL",
    course: "Basis Data",
    durationMinutes: 20,
    badge: "Praktikum 5 • Full Query",
    description: "Latihan menulis query SQL pencarian pola karakter (% dan _), operator IN, BETWEEN, dan IS NULL.",
    questions: [
      {
        id: 1,
        type: "sql",
        text: "Tuliskan query untuk menampilkan daftar <code>prodi</code> yang unik (tanpa duplikat) dari tabel <code>mahasiswa</code> menggunakan <code>DISTINCT</code>.",
        placeholder: "SELECT DISTINCT ...",
        sampleAnswer: "SELECT DISTINCT prodi FROM mahasiswa;",
        requiredTokens: ["select", "distinct", "prodi", "from", "mahasiswa"],
        explanation: "SELECT DISTINCT prodi FROM mahasiswa; menghilangkan nama prodi yang kembar."
      },
      {
        id: 2,
        type: "sql",
        text: "Tuliskan query untuk menampilkan <code>nim</code> dan <code>nama</code> mahasiswa yang namanya memiliki <strong>tepat 3 karakter</strong> dan diawali huruf <code>E</code> menggunakan <code>LIKE</code>.",
        placeholder: "SELECT nim, nama FROM mahasiswa WHERE ...",
        sampleAnswer: "SELECT nim, nama FROM mahasiswa WHERE nama LIKE 'E__';",
        requiredTokens: ["select", "nim", "nama", "from", "mahasiswa", "where", "nama", "like", "'e__'"],
        explanation: "Wildcard _ mewakili tepat satu karakter, jadi 'E__' cocok dengan 'Eko'."
      },
      {
        id: 3,
        type: "sql",
        text: "Tuliskan query untuk menampilkan <code>nama</code> dan <code>prodi</code> mahasiswa yang namanya mengandung huruf <code>a</code> menggunakan <code>LIKE</code>, urutkan berdasarkan <code>nama</code> secara alfabetis (<code>ASC</code>).",
        placeholder: "SELECT nama, prodi FROM mahasiswa WHERE ...",
        sampleAnswer: "SELECT nama, prodi FROM mahasiswa WHERE nama LIKE '%a%' ORDER BY nama ASC;",
        requiredTokens: ["select", "nama", "prodi", "from", "mahasiswa", "where", "nama", "like", "'%a%'", "order by", "nama"],
        explanation: "Gabungkan WHERE nama LIKE '%a%' dengan ORDER BY nama ASC;"
      },
      {
        id: 4,
        type: "sql",
        text: "Tuliskan query untuk menampilkan <code>nama</code> dan <code>ipk</code> mahasiswa dengan <code>ipk</code> antara <code>3.20</code> sampai <code>3.80</code> menggunakan <code>BETWEEN</code>, lalu batasi hanya <code>3</code> baris teratas (<code>LIMIT 3</code>).",
        placeholder: "SELECT nama, ipk FROM mahasiswa WHERE ...",
        sampleAnswer: "SELECT nama, ipk FROM mahasiswa WHERE ipk BETWEEN 3.20 AND 3.80 LIMIT 3;",
        requiredTokens: ["select", "nama", "ipk", "from", "mahasiswa", "where", "ipk", "between", "3.2", "and", "3.8", "limit", "3"],
        explanation: "Gunakan WHERE ipk BETWEEN 3.20 AND 3.80 LIMIT 3;"
      },
      {
        id: 5,
        type: "sql",
        text: "Latihan Dosen 5c: Tampilkan <code>nim</code> dan <code>nama</code> mahasiswa yang namanya <strong>diakhiri huruf a</strong> menggunakan <code>LIKE</code>.",
        placeholder: "SELECT nim, nama FROM mahasiswa WHERE ...",
        sampleAnswer: "SELECT nim, nama FROM mahasiswa WHERE nama LIKE '%a';",
        requiredTokens: ["select", "nim", "nama", "from", "mahasiswa", "where", "nama", "like", "'%a'"],
        explanation: "Wildcard % di depan ('%a') mencari teks yang diakhiri huruf a."
      },
      {
        id: 6,
        type: "sql",
        text: "Latihan Dosen 5c: Tampilkan <code>nama</code>, <code>prodi</code>, dan <code>ipk</code> mahasiswa dari prodi <code>'Informatika'</code> dan <code>'Manajemen'</code> menggunakan operator <code>IN</code>.",
        placeholder: "SELECT nama, prodi, ipk FROM mahasiswa WHERE ...",
        sampleAnswer: "SELECT nama, prodi, ipk FROM mahasiswa WHERE prodi IN ('Informatika', 'Manajemen');",
        requiredTokens: ["select", "nama", "prodi", "ipk", "from", "mahasiswa", "where", "prodi", "in", "'informatika'", "'manajemen'"],
        explanation: "WHERE prodi IN ('Informatika', 'Manajemen');"
      }
    ]
  },
  {
    id: "kuis-p6-join-orderby",
    title: "Kuis 3 (Praktikum 6): JOIN, ORDER BY & db_banquet_event",
    course: "Basis Data",
    durationMinutes: 25,
    badge: "Praktikum 6 • Full Query",
    description: "Latihan menulis query SQL Praktikum 6: INNER/LEFT/RIGHT JOIN, ORDER BY multi-kolom, serta studi kasus db_banquet_event.",
    questions: [
      {
        id: 1,
        type: "sql",
        text: "Tuliskan query untuk menampilkan semua kolom dari tabel <code>mahasiswa</code>, diurutkan berdasarkan <code>id_prodi</code> menaik (<code>ASC</code>) lalu <code>nama</code> menurun (<code>DESC</code>).",
        placeholder: "SELECT * FROM mahasiswa ORDER BY ...",
        sampleAnswer: "SELECT * FROM mahasiswa ORDER BY id_prodi ASC, nama DESC;",
        requiredTokens: ["select", "*", "from", "mahasiswa", "order by", "id_prodi", "asc", "nama", "desc"],
        explanation: "Contoh 3c Praktikum 6: ORDER BY id_prodi ASC, nama DESC;"
      },
      {
        id: 2,
        type: "sql",
        text: "Tuliskan query untuk menampilkan <code>prodi.nama_prodi</code> dan jumlah mahasiswa (<code>COUNT(mahasiswa.nim) AS jumlah_mahasiswa</code>) menggunakan <code>LEFT JOIN</code> agar prodi yang 0 mahasiswa tetap tampil.",
        placeholder: "SELECT prodi.nama_prodi, COUNT(mahasiswa.nim) ...",
        sampleAnswer: "SELECT prodi.nama_prodi, COUNT(mahasiswa.nim) AS jumlah_mahasiswa FROM prodi LEFT JOIN mahasiswa ON prodi.id_prodi = mahasiswa.id_prodi GROUP BY prodi.id_prodi, prodi.nama_prodi;",
        requiredTokens: ["select", "nama_prodi", "count(", "from", "prodi", "left join", "mahasiswa", "on", "id_prodi", "group by"],
        explanation: "Contoh Praktikum 6: LEFT JOIN dari prodi ke mahasiswa lalu GROUP BY prodi.id_prodi, prodi.nama_prodi."
      },
      {
        id: 3,
        type: "sql",
        text: "Latihan Praktikum 6: Tampilkan <code>Nama_venue</code>, <code>Jenis_venue</code>, dan <code>Harga_sewa</code> dari tabel <code>data_venue</code>, diurutkan dari harga sewa termurah.",
        placeholder: "SELECT Nama_venue, Jenis_venue, Harga_sewa ...",
        sampleAnswer: "SELECT Nama_venue, Jenis_venue, Harga_sewa FROM data_venue ORDER BY Harga_sewa ASC;",
        requiredTokens: ["select", "nama_venue", "jenis_venue", "harga_sewa", "from", "data_venue", "order by", "harga_sewa"],
        explanation: "Percobaan 3 ORDER BY Praktikum 6: ORDER BY Harga_sewa ASC;"
      },
      {
        id: 4,
        type: "sql",
        text: "Latihan Praktikum 6 (<code>db_banquet_event</code>): Tampilkan <code>data_event.Event_id</code>, <code>data_event.Nama_event</code>, dan <code>data_venue.Nama_venue</code> menggunakan <code>INNER JOIN</code>.",
        placeholder: "SELECT data_event.Event_id, ...",
        sampleAnswer: "SELECT data_event.Event_id, data_event.Nama_event, data_venue.Nama_venue FROM data_event INNER JOIN data_venue ON data_event.Venue_id = data_venue.Venue_id;",
        requiredTokens: ["select", "event_id", "nama_event", "nama_venue", "from", "data_event", "inner join", "data_venue", "on", "venue_id"],
        explanation: "Percobaan 1 Praktikum 6: gabungkan data_event dan data_venue lewat Venue_id."
      },
      {
        id: 5,
        type: "sql",
        text: "Latihan Praktikum 6: Hitung total <code>Total_biaya_venue</code> berdasarkan <code>Status_Booking</code> dari tabel <code>booking_order</code>.",
        placeholder: "SELECT Status_Booking, SUM(...) ...",
        sampleAnswer: "SELECT Status_Booking, SUM(Total_biaya_venue) AS Total_Biaya FROM booking_order GROUP BY Status_Booking;",
        requiredTokens: ["select", "status_booking", "sum(", "total_biaya_venue", "from", "booking_order", "group by", "status_booking"],
        explanation: "Percobaan 6 Praktikum 6: GROUP BY Status_Booking."
      },
      {
        id: 6,
        type: "sql",
        text: "Latihan Praktikum 6: Tampilkan <code>Jenis_event</code> dan <code>AVG(Jumlah_peserta) AS Rata_Rata_Peserta</code> dari <code>data_event</code> yang rata-rata pesertanya lebih dari <code>150</code>, urutkan dari rata-rata tertinggi.",
        placeholder: "SELECT Jenis_event, AVG(Jumlah_peserta) ...",
        sampleAnswer: "SELECT Jenis_event, AVG(Jumlah_peserta) AS Rata_Rata_Peserta FROM data_event GROUP BY Jenis_event HAVING AVG(Jumlah_peserta) > 150 ORDER BY Rata_Rata_Peserta DESC;",
        requiredTokens: ["select", "jenis_event", "avg(", "jumlah_peserta", "from", "data_event", "group by", "jenis_event", "having", "150", "order by", "desc"],
        explanation: "Percobaan 6 (HAVING) Praktikum 6: GROUP BY Jenis_event HAVING AVG(Jumlah_peserta) > 150 ORDER BY Rata_Rata_Peserta DESC;"
      }
    ]
  },
  {
    id: "kuis-p7-aggregate",
    title: "Kuis 4 (Praktikum 7): Aggregate Function (SUM, AVG, COUNT)",
    course: "Basis Data",
    durationMinutes: 20,
    badge: "Praktikum 7 • Full Query",
    description: "Latihan menulis query SQL Praktikum 7 pada database db_penjualan (tabel transaksi) menggunakan SUM, AVG, COUNT, dan COUNT(DISTINCT).",
    questions: [
      {
        id: 1,
        type: "sql",
        text: "Tuliskan query untuk menghitung jumlah seluruh baris transaksi di tabel <code>transaksi</code> dengan alias <code>jumlah_transaksi</code>.",
        placeholder: "SELECT COUNT(*) AS ...",
        sampleAnswer: "SELECT COUNT(*) AS jumlah_transaksi FROM transaksi;",
        requiredTokens: ["select", "count(*)", "from", "transaksi"],
        explanation: "Gunakan SELECT COUNT(*) AS jumlah_transaksi FROM transaksi;"
      },
      {
        id: 2,
        type: "sql",
        text: "Tuliskan query untuk menghitung total penjualan (<code>SUM(total_harga)</code>) khusus transaksi dengan <code>total_harga > 1000000</code>.",
        placeholder: "SELECT SUM(total_harga) FROM transaksi ...",
        sampleAnswer: "SELECT SUM(total_harga) AS total_penjualan FROM transaksi WHERE total_harga > 1000000;",
        requiredTokens: ["select", "sum(", "total_harga", "from", "transaksi", "where", "total_harga", ">", "1000000"],
        explanation: "Contoh 2.3 Praktikum 7: SUM() digabungkan dengan WHERE total_harga > 1000000."
      },
      {
        id: 3,
        type: "sql",
        text: "Tuliskan query untuk menghitung total seluruh penjualan pada kolom <code>total_harga</code> dari tabel <code>transaksi</code> dengan nama alias <code>total_pendapatan</code>.",
        placeholder: "SELECT SUM(total_harga) AS ...",
        sampleAnswer: "SELECT SUM(total_harga) AS total_pendapatan FROM transaksi;",
        requiredTokens: ["select", "sum(", "total_harga", "as", "total_pendapatan", "from", "transaksi"],
        explanation: "Latihan Praktikum 7: SELECT SUM(total_harga) AS total_pendapatan FROM transaksi;"
      },
      {
        id: 4,
        type: "sql",
        text: "Tuliskan query untuk menghitung rata-rata <code>total_harga</code> transaksi yang nilainya di atas <code>1000000</code>.",
        placeholder: "SELECT AVG(total_harga) ...",
        sampleAnswer: "SELECT AVG(total_harga) AS rata_rata FROM transaksi WHERE total_harga > 1000000;",
        requiredTokens: ["select", "avg(", "total_harga", "from", "transaksi", "where", "total_harga", ">", "1000000"],
        explanation: "Gunakan AVG(total_harga) dengan WHERE total_harga > 1000000."
      },
      {
        id: 5,
        type: "sql",
        text: "Latihan Dosen 7.1: Hitung <strong>total seluruh barang yang terjual</strong> menggunakan <code>SUM()</code> pada kolom <code>jumlah</code> di tabel <code>transaksi</code>.",
        placeholder: "SELECT SUM(jumlah) ...",
        sampleAnswer: "SELECT SUM(jumlah) AS total_barang FROM transaksi;",
        requiredTokens: ["select", "sum(", "jumlah", "from", "transaksi"],
        explanation: "Gunakan SUM(jumlah) untuk menjumlahkan kolom jumlah barang terjual."
      },
      {
        id: 6,
        type: "sql",
        text: "Latihan Dosen 7.1: Hitung <strong>jumlah produk berbeda</strong> yang pernah ditransaksikan menggunakan <code>COUNT(DISTINCT id_produk)</code>.",
        placeholder: "SELECT COUNT(DISTINCT id_produk) ...",
        sampleAnswer: "SELECT COUNT(DISTINCT id_produk) AS produk_berbeda FROM transaksi;",
        requiredTokens: ["select", "count(", "distinct", "id_produk", "from", "transaksi"],
        explanation: "COUNT(DISTINCT id_produk) menghitung berapa jenis produk berbeda di tabel transaksi."
      }
    ]
  },
  {
    id: "kuis-p7-groupby-having",
    title: "Kuis 5 (Praktikum 7): GROUP BY, HAVING & ORDER BY",
    course: "Basis Data",
    durationMinutes: 25,
    badge: "Praktikum 7 • Full Query",
    description: "Latihan menulis query SQL mengelompokkan data transaksi per produk/tanggal dan menyaring hasil kelompok dengan HAVING.",
    questions: [
      {
        id: 1,
        type: "sql",
        text: "Tuliskan query untuk menampilkan <code>id_produk</code> dan rata-rata penjualan (<code>AVG(total_harga)</code>) per <code>id_produk</code> dari tabel <code>transaksi</code>.",
        placeholder: "SELECT id_produk, AVG(total_harga) ...",
        sampleAnswer: "SELECT id_produk, AVG(total_harga) AS rata_rata FROM transaksi GROUP BY id_produk;",
        requiredTokens: ["select", "id_produk", "avg(", "total_harga", "from", "transaksi", "group by", "id_produk"],
        explanation: "Latihan 2 no. 3 Praktikum 7: AVG(total_harga) + GROUP BY id_produk."
      },
      {
        id: 2,
        type: "sql",
        text: "Tuliskan query untuk menampilkan <code>id_produk</code> yang memiliki jumlah transaksi (<code>COUNT(*)</code>) lebih dari <code>1</code>.",
        placeholder: "SELECT id_produk, COUNT(*) ...",
        sampleAnswer: "SELECT id_produk, COUNT(*) AS jumlah_transaksi FROM transaksi GROUP BY id_produk HAVING COUNT(*) > 1;",
        requiredTokens: ["select", "id_produk", "count(*)", "from", "transaksi", "group by", "id_produk", "having", "count(*)", "1"],
        explanation: "Latihan 3 no. 2 Praktikum 7: GROUP BY id_produk HAVING COUNT(*) > 1;"
      },
      {
        id: 3,
        type: "sql",
        text: "Tuliskan query untuk menampilkan <code>id_produk</code> dan total penjualan (<code>SUM(total_harga)</code>) per <code>id_produk</code> dari tabel <code>transaksi</code>.",
        placeholder: "SELECT id_produk, SUM(total_harga) ...",
        sampleAnswer: "SELECT id_produk, SUM(total_harga) AS total_penjualan FROM transaksi GROUP BY id_produk;",
        requiredTokens: ["select", "id_produk", "sum(", "total_harga", "from", "transaksi", "group by", "id_produk"],
        explanation: "Latihan 2 Praktikum 7: GROUP BY id_produk."
      },
      {
        id: 4,
        type: "sql",
        text: "Tuliskan query untuk menampilkan <code>id_produk</code> dan <code>SUM(total_harga) AS total_penjualan</code> yang total penjualannya lebih dari <code>1000000</code>, urutkan dari terbesar ke terkecil.",
        placeholder: "SELECT id_produk, SUM(total_harga) ...",
        sampleAnswer: "SELECT id_produk, SUM(total_harga) AS total_penjualan FROM transaksi GROUP BY id_produk HAVING SUM(total_harga) > 1000000 ORDER BY total_penjualan DESC;",
        requiredTokens: ["select", "id_produk", "sum(", "total_harga", "from", "transaksi", "group by", "id_produk", "having", "1000000", "order by", "desc"],
        explanation: "Contoh query Praktikum 7: GROUP BY -> HAVING SUM(total_harga) > 1000000 -> ORDER BY total_penjualan DESC;"
      },
      {
        id: 5,
        type: "sql",
        text: "Latihan Dosen 7.2: Tampilkan total penjualan (<code>SUM(total_harga)</code>) berdasarkan <code>tanggal</code> transaksi.",
        placeholder: "SELECT tanggal, SUM(total_harga) ...",
        sampleAnswer: "SELECT tanggal, SUM(total_harga) AS total_penjualan FROM transaksi GROUP BY tanggal;",
        requiredTokens: ["select", "tanggal", "sum(", "total_harga", "from", "transaksi", "group by", "tanggal"],
        explanation: "Gunakan GROUP BY tanggal untuk mengelompokkan penjualan per hari."
      },
      {
        id: 6,
        type: "sql",
        text: "Contoh Dosen 7.6: Tampilkan <code>id_produk</code> yang total penjualannya lebih dari <code>1000000</code> <strong>DAN</strong> jumlah transaksinya lebih dari <code>2</code>.",
        placeholder: "SELECT id_produk ... HAVING ...",
        sampleAnswer: "SELECT id_produk, COUNT(*) AS jumlah_transaksi, SUM(total_harga) AS total_penjualan FROM transaksi GROUP BY id_produk HAVING SUM(total_harga) > 1000000 AND COUNT(*) > 2;",
        requiredTokens: ["select", "id_produk", "from", "transaksi", "group by", "id_produk", "having", "sum(", "1000000", "and", "count(", "2"],
        explanation: "HAVING mendukung operator AND dan OR untuk menggabungkan beberapa syarat agregat."
      }
    ]
  },
  {
    id: "kuis-p7-join-laporan",
    title: "Kuis 6 (Praktikum 7): JOIN, Aggregate & HAVING (db_penjualan)",
    course: "Basis Data",
    durationMinutes: 25,
    badge: "Praktikum 7 • Full Query",
    description: "Latihan 4 Praktikum 7: menulis query JOIN 2–3 tabel transaksi, produk, dan kategori bersama GROUP BY dan HAVING.",
    questions: [
      {
        id: 1,
        type: "sql",
        text: "Tuliskan query untuk menampilkan <code>produk.nama_produk</code> dan <code>SUM(transaksi.jumlah) AS total_barang</code> untuk setiap produk (<code>JOIN</code> + <code>GROUP BY</code>).",
        placeholder: "SELECT produk.nama_produk, SUM(transaksi.jumlah) ...",
        sampleAnswer: "SELECT produk.nama_produk, SUM(transaksi.jumlah) AS total_barang FROM transaksi JOIN produk ON transaksi.id_produk = produk.id_produk GROUP BY produk.id_produk, produk.nama_produk;",
        requiredTokens: ["select", "nama_produk", "sum(", "jumlah", "from", "transaksi", "join", "produk", "on", "id_produk", "group by"],
        explanation: "Gabungkan transaksi JOIN produk lalu GROUP BY produk.id_produk, produk.nama_produk."
      },
      {
        id: 2,
        type: "sql",
        text: "Latihan 3 no. 5 Praktikum 7: Tampilkan <code>id_produk</code> dan <code>SUM(total_harga)</code> dari tabel <code>transaksi</code> yang total penjualannya antara <code>1000000</code> sampai <code>5000000</code> (gunakan <code>HAVING ... BETWEEN</code>).",
        placeholder: "SELECT id_produk, SUM(total_harga) ...",
        sampleAnswer: "SELECT id_produk, SUM(total_harga) AS total_penjualan FROM transaksi GROUP BY id_produk HAVING SUM(total_harga) BETWEEN 1000000 AND 5000000;",
        requiredTokens: ["select", "id_produk", "sum(", "total_harga", "from", "transaksi", "group by", "id_produk", "having", "between", "1000000", "and", "5000000"],
        explanation: "Filter hasil agregat dengan HAVING SUM(total_harga) BETWEEN 1000000 AND 5000000;"
      },
      {
        id: 3,
        type: "sql",
        text: "Tuliskan query untuk menampilkan <code>produk.nama_produk</code> dan <code>SUM(transaksi.total_harga) AS total_penjualan</code> dengan menggabungkan <code>transaksi</code> dan <code>produk</code> (GROUP BY <code>produk.id_produk, produk.nama_produk</code>).",
        placeholder: "SELECT produk.nama_produk, SUM(...) ...",
        sampleAnswer: "SELECT produk.nama_produk, SUM(transaksi.total_harga) AS total_penjualan FROM transaksi JOIN produk ON transaksi.id_produk = produk.id_produk GROUP BY produk.id_produk, produk.nama_produk;",
        requiredTokens: ["select", "nama_produk", "sum(", "total_harga", "from", "transaksi", "join", "produk", "on", "id_produk", "group by"],
        explanation: "Latihan 4 no. 1 Praktikum 7: gabungkan transaksi JOIN produk lalu GROUP BY."
      },
      {
        id: 4,
        type: "sql",
        text: "Tuliskan query untuk menampilkan <code>produk.nama_produk</code> dan <code>SUM(transaksi.total_harga) AS total_penjualan</code> hanya untuk produk dengan total penjualan lebih dari <code>2000000</code>.",
        placeholder: "SELECT produk.nama_produk, SUM(...) ...",
        sampleAnswer: "SELECT produk.nama_produk, SUM(transaksi.total_harga) AS total_penjualan FROM transaksi JOIN produk ON transaksi.id_produk = produk.id_produk GROUP BY produk.id_produk, produk.nama_produk HAVING SUM(transaksi.total_harga) > 2000000;",
        requiredTokens: ["select", "nama_produk", "sum(", "total_harga", "from", "transaksi", "join", "produk", "on", "id_produk", "group by", "having", "2000000"],
        explanation: "Contoh Praktikum 7 bagian 8: tambahkan HAVING SUM(transaksi.total_harga) > 2000000;"
      },
      {
        id: 5,
        type: "sql",
        text: "Latihan Dosen 7.4: Tampilkan <code>kategori.nama_kategori</code> dan total penjualan (<code>SUM(transaksi.total_harga)</code>) untuk setiap kategori (JOIN 3 tabel: <code>transaksi</code> -> <code>produk</code> -> <code>kategori</code>).",
        placeholder: "SELECT kategori.nama_kategori, SUM(...) ...",
        sampleAnswer: "SELECT kategori.nama_kategori, SUM(transaksi.total_harga) AS total_penjualan FROM transaksi JOIN produk ON transaksi.id_produk = produk.id_produk JOIN kategori ON produk.id_kategori = kategori.id_kategori GROUP BY kategori.id_kategori, kategori.nama_kategori;",
        requiredTokens: ["select", "nama_kategori", "sum(", "total_harga", "from", "transaksi", "join", "produk", "join", "kategori", "group by"],
        explanation: "Hubungkan transaksi -> produk (via id_produk) lalu produk -> kategori (via id_kategori), lalu GROUP BY kategori."
      }
    ]
  }
];
