window.KUISKU_QUIZZES = [
  {
    id: "kuis-p5-where-dasar",
    title: "Kuis 1 (Praktikum 5): WHERE, Perbandingan & Logika",
    course: "Basis Data",
    durationMinutes: 25,
    badge: "Praktikum 5 • 10 Soal",
    description: "10 soal full query SQL Praktikum 5 pada berbagai tabel (mahasiswa, produk, data_venue, booking_order, data_event) dengan perbandingan dan AND/OR/NOT.",
    questions: [
      {
        id: 1,
        type: "sql",
        text: "Dari tabel <code>mahasiswa</code>, tampilkan <code>nim</code>, <code>nama</code>, dan <code>ipk</code> untuk mahasiswa prodi <code>'Informatika'</code> dengan <code>ipk > 3.00</code>. <br><small class='text-muted'>Tabel: <code>mahasiswa(nim, nama, prodi, id_prodi, semester, ipk)</code> | <code>prodi(id_prodi, nama_prodi)</code></small>",
        placeholder: "SELECT nim, nama, ipk FROM mahasiswa WHERE ...",
        sampleAnswer: "SELECT nim, nama, ipk FROM mahasiswa WHERE prodi = 'Informatika' AND ipk > 3.00;",
        requiredTokens: ["select", "nim", "nama", "ipk", "from", "mahasiswa", "where", "prodi", "'informatika'", "and", "ipk", ">", "3"],
        explanation: "Gunakan WHERE prodi = 'Informatika' AND ipk > 3.00;"
      },
      {
        id: 2,
        type: "sql",
        text: "Dari tabel <code>produk</code>, tampilkan <code>nama_produk</code> dan <code>harga</code> untuk produk yang harganya di atas <code>1000000</code>. <br><small class='text-muted'>Tabel: <code>produk(id_produk, nama_produk, id_kategori, harga)</code></small>",
        placeholder: "SELECT nama_produk, harga FROM produk WHERE ...",
        sampleAnswer: "SELECT nama_produk, harga FROM produk WHERE harga > 1000000;",
        requiredTokens: ["select", "nama_produk", "harga", "from", "produk", "where", "harga", ">", "1000000"],
        explanation: "Gunakan WHERE harga > 1000000 pada tabel produk."
      },
      {
        id: 3,
        type: "sql",
        text: "Dari tabel <code>data_venue</code>, tampilkan <code>Nama_venue</code> dan <code>Kapasitas_max</code> yang kapasitasnya <code>>= 200</code>, urutkan dari kapasitas terbesar. <br><small class='text-muted'>Tabel: <code>data_venue(Venue_id, Nama_venue, Jenis_venue, Kapasitas_max, Harga_sewa, Lokasi)</code></small>",
        placeholder: "SELECT Nama_venue, Kapasitas_max FROM data_venue ...",
        sampleAnswer: "SELECT Nama_venue, Kapasitas_max FROM data_venue WHERE Kapasitas_max >= 200 ORDER BY Kapasitas_max DESC;",
        requiredTokens: ["select", "nama_venue", "kapasitas_max", "from", "data_venue", "where", "kapasitas_max", ">=", "200", "order by", "desc"],
        explanation: "Gunakan WHERE Kapasitas_max >= 200 ORDER BY Kapasitas_max DESC;"
      },
      {
        id: 4,
        type: "sql",
        text: "Dari tabel <code>booking_order</code>, tampilkan <code>Booking_id</code> dan <code>Status_Booking</code> yang statusnya <strong>bukan</strong> <code>'Confirmed'</code> (pakai <code>&lt;&gt;</code> atau <code>NOT</code>). <br><small class='text-muted'>Tabel: <code>booking_order(Booking_id, Event_id, Status_Booking, Total_biaya_venue, Sisa_pembayaran)</code></small>",
        placeholder: "SELECT Booking_id, Status_Booking FROM booking_order WHERE ...",
        sampleAnswer: "SELECT Booking_id, Status_Booking FROM booking_order WHERE Status_Booking <> 'Confirmed';",
        requiredTokens: ["select", "booking_id", "status_booking", "from", "booking_order", "where", "status_booking", "'confirmed'"],
        explanation: "Gunakan WHERE Status_Booking <> 'Confirmed'; (atau != 'Confirmed' atau NOT Status_Booking = 'Confirmed')."
      },
      {
        id: 5,
        type: "sql",
        text: "Dari tabel <code>mahasiswa</code>, tampilkan <code>nama</code>, <code>semester</code>, dan <code>ipk</code> untuk <code>semester = 2</code> atau <code>semester = 4</code> yang memiliki <code>ipk > 3.00</code> (pakai tanda kurung pada OR). <br><small class='text-muted'>Tabel: <code>mahasiswa(nim, nama, prodi, id_prodi, semester, ipk)</code></small>",
        placeholder: "SELECT nama, semester, ipk FROM mahasiswa WHERE (...)",
        sampleAnswer: "SELECT nama, semester, ipk FROM mahasiswa WHERE (semester = 2 OR semester = 4) AND ipk > 3.00;",
        requiredTokens: ["select", "nama", "semester", "ipk", "from", "mahasiswa", "where", "(", "semester = 2", "or", "semester = 4", ")", "and", "ipk > 3"],
        explanation: "Karena AND lebih kuat dari OR, kondisi (semester = 2 OR semester = 4) wajib dibungkus tanda kurung."
      },
      {
        id: 6,
        type: "sql",
        text: "Dari tabel <code>data_event</code>, tampilkan <code>Nama_event</code> dan <code>Jenis_event</code> untuk jenis <code>'Seminar'</code> atau <code>'Wedding'</code> yang pesertanya <code>>= 100</code>. <br><small class='text-muted'>Tabel: <code>data_event(Event_id, Nama_event, Jenis_event, Tanggal_event, Jumlah_peserta, Venue_id, Klien_id)</code></small>",
        placeholder: "SELECT Nama_event, Jenis_event FROM data_event WHERE (...)",
        sampleAnswer: "SELECT Nama_event, Jenis_event FROM data_event WHERE (Jenis_event = 'Seminar' OR Jenis_event = 'Wedding') AND Jumlah_peserta >= 100;",
        requiredTokens: ["select", "nama_event", "jenis_event", "from", "data_event", "where", "jenis_event", "'seminar'", "'wedding'", "jumlah_peserta", ">=", "100"],
        explanation: "Gabungkan (Jenis_event = 'Seminar' OR Jenis_event = 'Wedding') AND Jumlah_peserta >= 100;"
      },
      {
        id: 7,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, tampilkan <code>id_transaksi</code>, <code>tanggal</code>, dan <code>total_harga</code> yang memiliki <code>jumlah >= 5</code> dan <code>total_harga <= 2000000</code>. <br><small class='text-muted'>Tabel: <code>transaksi(id_transaksi, tanggal, id_produk, jumlah, total_harga)</code></small>",
        placeholder: "SELECT id_transaksi, tanggal, total_harga FROM transaksi WHERE ...",
        sampleAnswer: "SELECT id_transaksi, tanggal, total_harga FROM transaksi WHERE jumlah >= 5 AND total_harga <= 2000000;",
        requiredTokens: ["select", "id_transaksi", "tanggal", "total_harga", "from", "transaksi", "where", "jumlah", ">=", "5", "and", "total_harga", "<=", "2000000"],
        explanation: "Gunakan WHERE jumlah >= 5 AND total_harga <= 2000000;"
      },
      {
        id: 8,
        type: "sql",
        text: "Dari tabel <code>data_klien</code>, tampilkan <code>Nama_organisasi_klien</code> dan <code>Kota</code> untuk klien dengan <code>Kategori_klien = 'Corporate'</code> atau <code>Kategori_klien = 'Education'</code>. <br><small class='text-muted'>Tabel: <code>data_klien(Klien_id, Nama_organisasi_klien, Kategori_klien, Nama_pic, Kota)</code></small>",
        placeholder: "SELECT Nama_organisasi_klien, Kota FROM data_klien WHERE ...",
        sampleAnswer: "SELECT Nama_organisasi_klien, Kota FROM data_klien WHERE Kategori_klien = 'Corporate' OR Kategori_klien = 'Education';",
        requiredTokens: ["select", "nama_organisasi_klien", "kota", "from", "data_klien", "where", "kategori_klien", "'corporate'", "or", "'education'"],
        explanation: "Gunakan OR untuk mencocokkan salah satu kategori klien."
      },
      {
        id: 9,
        type: "sql",
        text: "Dari tabel <code>mahasiswa</code>, tampilkan <code>nim</code>, <code>nama</code>, dan <code>prodi</code> yang berada di <code>semester = 4</code> atau <code>6</code>, tetapi bukan dari prodi <code>'Manajemen'</code>. <br><small class='text-muted'>Tabel: <code>mahasiswa(nim, nama, prodi, id_prodi, semester, ipk)</code> | <code>prodi(id_prodi, nama_prodi)</code></small>",
        placeholder: "SELECT nim, nama, prodi FROM mahasiswa WHERE (...)",
        sampleAnswer: "SELECT nim, nama, prodi FROM mahasiswa WHERE (semester = 4 OR semester = 6) AND prodi <> 'Manajemen';",
        requiredTokens: ["select", "nim", "nama", "prodi", "from", "mahasiswa", "where", "(", "semester = 4", "or", "semester = 6", ")", "and", "prodi", "'manajemen'"],
        explanation: "Gunakan (semester = 4 OR semester = 6) AND prodi <> 'Manajemen'."
      },
      {
        id: 10,
        type: "sql",
        text: "Dari tabel <code>produk</code>, tampilkan <code>nama_produk</code> dan <code>harga</code> untuk produk dengan <code>id_kategori = 1</code> atau <code>id_kategori = 4</code> yang harganya <code>< 3000000</code>. <br><small class='text-muted'>Tabel: <code>produk(id_produk, nama_produk, id_kategori, harga)</code></small>",
        placeholder: "SELECT nama_produk, harga FROM produk WHERE (...)",
        sampleAnswer: "SELECT nama_produk, harga FROM produk WHERE (id_kategori = 1 OR id_kategori = 4) AND harga < 3000000;",
        requiredTokens: ["select", "nama_produk", "harga", "from", "produk", "where", "(", "id_kategori = 1", "or", "id_kategori = 4", ")", "and", "harga", "<", "3000000"],
        explanation: "Bungkus (id_kategori = 1 OR id_kategori = 4) dengan kurung lalu AND harga < 3000000;"
      }
    ]
  },
  {
    id: "kuis-p5-like-in-between",
    title: "Kuis 2 (Praktikum 5): LIKE, IN, BETWEEN & IS NULL",
    course: "Basis Data",
    durationMinutes: 25,
    badge: "Praktikum 5 • 10 Soal",
    description: "10 soal full query SQL pencarian pola karakter (% dan _), DISTINCT, IN, BETWEEN, dan LIMIT pada berbagai tabel.",
    questions: [
      {
        id: 1,
        type: "sql",
        text: "Dari tabel <code>data_klien</code>, tampilkan daftar <code>Kota</code> yang unik (tanpa duplikat) menggunakan <code>DISTINCT</code>. <br><small class='text-muted'>Tabel: <code>data_klien(Klien_id, Nama_organisasi_klien, Kategori_klien, Nama_pic, Kota)</code></small>",
        placeholder: "SELECT DISTINCT Kota FROM data_klien;",
        sampleAnswer: "SELECT DISTINCT Kota FROM data_klien;",
        requiredTokens: ["select", "distinct", "kota", "from", "data_klien"],
        explanation: "SELECT DISTINCT Kota FROM data_klien; menghilangkan nama kota yang kembar."
      },
      {
        id: 2,
        type: "sql",
        text: "Dari tabel <code>mahasiswa</code>, tampilkan <code>nim</code> dan <code>nama</code> mahasiswa yang namanya memiliki <strong>tepat 3 karakter</strong> dan diawali huruf <code>E</code> menggunakan <code>LIKE</code>. <br><small class='text-muted'>Tabel: <code>mahasiswa(nim, nama, prodi, id_prodi, semester, ipk)</code></small>",
        placeholder: "SELECT nim, nama FROM mahasiswa WHERE ...",
        sampleAnswer: "SELECT nim, nama FROM mahasiswa WHERE nama LIKE 'E__';",
        requiredTokens: ["select", "nim", "nama", "from", "mahasiswa", "where", "nama", "like", "'e__'"],
        explanation: "Wildcard _ mewakili tepat satu karakter, jadi 'E__' cocok dengan 'Eko'."
      },
      {
        id: 3,
        type: "sql",
        text: "Dari tabel <code>data_venue</code>, tampilkan <code>Nama_venue</code> dan <code>Jenis_venue</code> yang namanya mengandung kata <code>'Ballroom'</code> menggunakan <code>LIKE</code>. <br><small class='text-muted'>Tabel: <code>data_venue(Venue_id, Nama_venue, Jenis_venue, Kapasitas_max, Harga_sewa, Lokasi)</code></small>",
        placeholder: "SELECT Nama_venue, Jenis_venue FROM data_venue WHERE ...",
        sampleAnswer: "SELECT Nama_venue, Jenis_venue FROM data_venue WHERE Nama_venue LIKE '%Ballroom%';",
        requiredTokens: ["select", "nama_venue", "jenis_venue", "from", "data_venue", "where", "nama_venue", "like", "'%ballroom%'"],
        explanation: "Wildcard % di depan dan belakang ('%Ballroom%') mencari kata Ballroom di posisi mana saja."
      },
      {
        id: 4,
        type: "sql",
        text: "Dari tabel <code>produk</code>, tampilkan <code>nama_produk</code> dan <code>harga</code> yang harganya antara <code>150000</code> sampai <code>1500000</code> menggunakan <code>BETWEEN</code>, urutkan dari termurah. <br><small class='text-muted'>Tabel: <code>produk(id_produk, nama_produk, id_kategori, harga)</code></small>",
        placeholder: "SELECT nama_produk, harga FROM produk WHERE ...",
        sampleAnswer: "SELECT nama_produk, harga FROM produk WHERE harga BETWEEN 150000 AND 1500000 ORDER BY harga ASC;",
        requiredTokens: ["select", "nama_produk", "harga", "from", "produk", "where", "harga", "between", "150000", "and", "1500000", "order by", "harga"],
        explanation: "Gunakan WHERE harga BETWEEN 150000 AND 1500000 ORDER BY harga ASC;"
      },
      {
        id: 5,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, tampilkan <code>id_transaksi</code> dan <code>total_harga</code> yang <code>jumlah</code> barangnya antara <code>2</code> sampai <code>5</code>, batasi <code>3</code> baris (<code>LIMIT 3</code>). <br><small class='text-muted'>Tabel: <code>transaksi(id_transaksi, tanggal, id_produk, jumlah, total_harga)</code></small>",
        placeholder: "SELECT id_transaksi, total_harga FROM transaksi WHERE ...",
        sampleAnswer: "SELECT id_transaksi, total_harga FROM transaksi WHERE jumlah BETWEEN 2 AND 5 LIMIT 3;",
        requiredTokens: ["select", "id_transaksi", "total_harga", "from", "transaksi", "where", "jumlah", "between", "2", "and", "5", "limit", "3"],
        explanation: "Gunakan WHERE jumlah BETWEEN 2 AND 5 LIMIT 3;"
      },
      {
        id: 6,
        type: "sql",
        text: "Dari tabel <code>data_klien</code>, tampilkan <code>Nama_organisasi_klien</code>, <code>Nama_pic</code>, dan <code>Kota</code> untuk klien dari kota <code>'Jakarta'</code> atau <code>'Bandung'</code> menggunakan <code>IN</code>. <br><small class='text-muted'>Tabel: <code>data_klien(Klien_id, Nama_organisasi_klien, Kategori_klien, Nama_pic, Kota)</code></small>",
        placeholder: "SELECT Nama_organisasi_klien, Nama_pic, Kota FROM data_klien WHERE ...",
        sampleAnswer: "SELECT Nama_organisasi_klien, Nama_pic, Kota FROM data_klien WHERE Kota IN ('Jakarta', 'Bandung');",
        requiredTokens: ["select", "nama_organisasi_klien", "nama_pic", "kota", "from", "data_klien", "where", "kota", "in", "'jakarta'", "'bandung'"],
        explanation: "WHERE Kota IN ('Jakarta', 'Bandung');"
      },
      {
        id: 7,
        type: "sql",
        text: "Dari tabel <code>produk</code>, tampilkan <code>id_produk</code> dan <code>nama_produk</code> yang namanya diawali huruf <code>'K'</code> menggunakan <code>LIKE</code>. <br><small class='text-muted'>Tabel: <code>produk(id_produk, nama_produk, id_kategori, harga)</code></small>",
        placeholder: "SELECT id_produk, nama_produk FROM produk WHERE ...",
        sampleAnswer: "SELECT id_produk, nama_produk FROM produk WHERE nama_produk LIKE 'K%';",
        requiredTokens: ["select", "id_produk", "nama_produk", "from", "produk", "where", "nama_produk", "like", "'k%'"],
        explanation: "Pola 'K%' mencari nama produk yang diawali huruf K."
      },
      {
        id: 8,
        type: "sql",
        text: "Dari tabel <code>mahasiswa</code>, tampilkan <code>nim</code>, <code>nama</code>, dan <code>ipk</code> untuk mahasiswa yang <code>ipk</code>-nya antara <code>3.20</code> sampai <code>3.80</code> menggunakan <code>BETWEEN</code>. <br><small class='text-muted'>Tabel: <code>mahasiswa(nim, nama, prodi, id_prodi, semester, ipk)</code></small>",
        placeholder: "SELECT nim, nama, ipk FROM mahasiswa WHERE ...",
        sampleAnswer: "SELECT nim, nama, ipk FROM mahasiswa WHERE ipk BETWEEN 3.20 AND 3.80;",
        requiredTokens: ["select", "nim", "nama", "ipk", "from", "mahasiswa", "where", "ipk", "between", "3.2", "and", "3.8"],
        explanation: "WHERE ipk BETWEEN 3.20 AND 3.80;"
      },
      {
        id: 9,
        type: "sql",
        text: "Dari tabel <code>data_event</code>, tampilkan <code>Nama_event</code> dan <code>Tanggal_event</code> untuk event dengan <code>Jenis_event</code> di dalam daftar <code>('Seminar', 'Gala Dinner')</code> menggunakan <code>IN</code>. <br><small class='text-muted'>Tabel: <code>data_event(Event_id, Nama_event, Jenis_event, Tanggal_event, Jumlah_peserta, Venue_id, Klien_id)</code></small>",
        placeholder: "SELECT Nama_event, Tanggal_event FROM data_event WHERE ...",
        sampleAnswer: "SELECT Nama_event, Tanggal_event FROM data_event WHERE Jenis_event IN ('Seminar', 'Gala Dinner');",
        requiredTokens: ["select", "nama_event", "tanggal_event", "from", "data_event", "where", "jenis_event", "in", "'seminar'", "'gala dinner'"],
        explanation: "Gunakan WHERE Jenis_event IN ('Seminar', 'Gala Dinner');"
      },
      {
        id: 10,
        type: "sql",
        text: "Dari tabel <code>booking_order</code>, tampilkan <code>Booking_id</code> dan <code>Status_Booking</code> yang statusnya berada di dalam daftar <code>('Pending', 'Tentative')</code> menggunakan <code>IN</code>. <br><small class='text-muted'>Tabel: <code>booking_order(Booking_id, Event_id, Status_Booking, Total_biaya_venue, Sisa_pembayaran)</code></small>",
        placeholder: "SELECT Booking_id, Status_Booking FROM booking_order WHERE ...",
        sampleAnswer: "SELECT Booking_id, Status_Booking FROM booking_order WHERE Status_Booking IN ('Pending', 'Tentative');",
        requiredTokens: ["select", "booking_id", "status_booking", "from", "booking_order", "where", "status_booking", "in", "'pending'", "'tentative'"],
        explanation: "Gunakan WHERE Status_Booking IN ('Pending', 'Tentative');"
      }
    ]
  },
  {
    id: "kuis-p6-join-orderby",
    title: "Kuis 3 (Praktikum 6): JOIN, ORDER BY & db_banquet_event",
    course: "Basis Data",
    durationMinutes: 30,
    badge: "Praktikum 6 • 10 Soal",
    description: "10 soal full query SQL Praktikum 6: INNER/LEFT JOIN, ORDER BY multi-kolom, serta studi kasus lengkap db_banquet_event.",
    questions: [
      {
        id: 1,
        type: "sql",
        text: "Dari tabel <code>mahasiswa</code>, tampilkan <code>id_prodi</code>, <code>nama</code>, dan <code>ipk</code>, diurutkan berdasarkan <code>id_prodi</code> menaik (<code>ASC</code>) lalu <code>nama</code> menurun (<code>DESC</code>). <br><small class='text-muted'>Tabel: <code>mahasiswa(nim, nama, prodi, id_prodi, semester, ipk)</code></small>",
        placeholder: "SELECT id_prodi, nama, ipk FROM mahasiswa ORDER BY ...",
        sampleAnswer: "SELECT id_prodi, nama, ipk FROM mahasiswa ORDER BY id_prodi ASC, nama DESC;",
        requiredTokens: ["select", "id_prodi", "nama", "ipk", "from", "mahasiswa", "order by", "id_prodi", "asc", "nama", "desc"],
        explanation: "Contoh 3c Praktikum 6: ORDER BY id_prodi ASC, nama DESC;"
      },
      {
        id: 2,
        type: "sql",
        text: "Tampilkan <code>prodi.nama_prodi</code> dan jumlah mahasiswa (<code>COUNT(mahasiswa.nim) AS jumlah_mahasiswa</code>) menggunakan <code>LEFT JOIN</code> dari tabel <code>prodi</code> ke tabel <code>mahasiswa</code> (hubungkan lewat <code>id_prodi</code>) agar prodi yang 0 mahasiswa tetap tampil. <br><small class='text-muted'>Tabel: <code>prodi(id_prodi, nama_prodi)</code> | <code>mahasiswa(nim, nama, prodi, id_prodi, semester, ipk)</code></small>",
        placeholder: "SELECT prodi.nama_prodi, COUNT(mahasiswa.nim) ...",
        sampleAnswer: "SELECT prodi.nama_prodi, COUNT(mahasiswa.nim) AS jumlah_mahasiswa FROM prodi LEFT JOIN mahasiswa ON prodi.id_prodi = mahasiswa.id_prodi GROUP BY prodi.id_prodi, prodi.nama_prodi;",
        requiredTokens: ["select", "nama_prodi", "count(", "from", "prodi", "left join", "mahasiswa", "on", "id_prodi", "group by"],
        explanation: "LEFT JOIN dari prodi ke mahasiswa lalu GROUP BY prodi.id_prodi, prodi.nama_prodi."
      },
      {
        id: 3,
        type: "sql",
        text: "Dari tabel <code>data_venue</code>, tampilkan <code>Nama_venue</code>, <code>Jenis_venue</code>, dan <code>Harga_sewa</code>, diurutkan dari harga sewa termurah. <br><small class='text-muted'>Tabel: <code>data_venue(Venue_id, Nama_venue, Jenis_venue, Kapasitas_max, Harga_sewa, Lokasi)</code></small>",
        placeholder: "SELECT Nama_venue, Jenis_venue, Harga_sewa ...",
        sampleAnswer: "SELECT Nama_venue, Jenis_venue, Harga_sewa FROM data_venue ORDER BY Harga_sewa ASC;",
        requiredTokens: ["select", "nama_venue", "jenis_venue", "harga_sewa", "from", "data_venue", "order by", "harga_sewa"],
        explanation: "ORDER BY Harga_sewa ASC;"
      },
      {
        id: 4,
        type: "sql",
        text: "Gabungkan <code>data_event</code> dan <code>data_venue</code> dengan <code>INNER JOIN</code> untuk menampilkan <code>data_event.Event_id</code>, <code>data_event.Nama_event</code>, dan <code>data_venue.Nama_venue</code>. <br><small class='text-muted'>Tabel: <code>data_venue(Venue_id, Nama_venue, Jenis_venue, Kapasitas_max, Harga_sewa, Lokasi)</code> | <code>data_event(Event_id, Nama_event, Jenis_event, Tanggal_event, Jumlah_peserta, Venue_id, Klien_id)</code></small>",
        placeholder: "SELECT data_event.Event_id, ...",
        sampleAnswer: "SELECT data_event.Event_id, data_event.Nama_event, data_venue.Nama_venue FROM data_event INNER JOIN data_venue ON data_event.Venue_id = data_venue.Venue_id;",
        requiredTokens: ["select", "event_id", "nama_event", "nama_venue", "from", "data_event", "inner join", "data_venue", "on", "venue_id"],
        explanation: "Gabungkan data_event dan data_venue lewat Venue_id."
      },
      {
        id: 5,
        type: "sql",
        text: "Dari tabel <code>booking_order</code>, hitung total <code>Total_biaya_venue</code> (<code>AS Total_Biaya</code>) berdasarkan <code>Status_Booking</code>. <br><small class='text-muted'>Tabel: <code>booking_order(Booking_id, Event_id, Status_Booking, Total_biaya_venue, Sisa_pembayaran)</code></small>",
        placeholder: "SELECT Status_Booking, SUM(...) ...",
        sampleAnswer: "SELECT Status_Booking, SUM(Total_biaya_venue) AS Total_Biaya FROM booking_order GROUP BY Status_Booking;",
        requiredTokens: ["select", "status_booking", "sum(", "total_biaya_venue", "from", "booking_order", "group by", "status_booking"],
        explanation: "GROUP BY Status_Booking."
      },
      {
        id: 6,
        type: "sql",
        text: "Dari tabel <code>data_event</code>, tampilkan <code>Jenis_event</code> dan <code>AVG(Jumlah_peserta) AS Rata_Rata_Peserta</code> yang rata-rata pesertanya <code>> 150</code>, urutkan dari rata-rata tertinggi. <br><small class='text-muted'>Tabel: <code>data_event(Event_id, Nama_event, Jenis_event, Tanggal_event, Jumlah_peserta, Venue_id, Klien_id)</code></small>",
        placeholder: "SELECT Jenis_event, AVG(Jumlah_peserta) ...",
        sampleAnswer: "SELECT Jenis_event, AVG(Jumlah_peserta) AS Rata_Rata_Peserta FROM data_event GROUP BY Jenis_event HAVING AVG(Jumlah_peserta) > 150 ORDER BY Rata_Rata_Peserta DESC;",
        requiredTokens: ["select", "jenis_event", "avg(", "jumlah_peserta", "from", "data_event", "group by", "jenis_event", "having", "150", "order by", "desc"],
        explanation: "GROUP BY Jenis_event HAVING AVG(Jumlah_peserta) > 150 ORDER BY Rata_Rata_Peserta DESC;"
      },
      {
        id: 7,
        type: "sql",
        text: "Tampilkan <code>data_venue.Nama_venue</code> dan <code>COUNT(data_event.Event_id) AS Jumlah_Event</code> menggunakan <code>LEFT JOIN</code> dari <code>data_venue</code> ke <code>data_event</code>. <br><small class='text-muted'>Tabel: <code>data_venue(Venue_id, Nama_venue, Jenis_venue, Kapasitas_max, Harga_sewa, Lokasi)</code> | <code>data_event(Event_id, Nama_event, Jenis_event, Tanggal_event, Jumlah_peserta, Venue_id, Klien_id)</code></small>",
        placeholder: "SELECT data_venue.Nama_venue, COUNT(...) ...",
        sampleAnswer: "SELECT data_venue.Nama_venue, COUNT(data_event.Event_id) AS Jumlah_Event FROM data_venue LEFT JOIN data_event ON data_venue.Venue_id = data_event.Venue_id GROUP BY data_venue.Venue_id, data_venue.Nama_venue;",
        requiredTokens: ["select", "nama_venue", "count(", "from", "data_venue", "left join", "data_event", "on", "venue_id", "group by"],
        explanation: "Percobaan 5 Praktikum 6: LEFT JOIN membuat venue yang belum dipakai tetap muncul dengan jumlah 0."
      },
      {
        id: 8,
        type: "sql",
        text: "Gabungkan <code>data_event</code> dan <code>data_klien</code> untuk menampilkan <code>data_event.Nama_event</code>, <code>data_klien.Nama_organisasi_klien</code>, dan <code>data_klien.Kota</code> khusus klien <code>Kategori_klien = 'Corporate'</code>. <br><small class='text-muted'>Tabel: <code>data_klien(Klien_id, Nama_organisasi_klien, Kategori_klien, Nama_pic, Kota)</code> | <code>data_event(Event_id, Nama_event, Jenis_event, Tanggal_event, Jumlah_peserta, Venue_id, Klien_id)</code></small>",
        placeholder: "SELECT data_event.Nama_event, ...",
        sampleAnswer: "SELECT data_event.Nama_event, data_klien.Nama_organisasi_klien, data_klien.Kota FROM data_event INNER JOIN data_klien ON data_event.Klien_id = data_klien.Klien_id WHERE data_klien.Kategori_klien = 'Corporate';",
        requiredTokens: ["select", "nama_event", "nama_organisasi_klien", "kota", "from", "data_event", "join", "data_klien", "on", "klien_id", "where", "'corporate'"],
        explanation: "Gabungkan data_event dan data_klien lalu filter WHERE data_klien.Kategori_klien = 'Corporate'."
      },
      {
        id: 9,
        type: "sql",
        text: "Dari tabel <code>data_event</code>, tampilkan <code>Jenis_event</code> dan <code>COUNT(*) AS Jumlah_Event</code> untuk event dengan <code>Jumlah_peserta >= 100</code>, urutkan dari jumlah event terbanyak. <br><small class='text-muted'>Tabel: <code>data_event(Event_id, Nama_event, Jenis_event, Tanggal_event, Jumlah_peserta, Venue_id, Klien_id)</code></small>",
        placeholder: "SELECT Jenis_event, COUNT(*) ...",
        sampleAnswer: "SELECT Jenis_event, COUNT(*) AS Jumlah_Event FROM data_event WHERE Jumlah_peserta >= 100 GROUP BY Jenis_event ORDER BY Jumlah_Event DESC;",
        requiredTokens: ["select", "jenis_event", "count(*)", "from", "data_event", "where", "jumlah_peserta", ">=", "100", "group by", "jenis_event", "order by", "desc"],
        explanation: "Filter WHERE Jumlah_peserta >= 100 sebelum GROUP BY Jenis_event."
      },
      {
        id: 10,
        type: "sql",
        text: "Gabungkan 3 tabel (<code>data_event</code>, <code>data_klien</code>, <code>booking_order</code>) untuk menampilkan <code>data_event.Nama_event</code>, <code>data_klien.Nama_organisasi_klien</code>, dan <code>booking_order.Sisa_pembayaran</code> yang masih memiliki tagihan (<code>Sisa_pembayaran > 0</code>). <br><small class='text-muted'>Tabel: <code>data_klien(Klien_id, Nama_organisasi_klien, Kategori_klien, Nama_pic, Kota)</code> | <code>data_event(Event_id, Nama_event, Jenis_event, Tanggal_event, Jumlah_peserta, Venue_id, Klien_id)</code> | <code>booking_order(Booking_id, Event_id, Status_Booking, Total_biaya_venue, Sisa_pembayaran)</code></small>",
        placeholder: "SELECT data_event.Nama_event, ...",
        sampleAnswer: "SELECT data_event.Nama_event, data_klien.Nama_organisasi_klien, booking_order.Sisa_pembayaran FROM data_event INNER JOIN data_klien ON data_event.Klien_id = data_klien.Klien_id INNER JOIN booking_order ON data_event.Event_id = booking_order.Event_id WHERE booking_order.Sisa_pembayaran > 0;",
        requiredTokens: ["select", "nama_event", "nama_organisasi_klien", "sisa_pembayaran", "from", "data_event", "join", "data_klien", "join", "booking_order", "where", "sisa_pembayaran", ">", "0"],
        explanation: "Percobaan 5 Praktikum 6: gabungkan 3 tabel lalu WHERE booking_order.Sisa_pembayaran > 0;"
      }
    ]
  },
  {
    id: "kuis-p7-aggregate",
    title: "Kuis 4 (Praktikum 7): Aggregate Function (SUM, AVG, COUNT, MIN, MAX)",
    course: "Basis Data",
    durationMinutes: 25,
    badge: "Praktikum 7 • 10 Soal",
    description: "10 soal full query SQL Praktikum 7 menggunakan SUM, AVG, COUNT, COUNT(DISTINCT), MIN, dan MAX pada berbagai tabel.",
    questions: [
      {
        id: 1,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, hitung jumlah seluruh baris transaksi dengan alias <code>jumlah_transaksi</code>. <br><small class='text-muted'>Tabel: <code>transaksi(id_transaksi, tanggal, id_produk, jumlah, total_harga)</code></small>",
        placeholder: "SELECT COUNT(*) AS ...",
        sampleAnswer: "SELECT COUNT(*) AS jumlah_transaksi FROM transaksi;",
        requiredTokens: ["select", "count(*)", "from", "transaksi"],
        explanation: "SELECT COUNT(*) AS jumlah_transaksi FROM transaksi;"
      },
      {
        id: 2,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, hitung total penjualan (<code>SUM(total_harga)</code>) khusus transaksi dengan <code>total_harga > 1000000</code>. <br><small class='text-muted'>Tabel: <code>transaksi(id_transaksi, tanggal, id_produk, jumlah, total_harga)</code></small>",
        placeholder: "SELECT SUM(total_harga) FROM transaksi ...",
        sampleAnswer: "SELECT SUM(total_harga) AS total_penjualan FROM transaksi WHERE total_harga > 1000000;",
        requiredTokens: ["select", "sum(", "total_harga", "from", "transaksi", "where", "total_harga", ">", "1000000"],
        explanation: "SUM() digabungkan dengan WHERE total_harga > 1000000."
      },
      {
        id: 3,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, hitung total seluruh penjualan (<code>SUM(total_harga)</code>) dengan alias <code>total_pendapatan</code>. <br><small class='text-muted'>Tabel: <code>transaksi(id_transaksi, tanggal, id_produk, jumlah, total_harga)</code></small>",
        placeholder: "SELECT SUM(total_harga) AS ...",
        sampleAnswer: "SELECT SUM(total_harga) AS total_pendapatan FROM transaksi;",
        requiredTokens: ["select", "sum(", "total_harga", "as", "total_pendapatan", "from", "transaksi"],
        explanation: "SELECT SUM(total_harga) AS total_pendapatan FROM transaksi;"
      },
      {
        id: 4,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, hitung rata-rata <code>total_harga</code> transaksi yang nilainya di atas <code>1000000</code>. <br><small class='text-muted'>Tabel: <code>transaksi(id_transaksi, tanggal, id_produk, jumlah, total_harga)</code></small>",
        placeholder: "SELECT AVG(total_harga) ...",
        sampleAnswer: "SELECT AVG(total_harga) AS rata_rata FROM transaksi WHERE total_harga > 1000000;",
        requiredTokens: ["select", "avg(", "total_harga", "from", "transaksi", "where", "total_harga", ">", "1000000"],
        explanation: "Gunakan AVG(total_harga) dengan WHERE total_harga > 1000000."
      },
      {
        id: 5,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, hitung <strong>total seluruh barang yang terjual</strong> menggunakan <code>SUM()</code> pada kolom <code>jumlah</code>. <br><small class='text-muted'>Tabel: <code>transaksi(id_transaksi, tanggal, id_produk, jumlah, total_harga)</code></small>",
        placeholder: "SELECT SUM(jumlah) ...",
        sampleAnswer: "SELECT SUM(jumlah) AS total_barang FROM transaksi;",
        requiredTokens: ["select", "sum(", "jumlah", "from", "transaksi"],
        explanation: "Gunakan SUM(jumlah) untuk menjumlahkan kolom jumlah barang terjual."
      },
      {
        id: 6,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, hitung <strong>jumlah produk berbeda</strong> yang pernah ditransaksikan menggunakan <code>COUNT(DISTINCT id_produk)</code>. <br><small class='text-muted'>Tabel: <code>transaksi(id_transaksi, tanggal, id_produk, jumlah, total_harga)</code></small>",
        placeholder: "SELECT COUNT(DISTINCT id_produk) ...",
        sampleAnswer: "SELECT COUNT(DISTINCT id_produk) AS produk_berbeda FROM transaksi;",
        requiredTokens: ["select", "count(", "distinct", "id_produk", "from", "transaksi"],
        explanation: "COUNT(DISTINCT id_produk) menghitung jenis produk berbeda di tabel transaksi."
      },
      {
        id: 7,
        type: "sql",
        text: "Dari tabel <code>mahasiswa</code>, hitung nilai <code>MAX(ipk) AS ipk_tertinggi</code> dan <code>MIN(ipk) AS ipk_terendah</code>. <br><small class='text-muted'>Tabel: <code>mahasiswa(nim, nama, prodi, id_prodi, semester, ipk)</code></small>",
        placeholder: "SELECT MAX(ipk) ..., MIN(ipk) ...",
        sampleAnswer: "SELECT MAX(ipk) AS ipk_tertinggi, MIN(ipk) AS ipk_terendah FROM mahasiswa;",
        requiredTokens: ["select", "max(", "ipk", "min(", "ipk", "from", "mahasiswa"],
        explanation: "MAX() mencari nilai terbesar dan MIN() mencari nilai terkecil."
      },
      {
        id: 8,
        type: "sql",
        text: "Dari tabel <code>booking_order</code>, hitung total biaya venue (<code>SUM(Total_biaya_venue) AS total_confirmed</code>) untuk booking berstatus <code>'Confirmed'</code>. <br><small class='text-muted'>Tabel: <code>booking_order(Booking_id, Event_id, Status_Booking, Total_biaya_venue, Sisa_pembayaran)</code></small>",
        placeholder: "SELECT SUM(Total_biaya_venue) ...",
        sampleAnswer: "SELECT SUM(Total_biaya_venue) AS total_confirmed FROM booking_order WHERE Status_Booking = 'Confirmed';",
        requiredTokens: ["select", "sum(", "total_biaya_venue", "from", "booking_order", "where", "status_booking", "'confirmed'"],
        explanation: "Latihan 5 no. 4 Praktikum 6: filter WHERE Status_Booking = 'Confirmed' sebelum SUM()."
      },
      {
        id: 9,
        type: "sql",
        text: "Dari tabel <code>produk</code>, hitung rata-rata harga produk (<code>AVG(harga) AS rata_harga</code>) khusus kategori <code>id_kategori = 1</code>. <br><small class='text-muted'>Tabel: <code>produk(id_produk, nama_produk, id_kategori, harga)</code></small>",
        placeholder: "SELECT AVG(harga) FROM produk ...",
        sampleAnswer: "SELECT AVG(harga) AS rata_harga FROM produk WHERE id_kategori = 1;",
        requiredTokens: ["select", "avg(", "harga", "from", "produk", "where", "id_kategori", "1"],
        explanation: "Gunakan AVG(harga) dengan WHERE id_kategori = 1."
      },
      {
        id: 10,
        type: "sql",
        text: "Dari tabel <code>booking_order</code>, hitung total sisa pembayaran (<code>SUM(Sisa_pembayaran) AS total_tagihan</code>) dari semua booking yang masih punya tagihan (<code>Sisa_pembayaran > 0</code>). <br><small class='text-muted'>Tabel: <code>booking_order(Booking_id, Event_id, Status_Booking, Total_biaya_venue, Sisa_pembayaran)</code></small>",
        placeholder: "SELECT SUM(Sisa_pembayaran) ...",
        sampleAnswer: "SELECT SUM(Sisa_pembayaran) AS total_tagihan FROM booking_order WHERE Sisa_pembayaran > 0;",
        requiredTokens: ["select", "sum(", "sisa_pembayaran", "from", "booking_order", "where", "sisa_pembayaran", ">", "0"],
        explanation: "Latihan 5 no. 5 Praktikum 6: SUM(Sisa_pembayaran) WHERE Sisa_pembayaran > 0;"
      }
    ]
  },
  {
    id: "kuis-p7-groupby-having",
    title: "Kuis 5 (Praktikum 7): GROUP BY, HAVING & ORDER BY",
    course: "Basis Data",
    durationMinutes: 30,
    badge: "Praktikum 7 • 10 Soal",
    description: "10 soal full query SQL mengelompokkan data dan menyaring hasil kelompok dengan HAVING pada berbagai tabel.",
    questions: [
      {
        id: 1,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, tampilkan <code>id_produk</code> dan rata-rata penjualan (<code>AVG(total_harga)</code>) per <code>id_produk</code>. <br><small class='text-muted'>Tabel: <code>transaksi(id_transaksi, tanggal, id_produk, jumlah, total_harga)</code></small>",
        placeholder: "SELECT id_produk, AVG(total_harga) ...",
        sampleAnswer: "SELECT id_produk, AVG(total_harga) AS rata_rata FROM transaksi GROUP BY id_produk;",
        requiredTokens: ["select", "id_produk", "avg(", "total_harga", "from", "transaksi", "group by", "id_produk"],
        explanation: "AVG(total_harga) + GROUP BY id_produk."
      },
      {
        id: 2,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, tampilkan <code>id_produk</code> dan <code>COUNT(*) AS jumlah_transaksi</code> yang memiliki jumlah transaksi lebih dari <code>1</code>. <br><small class='text-muted'>Tabel: <code>transaksi(id_transaksi, tanggal, id_produk, jumlah, total_harga)</code></small>",
        placeholder: "SELECT id_produk, COUNT(*) ...",
        sampleAnswer: "SELECT id_produk, COUNT(*) AS jumlah_transaksi FROM transaksi GROUP BY id_produk HAVING COUNT(*) > 1;",
        requiredTokens: ["select", "id_produk", "count(*)", "from", "transaksi", "group by", "id_produk", "having", "count(*)", "1"],
        explanation: "GROUP BY id_produk HAVING COUNT(*) > 1;"
      },
      {
        id: 3,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, tampilkan <code>id_produk</code> dan total penjualan (<code>SUM(total_harga)</code>) per <code>id_produk</code>. <br><small class='text-muted'>Tabel: <code>transaksi(id_transaksi, tanggal, id_produk, jumlah, total_harga)</code></small>",
        placeholder: "SELECT id_produk, SUM(total_harga) ...",
        sampleAnswer: "SELECT id_produk, SUM(total_harga) AS total_penjualan FROM transaksi GROUP BY id_produk;",
        requiredTokens: ["select", "id_produk", "sum(", "total_harga", "from", "transaksi", "group by", "id_produk"],
        explanation: "GROUP BY id_produk."
      },
      {
        id: 4,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, tampilkan <code>id_produk</code> dan <code>SUM(total_harga) AS total_penjualan</code> yang total penjualannya <code>> 1000000</code>, urutkan dari terbesar ke terkecil. <br><small class='text-muted'>Tabel: <code>transaksi(id_transaksi, tanggal, id_produk, jumlah, total_harga)</code></small>",
        placeholder: "SELECT id_produk, SUM(total_harga) ...",
        sampleAnswer: "SELECT id_produk, SUM(total_harga) AS total_penjualan FROM transaksi GROUP BY id_produk HAVING SUM(total_harga) > 1000000 ORDER BY total_penjualan DESC;",
        requiredTokens: ["select", "id_produk", "sum(", "total_harga", "from", "transaksi", "group by", "id_produk", "having", "1000000", "order by", "desc"],
        explanation: "GROUP BY -> HAVING SUM(total_harga) > 1000000 -> ORDER BY total_penjualan DESC;"
      },
      {
        id: 5,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, tampilkan <code>tanggal</code> dan total penjualan (<code>SUM(total_harga)</code>) berdasarkan <code>tanggal</code> transaksi. <br><small class='text-muted'>Tabel: <code>transaksi(id_transaksi, tanggal, id_produk, jumlah, total_harga)</code></small>",
        placeholder: "SELECT tanggal, SUM(total_harga) ...",
        sampleAnswer: "SELECT tanggal, SUM(total_harga) AS total_penjualan FROM transaksi GROUP BY tanggal;",
        requiredTokens: ["select", "tanggal", "sum(", "total_harga", "from", "transaksi", "group by", "tanggal"],
        explanation: "Gunakan GROUP BY tanggal."
      },
      {
        id: 6,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, tampilkan <code>id_produk</code> yang total penjualannya <code>> 1000000</code> <strong>DAN</strong> jumlah transaksinya <code>> 1</code>. <br><small class='text-muted'>Tabel: <code>transaksi(id_transaksi, tanggal, id_produk, jumlah, total_harga)</code></small>",
        placeholder: "SELECT id_produk ... HAVING ...",
        sampleAnswer: "SELECT id_produk, COUNT(*) AS jumlah_transaksi, SUM(total_harga) AS total_penjualan FROM transaksi GROUP BY id_produk HAVING SUM(total_harga) > 1000000 AND COUNT(*) > 1;",
        requiredTokens: ["select", "id_produk", "from", "transaksi", "group by", "id_produk", "having", "sum(", "1000000", "and", "count(", "1"],
        explanation: "HAVING mendukung operator AND untuk menggabungkan beberapa syarat agregat."
      },
      {
        id: 7,
        type: "sql",
        text: "Dari tabel <code>mahasiswa</code>, tampilkan <code>prodi</code> dan <code>AVG(ipk) AS rata_ipk</code> untuk prodi yang rata-rata IPK-nya <code>> 3.30</code>. <br><small class='text-muted'>Tabel: <code>mahasiswa(nim, nama, prodi, id_prodi, semester, ipk)</code> | <code>prodi(id_prodi, nama_prodi)</code></small>",
        placeholder: "SELECT prodi, AVG(ipk) ...",
        sampleAnswer: "SELECT prodi, AVG(ipk) AS rata_ipk FROM mahasiswa GROUP BY prodi HAVING AVG(ipk) > 3.30;",
        requiredTokens: ["select", "prodi", "avg(", "ipk", "from", "mahasiswa", "group by", "prodi", "having", "3.3"],
        explanation: "GROUP BY prodi HAVING AVG(ipk) > 3.30;"
      },
      {
        id: 8,
        type: "sql",
        text: "Dari tabel <code>produk</code>, tampilkan <code>id_kategori</code> dan <code>COUNT(*) AS jumlah_produk</code>, urutkan dari kategori dengan jumlah produk terbanyak. <br><small class='text-muted'>Tabel: <code>produk(id_produk, nama_produk, id_kategori, harga)</code></small>",
        placeholder: "SELECT id_kategori, COUNT(*) ...",
        sampleAnswer: "SELECT id_kategori, COUNT(*) AS jumlah_produk FROM produk GROUP BY id_kategori ORDER BY jumlah_produk DESC;",
        requiredTokens: ["select", "id_kategori", "count(*)", "from", "produk", "group by", "id_kategori", "order by", "desc"],
        explanation: "GROUP BY id_kategori ORDER BY jumlah_produk DESC;"
      },
      {
        id: 9,
        type: "sql",
        text: "Dari tabel <code>data_klien</code>, tampilkan <code>Kota</code> dan <code>COUNT(*) AS jumlah_klien</code> untuk kota yang memiliki lebih dari <code>1</code> klien. <br><small class='text-muted'>Tabel: <code>data_klien(Klien_id, Nama_organisasi_klien, Kategori_klien, Nama_pic, Kota)</code></small>",
        placeholder: "SELECT Kota, COUNT(*) ...",
        sampleAnswer: "SELECT Kota, COUNT(*) AS jumlah_klien FROM data_klien GROUP BY Kota HAVING COUNT(*) > 1;",
        requiredTokens: ["select", "kota", "count(*)", "from", "data_klien", "group by", "kota", "having", "count(*)", "1"],
        explanation: "GROUP BY Kota HAVING COUNT(*) > 1;"
      },
      {
        id: 10,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, tampilkan <code>id_produk</code> dan <code>SUM(jumlah) AS total_terjual</code> untuk produk yang total barang terjualnya <code>> 5</code>. <br><small class='text-muted'>Tabel: <code>transaksi(id_transaksi, tanggal, id_produk, jumlah, total_harga)</code></small>",
        placeholder: "SELECT id_produk, SUM(jumlah) ...",
        sampleAnswer: "SELECT id_produk, SUM(jumlah) AS total_terjual FROM transaksi GROUP BY id_produk HAVING SUM(jumlah) > 5;",
        requiredTokens: ["select", "id_produk", "sum(", "jumlah", "from", "transaksi", "group by", "id_produk", "having", "sum(", "5"],
        explanation: "Latihan 3 no. 4 Praktikum 7: HAVING SUM(jumlah) > 5;"
      }
    ]
  },
  {
    id: "kuis-p7-join-laporan",
    title: "Kuis 6 (Praktikum 7): JOIN, Aggregate & HAVING (Laporan)",
    course: "Basis Data",
    durationMinutes: 30,
    badge: "Praktikum 7 • 10 Soal",
    description: "10 soal full query SQL gabungan JOIN 2–3 tabel, Aggregate Function, GROUP BY, HAVING, dan ORDER BY.",
    questions: [
      {
        id: 1,
        type: "sql",
        text: "Gabungkan <code>transaksi</code> dan <code>produk</code> untuk menampilkan <code>produk.nama_produk</code> dan <code>SUM(transaksi.jumlah) AS total_barang</code> setiap produk. <br><small class='text-muted'>Tabel: <code>produk(id_produk, nama_produk, id_kategori, harga)</code> | <code>transaksi(id_transaksi, tanggal, id_produk, jumlah, total_harga)</code></small>",
        placeholder: "SELECT produk.nama_produk, SUM(transaksi.jumlah) ...",
        sampleAnswer: "SELECT produk.nama_produk, SUM(transaksi.jumlah) AS total_barang FROM transaksi JOIN produk ON transaksi.id_produk = produk.id_produk GROUP BY produk.id_produk, produk.nama_produk;",
        requiredTokens: ["select", "nama_produk", "sum(", "jumlah", "from", "transaksi", "join", "produk", "on", "id_produk", "group by"],
        explanation: "Gabungkan transaksi JOIN produk lalu GROUP BY produk.id_produk, produk.nama_produk."
      },
      {
        id: 2,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, tampilkan <code>id_produk</code> dan <code>SUM(total_harga) AS total_penjualan</code> yang total penjualannya antara <code>1000000</code> sampai <code>5000000</code> (<code>HAVING ... BETWEEN</code>). <br><small class='text-muted'>Tabel: <code>transaksi(id_transaksi, tanggal, id_produk, jumlah, total_harga)</code></small>",
        placeholder: "SELECT id_produk, SUM(total_harga) ...",
        sampleAnswer: "SELECT id_produk, SUM(total_harga) AS total_penjualan FROM transaksi GROUP BY id_produk HAVING SUM(total_harga) BETWEEN 1000000 AND 5000000;",
        requiredTokens: ["select", "id_produk", "sum(", "total_harga", "from", "transaksi", "group by", "id_produk", "having", "between", "1000000", "and", "5000000"],
        explanation: "Filter hasil agregat dengan HAVING SUM(total_harga) BETWEEN 1000000 AND 5000000;"
      },
      {
        id: 3,
        type: "sql",
        text: "Gabungkan <code>transaksi</code> dan <code>produk</code> untuk menampilkan <code>produk.nama_produk</code> dan <code>SUM(transaksi.total_harga) AS total_penjualan</code> setiap produk. <br><small class='text-muted'>Tabel: <code>produk(id_produk, nama_produk, id_kategori, harga)</code> | <code>transaksi(id_transaksi, tanggal, id_produk, jumlah, total_harga)</code></small>",
        placeholder: "SELECT produk.nama_produk, SUM(...) ...",
        sampleAnswer: "SELECT produk.nama_produk, SUM(transaksi.total_harga) AS total_penjualan FROM transaksi JOIN produk ON transaksi.id_produk = produk.id_produk GROUP BY produk.id_produk, produk.nama_produk;",
        requiredTokens: ["select", "nama_produk", "sum(", "total_harga", "from", "transaksi", "join", "produk", "on", "id_produk", "group by"],
        explanation: "Latihan 4 no. 1 Praktikum 7."
      },
      {
        id: 4,
        type: "sql",
        text: "Gabungkan <code>transaksi</code> dan <code>produk</code> untuk menampilkan <code>produk.nama_produk</code> dan <code>SUM(transaksi.total_harga) AS total_penjualan</code> hanya untuk produk dengan total penjualan <code>> 2000000</code>. <br><small class='text-muted'>Tabel: <code>produk(id_produk, nama_produk, id_kategori, harga)</code> | <code>transaksi(id_transaksi, tanggal, id_produk, jumlah, total_harga)</code></small>",
        placeholder: "SELECT produk.nama_produk, SUM(...) ...",
        sampleAnswer: "SELECT produk.nama_produk, SUM(transaksi.total_harga) AS total_penjualan FROM transaksi JOIN produk ON transaksi.id_produk = produk.id_produk GROUP BY produk.id_produk, produk.nama_produk HAVING SUM(transaksi.total_harga) > 2000000;",
        requiredTokens: ["select", "nama_produk", "sum(", "total_harga", "from", "transaksi", "join", "produk", "on", "id_produk", "group by", "having", "2000000"],
        explanation: "Tambahkan HAVING SUM(transaksi.total_harga) > 2000000;"
      },
      {
        id: 5,
        type: "sql",
        text: "JOIN 3 tabel (<code>transaksi</code> -> <code>produk</code> -> <code>kategori</code>) untuk menampilkan <code>kategori.nama_kategori</code> dan total penjualan (<code>SUM(transaksi.total_harga) AS total_penjualan</code>) tiap kategori. <br><small class='text-muted'>Tabel: <code>kategori(id_kategori, nama_kategori)</code> | <code>produk(id_produk, nama_produk, id_kategori, harga)</code> | <code>transaksi(id_transaksi, tanggal, id_produk, jumlah, total_harga)</code></small>",
        placeholder: "SELECT kategori.nama_kategori, SUM(...) ...",
        sampleAnswer: "SELECT kategori.nama_kategori, SUM(transaksi.total_harga) AS total_penjualan FROM transaksi JOIN produk ON transaksi.id_produk = produk.id_produk JOIN kategori ON produk.id_kategori = kategori.id_kategori GROUP BY kategori.id_kategori, kategori.nama_kategori;",
        requiredTokens: ["select", "nama_kategori", "sum(", "total_harga", "from", "transaksi", "join", "produk", "join", "kategori", "group by"],
        explanation: "Hubungkan transaksi -> produk -> kategori lalu GROUP BY kategori."
      },
      {
        id: 6,
        type: "sql",
        text: "JOIN 3 tabel (<code>transaksi</code> -> <code>produk</code> -> <code>kategori</code>) untuk menampilkan <code>kategori.nama_kategori</code> dan jumlah transaksi (<code>COUNT(transaksi.id_transaksi) AS jumlah_transaksi</code>) per kategori. <br><small class='text-muted'>Tabel: <code>kategori(id_kategori, nama_kategori)</code> | <code>produk(id_produk, nama_produk, id_kategori, harga)</code> | <code>transaksi(id_transaksi, tanggal, id_produk, jumlah, total_harga)</code></small>",
        placeholder: "SELECT kategori.nama_kategori, COUNT(...) ...",
        sampleAnswer: "SELECT kategori.nama_kategori, COUNT(transaksi.id_transaksi) AS jumlah_transaksi FROM transaksi JOIN produk ON transaksi.id_produk = produk.id_produk JOIN kategori ON produk.id_kategori = kategori.id_kategori GROUP BY kategori.id_kategori, kategori.nama_kategori;",
        requiredTokens: ["select", "nama_kategori", "count(", "from", "transaksi", "join", "produk", "join", "kategori", "group by"],
        explanation: "Latihan 4 no. 3 Praktikum 7."
      },
      {
        id: 7,
        type: "sql",
        text: "JOIN 3 tabel (<code>transaksi</code> -> <code>produk</code> -> <code>kategori</code>) untuk menampilkan <code>kategori.nama_kategori</code> yang total penjualannya lebih dari <code>5000000</code>. <br><small class='text-muted'>Tabel: <code>kategori(id_kategori, nama_kategori)</code> | <code>produk(id_produk, nama_produk, id_kategori, harga)</code> | <code>transaksi(id_transaksi, tanggal, id_produk, jumlah, total_harga)</code></small>",
        placeholder: "SELECT kategori.nama_kategori, SUM(...) ...",
        sampleAnswer: "SELECT kategori.nama_kategori, SUM(transaksi.total_harga) AS total_penjualan FROM transaksi JOIN produk ON transaksi.id_produk = produk.id_produk JOIN kategori ON produk.id_kategori = kategori.id_kategori GROUP BY kategori.id_kategori, kategori.nama_kategori HAVING SUM(transaksi.total_harga) > 5000000;",
        requiredTokens: ["select", "nama_kategori", "sum(", "total_harga", "from", "transaksi", "join", "produk", "join", "kategori", "group by", "having", "5000000"],
        explanation: "Latihan 4 no. 4 Praktikum 7: HAVING SUM(transaksi.total_harga) > 5000000;"
      },
      {
        id: 8,
        type: "sql",
        text: "Gabungkan <code>transaksi</code> dan <code>produk</code> untuk menampilkan <code>produk.nama_produk</code>, <code>SUM(transaksi.jumlah) AS jumlah_terjual</code>, dan <code>SUM(transaksi.total_harga) AS total_pendapatan</code> tiap produk. <br><small class='text-muted'>Tabel: <code>produk(id_produk, nama_produk, id_kategori, harga)</code> | <code>transaksi(id_transaksi, tanggal, id_produk, jumlah, total_harga)</code></small>",
        placeholder: "SELECT produk.nama_produk, SUM(transaksi.jumlah), ...",
        sampleAnswer: "SELECT produk.nama_produk, SUM(transaksi.jumlah) AS jumlah_terjual, SUM(transaksi.total_harga) AS total_pendapatan FROM transaksi JOIN produk ON transaksi.id_produk = produk.id_produk GROUP BY produk.id_produk, produk.nama_produk;",
        requiredTokens: ["select", "nama_produk", "sum(", "jumlah", "sum(", "total_harga", "from", "transaksi", "join", "produk", "group by"],
        explanation: "Latihan 4 no. 5 Praktikum 7."
      },
      {
        id: 9,
        type: "sql",
        text: "Gabungkan <code>data_venue</code>, <code>data_event</code>, dan <code>booking_order</code> untuk menampilkan <code>data_venue.Nama_venue</code> dan <code>SUM(booking_order.Total_biaya_venue) AS Total_Biaya</code>, urutkan dari total biaya tertinggi. <br><small class='text-muted'>Tabel: <code>data_venue(Venue_id, Nama_venue, Jenis_venue, Kapasitas_max, Harga_sewa, Lokasi)</code> | <code>data_event(Event_id, Nama_event, Jenis_event, Tanggal_event, Jumlah_peserta, Venue_id, Klien_id)</code> | <code>booking_order(Booking_id, Event_id, Status_Booking, Total_biaya_venue, Sisa_pembayaran)</code></small>",
        placeholder: "SELECT data_venue.Nama_venue, SUM(...) ...",
        sampleAnswer: "SELECT data_venue.Nama_venue, SUM(booking_order.Total_biaya_venue) AS Total_Biaya FROM data_venue INNER JOIN data_event ON data_venue.Venue_id = data_event.Venue_id INNER JOIN booking_order ON data_event.Event_id = booking_order.Event_id GROUP BY data_venue.Venue_id, data_venue.Nama_venue ORDER BY Total_Biaya DESC;",
        requiredTokens: ["select", "nama_venue", "sum(", "total_biaya_venue", "from", "data_venue", "join", "data_event", "join", "booking_order", "group by", "order by", "desc"],
        explanation: "Percobaan 3 Praktikum 8 (di modul 6): JOIN 3 tabel + SUM + GROUP BY + ORDER BY DESC."
      },
      {
        id: 10,
        type: "sql",
        text: "Gabungkan <code>mahasiswa</code> dan <code>prodi</code> untuk menampilkan <code>prodi.nama_prodi</code> dan <code>AVG(mahasiswa.ipk) AS rata_ipk</code>, urutkan dari rata-rata IPK tertinggi. <br><small class='text-muted'>Tabel: <code>mahasiswa(nim, nama, prodi, id_prodi, semester, ipk)</code> | <code>prodi(id_prodi, nama_prodi)</code></small>",
        placeholder: "SELECT prodi.nama_prodi, AVG(mahasiswa.ipk) ...",
        sampleAnswer: "SELECT prodi.nama_prodi, AVG(mahasiswa.ipk) AS rata_ipk FROM mahasiswa INNER JOIN prodi ON mahasiswa.id_prodi = prodi.id_prodi GROUP BY prodi.id_prodi, prodi.nama_prodi ORDER BY rata_ipk DESC;",
        requiredTokens: ["select", "nama_prodi", "avg(", "ipk", "from", "mahasiswa", "join", "prodi", "on", "id_prodi", "group by", "order by", "desc"],
        explanation: "Gabungkan mahasiswa dan prodi lalu GROUP BY prodi dan ORDER BY rata_ipk DESC."
      }
    ]
  }
];
