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
        text: "Dari tabel <code>produk</code> (<code>id_produk, nama_produk, id_kategori, harga</code>), tampilkan <code>nama_produk</code> dan <code>harga</code> untuk produk yang harganya di atas <code>1000000</code>.",
        placeholder: "SELECT nama_produk, harga FROM produk WHERE ...",
        sampleAnswer: "SELECT nama_produk, harga FROM produk WHERE harga > 1000000;",
        requiredTokens: ["select", "nama_produk", "harga", "from", "produk", "where", "harga", ">", "1000000"],
        explanation: "Gunakan WHERE harga > 1000000 pada tabel produk."
      },
      {
        id: 3,
        type: "sql",
        text: "Dari tabel <code>data_venue</code> (<code>Venue_id, Nama_venue, Jenis_venue, Kapasitas_max, Harga_sewa, Lokasi</code>), tampilkan <code>Nama_venue</code> dan <code>Kapasitas_max</code> yang kapasitasnya <code>>= 200</code>, urutkan dari kapasitas terbesar.",
        placeholder: "SELECT Nama_venue, Kapasitas_max FROM data_venue ...",
        sampleAnswer: "SELECT Nama_venue, Kapasitas_max FROM data_venue WHERE Kapasitas_max >= 200 ORDER BY Kapasitas_max DESC;",
        requiredTokens: ["select", "nama_venue", "kapasitas_max", "from", "data_venue", "where", "kapasitas_max", ">=", "200", "order by", "desc"],
        explanation: "Gunakan WHERE Kapasitas_max >= 200 ORDER BY Kapasitas_max DESC;"
      },
      {
        id: 4,
        type: "sql",
        text: "Dari tabel <code>booking_order</code> (<code>Booking_id, Event_id, Status_Booking, Total_biaya_venue, Sisa_pembayaran</code>), tampilkan <code>Booking_id</code> dan <code>Status_Booking</code> yang statusnya <strong>bukan</strong> <code>'Confirmed'</code> (pakai <code>&lt;&gt;</code> atau <code>NOT</code>).",
        placeholder: "SELECT Booking_id, Status_Booking FROM booking_order WHERE ...",
        sampleAnswer: "SELECT Booking_id, Status_Booking FROM booking_order WHERE Status_Booking <> 'Confirmed';",
        requiredTokens: ["select", "booking_id", "status_booking", "from", "booking_order", "where", "status_booking", "'confirmed'"],
        explanation: "Gunakan WHERE Status_Booking <> 'Confirmed'; (atau != 'Confirmed' atau NOT Status_Booking = 'Confirmed')."
      },
      {
        id: 5,
        type: "sql",
        text: "Latihan Dosen 5d: Dari tabel <code>mahasiswa</code>, tampilkan <code>nama</code>, <code>semester</code>, dan <code>ipk</code> untuk <code>semester = 2</code> atau <code>semester = 4</code> yang memiliki <code>ipk > 3.00</code> (pakai tanda kurung pada OR).",
        placeholder: "SELECT nama, semester, ipk FROM mahasiswa WHERE (...)",
        sampleAnswer: "SELECT nama, semester, ipk FROM mahasiswa WHERE (semester = 2 OR semester = 4) AND ipk > 3.00;",
        requiredTokens: ["select", "nama", "semester", "ipk", "from", "mahasiswa", "where", "(", "semester = 2", "or", "semester = 4", ")", "and", "ipk > 3"],
        explanation: "Karena AND lebih kuat dari OR, kondisi (semester = 2 OR semester = 4) wajib dibungkus tanda kurung."
      },
      {
        id: 6,
        type: "sql",
        text: "Dari tabel <code>data_event</code> (<code>Event_id, Nama_event, Jenis_event, Jumlah_peserta</code>), tampilkan <code>Nama_event</code> dan <code>Jenis_event</code> untuk jenis <code>'Seminar'</code> atau <code>'Wedding'</code> yang pesertanya <code>>= 100</code>.",
        placeholder: "SELECT Nama_event, Jenis_event FROM data_event WHERE (...)",
        sampleAnswer: "SELECT Nama_event, Jenis_event FROM data_event WHERE (Jenis_event = 'Seminar' OR Jenis_event = 'Wedding') AND Jumlah_peserta >= 100;",
        requiredTokens: ["select", "nama_event", "jenis_event", "from", "data_event", "where", "jenis_event", "'seminar'", "'wedding'", "jumlah_peserta", ">=", "100"],
        explanation: "Gabungkan (Jenis_event = 'Seminar' OR Jenis_event = 'Wedding') AND Jumlah_peserta >= 100;"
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
        text: "Dari tabel <code>data_klien</code> (<code>Klien_id, Nama_organisasi_klien, Kategori_klien, Kota</code>), tampilkan daftar <code>Kota</code> yang unik (tanpa duplikat) menggunakan <code>DISTINCT</code>.",
        placeholder: "SELECT DISTINCT Kota FROM data_klien;",
        sampleAnswer: "SELECT DISTINCT Kota FROM data_klien;",
        requiredTokens: ["select", "distinct", "kota", "from", "data_klien"],
        explanation: "SELECT DISTINCT Kota FROM data_klien; menghilangkan nama kota yang kembar."
      },
      {
        id: 2,
        type: "sql",
        text: "Dari tabel <code>mahasiswa</code>, tampilkan <code>nim</code> dan <code>nama</code> mahasiswa yang namanya memiliki <strong>tepat 3 karakter</strong> dan diawali huruf <code>E</code> menggunakan <code>LIKE</code>.",
        placeholder: "SELECT nim, nama FROM mahasiswa WHERE ...",
        sampleAnswer: "SELECT nim, nama FROM mahasiswa WHERE nama LIKE 'E__';",
        requiredTokens: ["select", "nim", "nama", "from", "mahasiswa", "where", "nama", "like", "'e__'"],
        explanation: "Wildcard _ mewakili tepat satu karakter, jadi 'E__' cocok dengan 'Eko'."
      },
      {
        id: 3,
        type: "sql",
        text: "Dari tabel <code>data_venue</code>, tampilkan <code>Nama_venue</code> dan <code>Jenis_venue</code> yang namanya mengandung kata <code>'Ballroom'</code> menggunakan <code>LIKE</code>.",
        placeholder: "SELECT Nama_venue, Jenis_venue FROM data_venue WHERE ...",
        sampleAnswer: "SELECT Nama_venue, Jenis_venue FROM data_venue WHERE Nama_venue LIKE '%Ballroom%';",
        requiredTokens: ["select", "nama_venue", "jenis_venue", "from", "data_venue", "where", "nama_venue", "like", "'%ballroom%'"],
        explanation: "Wildcard % di depan dan belakang ('%Ballroom%') mencari kata Ballroom di posisi mana saja."
      },
      {
        id: 4,
        type: "sql",
        text: "Dari tabel <code>produk</code>, tampilkan <code>nama_produk</code> dan <code>harga</code> yang harganya antara <code>150000</code> sampai <code>1500000</code> menggunakan <code>BETWEEN</code>, urutkan dari termurah.",
        placeholder: "SELECT nama_produk, harga FROM produk WHERE ...",
        sampleAnswer: "SELECT nama_produk, harga FROM produk WHERE harga BETWEEN 150000 AND 1500000 ORDER BY harga ASC;",
        requiredTokens: ["select", "nama_produk", "harga", "from", "produk", "where", "harga", "between", "150000", "and", "1500000", "order by", "harga"],
        explanation: "Gunakan WHERE harga BETWEEN 150000 AND 1500000 ORDER BY harga ASC;"
      },
      {
        id: 5,
        type: "sql",
        text: "Dari tabel <code>transaksi</code> (<code>id_transaksi, tanggal, id_produk, jumlah, total_harga</code>), tampilkan <code>id_transaksi</code> dan <code>total_harga</code> yang jumlah barangnya (<code>jumlah</code>) antara <code>2</code> sampai <code>5</code>, batasi <code>3</code> baris (<code>LIMIT 3</code>).",
        placeholder: "SELECT id_transaksi, total_harga FROM transaksi WHERE ...",
        sampleAnswer: "SELECT id_transaksi, total_harga FROM transaksi WHERE jumlah BETWEEN 2 AND 5 LIMIT 3;",
        requiredTokens: ["select", "id_transaksi", "total_harga", "from", "transaksi", "where", "jumlah", "between", "2", "and", "5", "limit", "3"],
        explanation: "Gunakan WHERE jumlah BETWEEN 2 AND 5 LIMIT 3;"
      },
      {
        id: 6,
        type: "sql",
        text: "Dari tabel <code>data_klien</code>, tampilkan <code>Nama_organisasi_klien</code>, <code>Nama_pic</code>, dan <code>Kota</code> untuk klien yang berasal dari kota <code>'Jakarta'</code> atau <code>'Bandung'</code> menggunakan operator <code>IN</code>.",
        placeholder: "SELECT Nama_organisasi_klien, Nama_pic, Kota FROM data_klien WHERE ...",
        sampleAnswer: "SELECT Nama_organisasi_klien, Nama_pic, Kota FROM data_klien WHERE Kota IN ('Jakarta', 'Bandung');",
        requiredTokens: ["select", "nama_organisasi_klien", "nama_pic", "kota", "from", "data_klien", "where", "kota", "in", "'jakarta'", "'bandung'"],
        explanation: "WHERE Kota IN ('Jakarta', 'Bandung');"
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
