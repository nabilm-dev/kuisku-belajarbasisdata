window.KUISKU_QUIZZES = [
  {
    id: "kuis-p5-where-dasar",
    title: "Kuis 1 (Praktikum 5): Penyaringan Data & Logika",
    course: "Basis Data",
    durationMinutes: 25,
    badge: "Praktikum 5 • 10 Soal",
    description: "10 soal full query SQL Praktikum 5 tanpa bocoran kata kunci: tentukan sendiri operator perbandingan dan logika yang tepat.",
    questions: [
      {
        id: 1,
        type: "sql",
        text: "Dari tabel <code>mahasiswa</code>, tampilkan <code>nim</code>, <code>nama</code>, dan <code>ipk</code> untuk mahasiswa program studi <code>'Informatika'</code> yang memiliki <code>ipk</code> di atas <code>3.00</code>, lalu urutkan dari IPK tertinggi.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT nim, nama, ipk FROM mahasiswa WHERE prodi = 'Informatika' AND ipk > 3.00 ORDER BY ipk DESC;",
        requiredTokens: ["select", "nim", "nama", "ipk", "from", "mahasiswa", "where", "prodi", "'informatika'", "ipk", ">", "3", "order by", "desc"],
        explanation: "Gunakan WHERE prodi = 'Informatika' AND ipk > 3.00 ORDER BY ipk DESC;"
      },
      {
        id: 2,
        type: "sql",
        text: "Dari tabel <code>produk</code>, tampilkan <code>nama_produk</code> dan <code>harga</code> untuk produk yang harganya lebih dari <code>1000000</code>, urutkan dari harga termurah.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT nama_produk, harga FROM produk WHERE harga > 1000000 ORDER BY harga ASC;",
        requiredTokens: ["select", "nama_produk", "harga", "from", "produk", "where", "harga", ">", "1000000", "order by", "harga"],
        explanation: "Gunakan WHERE harga > 1000000 ORDER BY harga ASC;"
      },
      {
        id: 3,
        type: "sql",
        text: "Dari tabel <code>data_venue</code>, tampilkan <code>Nama_venue</code>, <code>Lokasi</code>, dan <code>Kapasitas_max</code> untuk venue dengan kapasitas minimal <code>200</code> orang, urutkan dari kapasitas terbesar.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT Nama_venue, Lokasi, Kapasitas_max FROM data_venue WHERE Kapasitas_max >= 200 ORDER BY Kapasitas_max DESC;",
        requiredTokens: ["select", "nama_venue", "lokasi", "kapasitas_max", "from", "data_venue", "where", "kapasitas_max", ">=", "200", "order by", "desc"],
        explanation: "Minimal 200 berarti >= 200, urutkan terbesar dengan ORDER BY Kapasitas_max DESC;"
      },
      {
        id: 4,
        type: "sql",
        text: "Dari tabel <code>booking_order</code>, tampilkan <code>Booking_id</code>, <code>Status_Booking</code>, dan <code>Sisa_pembayaran</code> untuk pesanan yang statusnya selain <code>'Confirmed'</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT Booking_id, Status_Booking, Sisa_pembayaran FROM booking_order WHERE Status_Booking <> 'Confirmed';",
        requiredTokens: ["select", "booking_id", "status_booking", "sisa_pembayaran", "from", "booking_order", "where", "status_booking", "'confirmed'"],
        explanation: "Selain 'Confirmed' bisa ditulis Status_Booking <> 'Confirmed', != 'Confirmed', atau NOT Status_Booking = 'Confirmed'."
      },
      {
        id: 5,
        type: "sql",
        text: "Bagian akademik ingin melihat <code>nama</code>, <code>semester</code>, dan <code>ipk</code> dari tabel <code>mahasiswa</code> yang berada di <code>semester</code> <code>2</code> atau <code>4</code> serta memiliki <code>ipk</code> di atas <code>3.00</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT nama, semester, ipk FROM mahasiswa WHERE (semester = 2 OR semester = 4) AND ipk > 3.00;",
        requiredTokens: ["select", "nama", "semester", "ipk", "from", "mahasiswa", "where", "(", "semester", "2", "4", ")", "ipk", "3"],
        explanation: "Gunakan tanda kurung pada (semester = 2 OR semester = 4) sebelum digabung AND ipk > 3.00."
      },
      {
        id: 6,
        type: "sql",
        text: "Dari tabel <code>data_event</code>, tampilkan <code>Nama_event</code>, <code>Jenis_event</code>, dan <code>Jumlah_peserta</code> untuk acara berjenis <code>'Seminar'</code> atau <code>'Wedding'</code> dengan jumlah peserta minimal <code>100</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT Nama_event, Jenis_event, Jumlah_peserta FROM data_event WHERE (Jenis_event = 'Seminar' OR Jenis_event = 'Wedding') AND Jumlah_peserta >= 100;",
        requiredTokens: ["select", "nama_event", "jenis_event", "jumlah_peserta", "from", "data_event", "where", "jenis_event", "'seminar'", "'wedding'", "jumlah_peserta", ">=", "100"],
        explanation: "Gunakan (Jenis_event = 'Seminar' OR Jenis_event = 'Wedding') AND Jumlah_peserta >= 100;"
      },
      {
        id: 7,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, tampilkan <code>id_transaksi</code>, <code>tanggal</code>, dan <code>total_harga</code> untuk transaksi dengan <code>jumlah</code> barang minimal <code>5</code> dan total harga maksimal <code>2000000</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT id_transaksi, tanggal, total_harga FROM transaksi WHERE jumlah >= 5 AND total_harga <= 2000000;",
        requiredTokens: ["select", "id_transaksi", "tanggal", "total_harga", "from", "transaksi", "where", "jumlah", ">=", "5", "total_harga", "<=", "2000000"],
        explanation: "Minimal 5 (>= 5) dan maksimal 2000000 (<= 2000000) digabung dengan AND."
      },
      {
        id: 8,
        type: "sql",
        text: "Dari tabel <code>data_klien</code>, tampilkan <code>Nama_organisasi_klien</code>, <code>Nama_pic</code>, dan <code>Kota</code> bagi klien berkategori <code>'Corporate'</code> atau <code>'Education'</code> yang tidak berasal dari kota <code>'Jakarta'</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT Nama_organisasi_klien, Nama_pic, Kota FROM data_klien WHERE (Kategori_klien = 'Corporate' OR Kategori_klien = 'Education') AND Kota <> 'Jakarta';",
        requiredTokens: ["select", "nama_organisasi_klien", "nama_pic", "kota", "from", "data_klien", "where", "kategori_klien", "'corporate'", "'education'", "kota", "'jakarta'"],
        explanation: "Gabungkan kategori dengan kurung lalu tambahkan AND Kota <> 'Jakarta'."
      },
      {
        id: 9,
        type: "sql",
        text: "Dari tabel <code>mahasiswa</code>, tampilkan <code>nim</code>, <code>nama</code>, dan <code>prodi</code> untuk mahasiswa yang berada di <code>semester</code> <code>4</code> atau <code>6</code>, tetapi tidak berasal dari prodi <code>'Manajemen'</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT nim, nama, prodi FROM mahasiswa WHERE (semester = 4 OR semester = 6) AND prodi <> 'Manajemen';",
        requiredTokens: ["select", "nim", "nama", "prodi", "from", "mahasiswa", "where", "(", "semester", "4", "6", ")", "prodi", "'manajemen'"],
        explanation: "Gunakan (semester = 4 OR semester = 6) AND prodi <> 'Manajemen'."
      },
      {
        id: 10,
        type: "sql",
        text: "Dari tabel <code>produk</code>, tampilkan <code>nama_produk</code> dan <code>harga</code> untuk produk pada <code>id_kategori</code> <code>1</code> atau <code>4</code> yang harganya di bawah <code>3000000</code>, urutkan dari yang termahal.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT nama_produk, harga FROM produk WHERE (id_kategori = 1 OR id_kategori = 4) AND harga < 3000000 ORDER BY harga DESC;",
        requiredTokens: ["select", "nama_produk", "harga", "from", "produk", "where", "id_kategori", "1", "4", "harga", "<", "3000000", "order by", "desc"],
        explanation: "Gunakan (id_kategori = 1 OR id_kategori = 4) AND harga < 3000000 ORDER BY harga DESC;"
      }
    ]
  },
  {
    id: "kuis-p5-like-in-between",
    title: "Kuis 2 (Praktikum 5): Pencarian Pola, Rentang & Daftar",
    course: "Basis Data",
    durationMinutes: 25,
    badge: "Praktikum 5 • 10 Soal",
    description: "10 soal full query SQL untuk pencarian pola teks, rentang nilai, daftar pilihan, nilai unik, dan pembatasan baris tanpa bocoran fungsi.",
    questions: [
      {
        id: 1,
        type: "sql",
        text: "Dari tabel <code>data_klien</code>, tampilkan daftar <code>Kota</code> asal klien tanpa ada nama kota yang muncul lebih dari satu kali.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT DISTINCT Kota FROM data_klien;",
        requiredTokens: ["select", "distinct", "kota", "from", "data_klien"],
        explanation: "Gunakan DISTINCT untuk menghilangkan baris duplikat."
      },
      {
        id: 2,
        type: "sql",
        text: "Dari tabel <code>mahasiswa</code>, tampilkan <code>nim</code> dan <code>nama</code> bagi mahasiswa yang namanya terdiri dari <strong>tepat 3 huruf</strong> dan berawalan huruf <code>E</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT nim, nama FROM mahasiswa WHERE nama LIKE 'E__';",
        requiredTokens: ["select", "nim", "nama", "from", "mahasiswa", "where", "nama", "like", "'e__'"],
        explanation: "Gunakan LIKE 'E__' (dua tanda garis bawah mewakili tepat dua huruf setelah E)."
      },
      {
        id: 3,
        type: "sql",
        text: "Dari tabel <code>data_venue</code>, tampilkan <code>Nama_venue</code>, <code>Jenis_venue</code>, dan <code>Harga_sewa</code> untuk venue yang namanya mengandung kata <code>'Ballroom'</code>, urutkan dari harga termurah.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT Nama_venue, Jenis_venue, Harga_sewa FROM data_venue WHERE Nama_venue LIKE '%Ballroom%' ORDER BY Harga_sewa ASC;",
        requiredTokens: ["select", "nama_venue", "jenis_venue", "harga_sewa", "from", "data_venue", "where", "nama_venue", "like", "'%ballroom%'", "order by", "harga_sewa"],
        explanation: "Gunakan LIKE '%Ballroom%' dan ORDER BY Harga_sewa ASC."
      },
      {
        id: 4,
        type: "sql",
        text: "Dari tabel <code>produk</code>, tampilkan <code>nama_produk</code> dan <code>harga</code> untuk barang yang harganya berada pada kisaran <code>150000</code> hingga <code>1500000</code>, urutkan dari harga tertinggi.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT nama_produk, harga FROM produk WHERE harga BETWEEN 150000 AND 1500000 ORDER BY harga DESC;",
        requiredTokens: ["select", "nama_produk", "harga", "from", "produk", "where", "harga", "between", "150000", "and", "1500000", "order by", "desc"],
        explanation: "Rentang inklusif menggunakan BETWEEN 150000 AND 1500000 lalu ORDER BY harga DESC."
      },
      {
        id: 5,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, tampilkan <code>id_transaksi</code>, <code>jumlah</code>, dan <code>total_harga</code> untuk pembelian dengan <code>jumlah</code> antara <code>2</code> sampai <code>5</code> unit, ambil hanya <code>3</code> data teratas.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT id_transaksi, jumlah, total_harga FROM transaksi WHERE jumlah BETWEEN 2 AND 5 LIMIT 3;",
        requiredTokens: ["select", "id_transaksi", "jumlah", "total_harga", "from", "transaksi", "where", "jumlah", "between", "2", "and", "5", "limit", "3"],
        explanation: "Gunakan BETWEEN 2 AND 5 serta LIMIT 3."
      },
      {
        id: 6,
        type: "sql",
        text: "Dari tabel <code>data_klien</code>, tampilkan <code>Nama_organisasi_klien</code>, <code>Nama_pic</code>, dan <code>Kota</code> untuk klien yang berdomisili di <code>'Jakarta'</code> atau <code>'Bandung'</code> secara ringkas dalam satu daftar kondisi.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT Nama_organisasi_klien, Nama_pic, Kota FROM data_klien WHERE Kota IN ('Jakarta', 'Bandung');",
        requiredTokens: ["select", "nama_organisasi_klien", "nama_pic", "kota", "from", "data_klien", "where", "kota", "in", "'jakarta'", "'bandung'"],
        explanation: "Gunakan operator IN ('Jakarta', 'Bandung')."
      },
      {
        id: 7,
        type: "sql",
        text: "Dari tabel <code>produk</code>, tampilkan <code>id_produk</code>, <code>nama_produk</code>, dan <code>harga</code> untuk barang yang namanya diawali huruf <code>'K'</code> dan berharga di atas <code>100000</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT id_produk, nama_produk, harga FROM produk WHERE nama_produk LIKE 'K%' AND harga > 100000;",
        requiredTokens: ["select", "id_produk", "nama_produk", "harga", "from", "produk", "where", "nama_produk", "like", "'k%'", "harga", ">", "100000"],
        explanation: "Gabungkan LIKE 'K%' dan harga > 100000."
      },
      {
        id: 8,
        type: "sql",
        text: "Dari tabel <code>mahasiswa</code>, tampilkan <code>nim</code>, <code>nama</code>, dan <code>ipk</code> bagi mahasiswa dengan <code>ipk</code> di rentang <code>3.20</code> sampai <code>3.80</code>, urutkan berdasarkan <code>nama</code> sesuai abjad.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT nim, nama, ipk FROM mahasiswa WHERE ipk BETWEEN 3.20 AND 3.80 ORDER BY nama ASC;",
        requiredTokens: ["select", "nim", "nama", "ipk", "from", "mahasiswa", "where", "ipk", "between", "3.2", "and", "3.8", "order by", "nama"],
        explanation: "Gunakan BETWEEN 3.20 AND 3.80 dan ORDER BY nama ASC."
      },
      {
        id: 9,
        type: "sql",
        text: "Dari tabel <code>data_event</code>, tampilkan <code>Nama_event</code>, <code>Jenis_event</code>, dan <code>Tanggal_event</code> khusus untuk jenis acara <code>'Seminar'</code> atau <code>'Gala Dinner'</code> yang pesertanya lebih dari <code>50</code> orang.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT Nama_event, Jenis_event, Tanggal_event FROM data_event WHERE Jenis_event IN ('Seminar', 'Gala Dinner') AND Jumlah_peserta > 50;",
        requiredTokens: ["select", "nama_event", "jenis_event", "tanggal_event", "from", "data_event", "where", "jenis_event", "in", "'seminar'", "'gala dinner'", "jumlah_peserta", ">", "50"],
        explanation: "Gunakan IN ('Seminar', 'Gala Dinner') AND Jumlah_peserta > 50."
      },
      {
        id: 10,
        type: "sql",
        text: "Dari tabel <code>booking_order</code>, tampilkan <code>Booking_id</code>, <code>Status_Booking</code>, dan <code>Sisa_pembayaran</code> untuk pesanan yang statusnya termasuk dalam daftar <code>'Pending'</code> atau <code>'Tentative'</code>, urutkan dari sisa pembayaran terbesar.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT Booking_id, Status_Booking, Sisa_pembayaran FROM booking_order WHERE Status_Booking IN ('Pending', 'Tentative') ORDER BY Sisa_pembayaran DESC;",
        requiredTokens: ["select", "booking_id", "status_booking", "sisa_pembayaran", "from", "booking_order", "where", "status_booking", "in", "'pending'", "'tentative'", "order by", "desc"],
        explanation: "Gunakan IN ('Pending', 'Tentative') ORDER BY Sisa_pembayaran DESC."
      }
    ]
  },
  {
    id: "kuis-p6-join-orderby",
    title: "Kuis 3 (Praktikum 6): Penggabungan Tabel & Pengurutan",
    course: "Basis Data",
    durationMinutes: 30,
    badge: "Praktikum 6 • 10 Soal",
    description: "10 soal full query SQL Praktikum 6: penggabungan 2 tabel, pengurutan multi-kolom, dan pengelompokan sederhana tanpa bocoran sintaks.",
    questions: [
      {
        id: 1,
        type: "sql",
        text: "Dari tabel <code>mahasiswa</code>, tampilkan <code>id_prodi</code>, <code>nama</code>, dan <code>ipk</code>, diurutkan berdasarkan <code>id_prodi</code> menaik terlebih dahulu lalu <code>nama</code> menurun di tiap prodinya.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT id_prodi, nama, ipk FROM mahasiswa ORDER BY id_prodi ASC, nama DESC;",
        requiredTokens: ["select", "id_prodi", "nama", "ipk", "from", "mahasiswa", "order by", "id_prodi", "asc", "nama", "desc"],
        explanation: "Gunakan ORDER BY id_prodi ASC, nama DESC;"
      },
      {
        id: 2,
        type: "sql",
        text: "Gabungkan tabel <code>prodi</code> dan <code>mahasiswa</code> (berdasarkan <code>id_prodi</code>) untuk menampilkan <code>prodi.nama_prodi</code> dan <code>mahasiswa.nama</code>, pastikan seluruh program studi tetap muncul meskipun belum memiliki mahasiswa.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT prodi.nama_prodi, mahasiswa.nama FROM prodi LEFT JOIN mahasiswa ON prodi.id_prodi = mahasiswa.id_prodi;",
        requiredTokens: ["select", "nama_prodi", "nama", "from", "prodi", "left join", "mahasiswa", "on", "id_prodi"],
        explanation: "Gunakan LEFT JOIN dari prodi ke mahasiswa agar prodi tanpa pasangan tetap tampil."
      },
      {
        id: 3,
        type: "sql",
        text: "Dari tabel <code>data_venue</code>, tampilkan <code>Nama_venue</code>, <code>Jenis_venue</code>, dan <code>Harga_sewa</code>, urutkan dari biaya sewa termurah hingga termahal.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT Nama_venue, Jenis_venue, Harga_sewa FROM data_venue ORDER BY Harga_sewa ASC;",
        requiredTokens: ["select", "nama_venue", "jenis_venue", "harga_sewa", "from", "data_venue", "order by", "harga_sewa"],
        explanation: "Gunakan ORDER BY Harga_sewa ASC;"
      },
      {
        id: 4,
        type: "sql",
        text: "Hubungkan tabel <code>data_event</code> dan <code>data_venue</code> (melalui <code>Venue_id</code>) untuk menampilkan <code>data_event.Event_id</code>, <code>data_event.Nama_event</code>, dan <code>data_venue.Nama_venue</code> khusus yang saling berpasangan.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT data_event.Event_id, data_event.Nama_event, data_venue.Nama_venue FROM data_event INNER JOIN data_venue ON data_event.Venue_id = data_venue.Venue_id;",
        requiredTokens: ["select", "event_id", "nama_event", "nama_venue", "from", "data_event", "join", "data_venue", "on", "venue_id"],
        explanation: "Gunakan INNER JOIN (atau JOIN) dengan ON data_event.Venue_id = data_venue.Venue_id."
      },
      {
        id: 5,
        type: "sql",
        text: "Dari tabel <code>booking_order</code>, tampilkan setiap <code>Status_Booking</code> beserta jumlah pesanannya (beri nama kolom <code>total_booking</code>).",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT Status_Booking, COUNT(*) AS total_booking FROM booking_order GROUP BY Status_Booking;",
        requiredTokens: ["select", "status_booking", "count(*)", "from", "booking_order", "group by", "status_booking"],
        explanation: "Gunakan COUNT(*) dan GROUP BY Status_Booking."
      },
      {
        id: 6,
        type: "sql",
        text: "Dari tabel <code>data_event</code>, tampilkan <code>Nama_event</code>, <code>Jenis_event</code>, dan <code>Jumlah_peserta</code> untuk event yang pesertanya <code>>= 100</code>, urutkan dari jumlah peserta terbanyak.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT Nama_event, Jenis_event, Jumlah_peserta FROM data_event WHERE Jumlah_peserta >= 100 ORDER BY Jumlah_peserta DESC;",
        requiredTokens: ["select", "nama_event", "jenis_event", "jumlah_peserta", "from", "data_event", "where", "jumlah_peserta", ">=", "100", "order by", "desc"],
        explanation: "Filter WHERE Jumlah_peserta >= 100 lalu ORDER BY Jumlah_peserta DESC."
      },
      {
        id: 7,
        type: "sql",
        text: "Tampilkan seluruh <code>data_venue.Nama_venue</code> beserta <code>data_event.Nama_event</code> yang memakainya (hubungkan lewat <code>Venue_id</code>); venue yang belum pernah dipakai harus tetap tampil.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT data_venue.Nama_venue, data_event.Nama_event FROM data_venue LEFT JOIN data_event ON data_venue.Venue_id = data_event.Venue_id;",
        requiredTokens: ["select", "nama_venue", "nama_event", "from", "data_venue", "left join", "data_event", "on", "venue_id"],
        explanation: "Gunakan LEFT JOIN dari data_venue ke data_event."
      },
      {
        id: 8,
        type: "sql",
        text: "Gabungkan <code>data_event</code> dan <code>data_klien</code> (lewat <code>Klien_id</code>) untuk menampilkan <code>data_event.Nama_event</code>, <code>data_klien.Nama_organisasi_klien</code>, dan <code>data_klien.Kota</code> khusus klien berkategori <code>'Corporate'</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT data_event.Nama_event, data_klien.Nama_organisasi_klien, data_klien.Kota FROM data_event INNER JOIN data_klien ON data_event.Klien_id = data_klien.Klien_id WHERE data_klien.Kategori_klien = 'Corporate';",
        requiredTokens: ["select", "nama_event", "nama_organisasi_klien", "kota", "from", "data_event", "join", "data_klien", "on", "klien_id", "where", "'corporate'"],
        explanation: "Gabungkan data_event dan data_klien lalu saring WHERE data_klien.Kategori_klien = 'Corporate'."
      },
      {
        id: 9,
        type: "sql",
        text: "Dari tabel <code>data_event</code>, tampilkan setiap <code>Jenis_event</code> dan banyaknya acara (beri alias <code>Jumlah_Event</code>), urutkan dari jenis acara yang paling banyak.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT Jenis_event, COUNT(*) AS Jumlah_Event FROM data_event GROUP BY Jenis_event ORDER BY Jumlah_Event DESC;",
        requiredTokens: ["select", "jenis_event", "count(*)", "from", "data_event", "group by", "jenis_event", "order by", "desc"],
        explanation: "Gunakan COUNT(*) AS Jumlah_Event, GROUP BY Jenis_event, dan ORDER BY Jumlah_Event DESC."
      },
      {
        id: 10,
        type: "sql",
        text: "Gabungkan <code>data_event</code> dan <code>booking_order</code> (lewat <code>Event_id</code>) untuk menampilkan <code>data_event.Nama_event</code>, <code>booking_order.Status_Booking</code>, dan <code>booking_order.Sisa_pembayaran</code> bagi pesanan yang masih belum lunas (<code>Sisa_pembayaran > 0</code>), urutkan dari tagihan terbesar.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT data_event.Nama_event, booking_order.Status_Booking, booking_order.Sisa_pembayaran FROM data_event INNER JOIN booking_order ON data_event.Event_id = booking_order.Event_id WHERE booking_order.Sisa_pembayaran > 0 ORDER BY booking_order.Sisa_pembayaran DESC;",
        requiredTokens: ["select", "nama_event", "status_booking", "sisa_pembayaran", "from", "data_event", "join", "booking_order", "on", "event_id", "where", "sisa_pembayaran", ">", "0", "order by", "desc"],
        explanation: "Gabungkan data_event dan booking_order, saring Sisa_pembayaran > 0, lalu urutkan DESC."
      }
    ]
  },
  {
    id: "kuis-p7-aggregate",
    title: "Kuis 4 (Praktikum 7): Perhitungan Agregat Laporan",
    course: "Basis Data",
    durationMinutes: 25,
    badge: "Praktikum 7 • 10 Soal",
    description: "10 soal full query SQL Praktikum 7 untuk menghitung total, rata-rata, jumlah data, nilai unik, dan ekstrem tanpa bocoran nama fungsi.",
    questions: [
      {
        id: 1,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, hitung banyaknya seluruh transaksi yang tercatat (beri alias <code>jumlah_transaksi</code>).",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT COUNT(*) AS jumlah_transaksi FROM transaksi;",
        requiredTokens: ["select", "count(*)", "from", "transaksi"],
        explanation: "Menghitung jumlah baris menggunakan COUNT(*)."
      },
      {
        id: 2,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, hitung total nilai penjualan (dari <code>total_harga</code>, alias <code>total_penjualan</code>) khusus untuk transaksi bernilai di atas <code>1000000</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT SUM(total_harga) AS total_penjualan FROM transaksi WHERE total_harga > 1000000;",
        requiredTokens: ["select", "sum(", "total_harga", "from", "transaksi", "where", "total_harga", ">", "1000000"],
        explanation: "Menjumlahkan kolom angka menggunakan SUM(total_harga) dengan syarat WHERE total_harga > 1000000."
      },
      {
        id: 3,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, hitung keseluruhan pendapatan dari kolom <code>total_harga</code> dan beri nama kolom hasil <code>total_pendapatan</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT SUM(total_harga) AS total_pendapatan FROM transaksi;",
        requiredTokens: ["select", "sum(", "total_harga", "as", "total_pendapatan", "from", "transaksi"],
        explanation: "Gunakan SUM(total_harga) AS total_pendapatan FROM transaksi;"
      },
      {
        id: 4,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, hitung nilai rata-rata <code>total_harga</code> khusus transaksi yang nominalnya di atas <code>1000000</code> (alias <code>rata_rata</code>).",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT AVG(total_harga) AS rata_rata FROM transaksi WHERE total_harga > 1000000;",
        requiredTokens: ["select", "avg(", "total_harga", "from", "transaksi", "where", "total_harga", ">", "1000000"],
        explanation: "Menghitung rata-rata menggunakan AVG(total_harga)."
      },
      {
        id: 5,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, hitung total keseluruhan unit barang yang laku terjual dari kolom <code>jumlah</code> (alias <code>total_barang</code>).",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT SUM(jumlah) AS total_barang FROM transaksi;",
        requiredTokens: ["select", "sum(", "jumlah", "from", "transaksi"],
        explanation: "Gunakan SUM(jumlah) untuk menjumlahkan seluruh unit barang."
      },
      {
        id: 6,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, hitung ada berapa jenis <code>id_produk</code> berbeda yang pernah dibeli pelanggan (alias <code>produk_berbeda</code>).",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT COUNT(DISTINCT id_produk) AS produk_berbeda FROM transaksi;",
        requiredTokens: ["select", "count(", "distinct", "id_produk", "from", "transaksi"],
        explanation: "Menghitung jumlah nilai unik memakai COUNT(DISTINCT id_produk)."
      },
      {
        id: 7,
        type: "sql",
        text: "Dari tabel <code>mahasiswa</code>, tampilkan nilai <code>ipk</code> paling tinggi (alias <code>ipk_tertinggi</code>) dan paling rendah (alias <code>ipk_terendah</code>).",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT MAX(ipk) AS ipk_tertinggi, MIN(ipk) AS ipk_terendah FROM mahasiswa;",
        requiredTokens: ["select", "max(", "ipk", "min(", "ipk", "from", "mahasiswa"],
        explanation: "Gunakan MAX(ipk) dan MIN(ipk)."
      },
      {
        id: 8,
        type: "sql",
        text: "Dari tabel <code>booking_order</code>, hitung total <code>Total_biaya_venue</code> (alias <code>total_confirmed</code>) khusus untuk pesanan yang statusnya <code>'Confirmed'</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT SUM(Total_biaya_venue) AS total_confirmed FROM booking_order WHERE Status_Booking = 'Confirmed';",
        requiredTokens: ["select", "sum(", "total_biaya_venue", "from", "booking_order", "where", "status_booking", "'confirmed'"],
        explanation: "Filter WHERE Status_Booking = 'Confirmed' sebelum dijumlahkan dengan SUM()."
      },
      {
        id: 9,
        type: "sql",
        text: "Dari tabel <code>produk</code>, hitung rata-rata <code>harga</code> produk (alias <code>rata_harga</code>) khusus untuk <code>id_kategori = 1</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT AVG(harga) AS rata_harga FROM produk WHERE id_kategori = 1;",
        requiredTokens: ["select", "avg(", "harga", "from", "produk", "where", "id_kategori", "1"],
        explanation: "Gunakan AVG(harga) dengan WHERE id_kategori = 1."
      },
      {
        id: 10,
        type: "sql",
        text: "Dari tabel <code>booking_order</code>, hitung total seluruh <code>Sisa_pembayaran</code> (alias <code>total_tagihan</code>) dari pesanan yang masih memiliki tunggakan (<code>Sisa_pembayaran > 0</code>).",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT SUM(Sisa_pembayaran) AS total_tagihan FROM booking_order WHERE Sisa_pembayaran > 0;",
        requiredTokens: ["select", "sum(", "sisa_pembayaran", "from", "booking_order", "where", "sisa_pembayaran", ">", "0"],
        explanation: "Gunakan SUM(Sisa_pembayaran) WHERE Sisa_pembayaran > 0;"
      }
    ]
  },
  {
    id: "kuis-p7-groupby-having",
    title: "Kuis 5 (Praktikum 7): Pengelompokan & Penyaringan Kelompok",
    course: "Basis Data",
    durationMinutes: 30,
    badge: "Praktikum 7 • 10 Soal",
    description: "10 soal full query SQL untuk mengelompokkan data dan menyaring hasil agregat tanpa bocoran klausa.",
    questions: [
      {
        id: 1,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, tampilkan setiap <code>id_produk</code> beserta rata-rata nilai transaksinya dari kolom <code>total_harga</code> (alias <code>rata_rata</code>), urutkan dari rata-rata tertinggi.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT id_produk, AVG(total_harga) AS rata_rata FROM transaksi GROUP BY id_produk ORDER BY rata_rata DESC;",
        requiredTokens: ["select", "id_produk", "avg(", "total_harga", "from", "transaksi", "group by", "id_produk", "order by", "desc"],
        explanation: "Gunakan AVG(total_harga), GROUP BY id_produk, dan ORDER BY rata_rata DESC."
      },
      {
        id: 2,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, tampilkan <code>id_produk</code> dan banyaknya transaksi (alias <code>jumlah_transaksi</code>) khusus untuk produk yang terjual lebih dari <code>1</code> kali transaksi.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT id_produk, COUNT(*) AS jumlah_transaksi FROM transaksi GROUP BY id_produk HAVING COUNT(*) > 1;",
        requiredTokens: ["select", "id_produk", "count(*)", "from", "transaksi", "group by", "id_produk", "having", "count(*)", "1"],
        explanation: "Menyaring hasil jumlah kelompok memakai HAVING COUNT(*) > 1."
      },
      {
        id: 3,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, tampilkan setiap <code>id_produk</code> beserta total omzetnya dari <code>total_harga</code> (alias <code>total_penjualan</code>), urutkan dari omzet terbesar.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT id_produk, SUM(total_harga) AS total_penjualan FROM transaksi GROUP BY id_produk ORDER BY total_penjualan DESC;",
        requiredTokens: ["select", "id_produk", "sum(", "total_harga", "from", "transaksi", "group by", "id_produk", "order by", "desc"],
        explanation: "Gunakan SUM(total_harga), GROUP BY id_produk, dan ORDER BY total_penjualan DESC."
      },
      {
        id: 4,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, tampilkan <code>id_produk</code> dan total penjualannya (dari <code>total_harga</code>, alias <code>total_penjualan</code>) hanya untuk produk dengan total penjualan di atas <code>1000000</code>, urutkan dari terbesar ke terkecil.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT id_produk, SUM(total_harga) AS total_penjualan FROM transaksi GROUP BY id_produk HAVING SUM(total_harga) > 1000000 ORDER BY total_penjualan DESC;",
        requiredTokens: ["select", "id_produk", "sum(", "total_harga", "from", "transaksi", "group by", "id_produk", "having", "1000000", "order by", "desc"],
        explanation: "Gunakan GROUP BY id_produk, HAVING SUM(total_harga) > 1000000, dan ORDER BY total_penjualan DESC."
      },
      {
        id: 5,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, tampilkan laporan omzet harian berupa <code>tanggal</code> dan total penjualan dari <code>total_harga</code> (alias <code>total_penjualan</code>) per tanggalnya, urutkan dari tanggal paling awal.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT tanggal, SUM(total_harga) AS total_penjualan FROM transaksi GROUP BY tanggal ORDER BY tanggal ASC;",
        requiredTokens: ["select", "tanggal", "sum(", "total_harga", "from", "transaksi", "group by", "tanggal", "order by", "tanggal"],
        explanation: "Kelompokkan berdasarkan tanggal dengan GROUP BY tanggal lalu ORDER BY tanggal ASC."
      },
      {
        id: 6,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, tampilkan <code>id_produk</code> yang total penjualannya lebih dari <code>1000000</code> <strong>dan</strong> jumlah transaksinya lebih dari <code>1</code> kali.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT id_produk, COUNT(*) AS jumlah_transaksi, SUM(total_harga) AS total_penjualan FROM transaksi GROUP BY id_produk HAVING SUM(total_harga) > 1000000 AND COUNT(*) > 1;",
        requiredTokens: ["select", "id_produk", "from", "transaksi", "group by", "id_produk", "having", "sum(", "1000000", "and", "count(", "1"],
        explanation: "Gabungkan kedua syarat agregat di dalam HAVING menggunakan AND."
      },
      {
        id: 7,
        type: "sql",
        text: "Dari tabel <code>mahasiswa</code>, tampilkan <code>prodi</code> dan rata-rata <code>ipk</code>-nya (alias <code>rata_ipk</code>) khusus untuk program studi yang rata-rata IPK-nya di atas <code>3.30</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT prodi, AVG(ipk) AS rata_ipk FROM mahasiswa GROUP BY prodi HAVING AVG(ipk) > 3.30;",
        requiredTokens: ["select", "prodi", "avg(", "ipk", "from", "mahasiswa", "group by", "prodi", "having", "3.3"],
        explanation: "Gunakan GROUP BY prodi HAVING AVG(ipk) > 3.30;"
      },
      {
        id: 8,
        type: "sql",
        text: "Dari tabel <code>produk</code>, tampilkan setiap <code>id_kategori</code> dan banyaknya jenis produk (alias <code>jumlah_produk</code>), urutkan dari kategori dengan produk terbanyak.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT id_kategori, COUNT(*) AS jumlah_produk FROM produk GROUP BY id_kategori ORDER BY jumlah_produk DESC;",
        requiredTokens: ["select", "id_kategori", "count(*)", "from", "produk", "group by", "id_kategori", "order by", "desc"],
        explanation: "Gunakan COUNT(*), GROUP BY id_kategori, dan ORDER BY jumlah_produk DESC."
      },
      {
        id: 9,
        type: "sql",
        text: "Dari tabel <code>data_klien</code>, tampilkan nama <code>Kota</code> beserta jumlah kliennya (alias <code>jumlah_klien</code>) khusus untuk kota yang memiliki lebih dari <code>1</code> klien.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT Kota, COUNT(*) AS jumlah_klien FROM data_klien GROUP BY Kota HAVING COUNT(*) > 1;",
        requiredTokens: ["select", "kota", "count(*)", "from", "data_klien", "group by", "kota", "having", "count(*)", "1"],
        explanation: "Gunakan GROUP BY Kota HAVING COUNT(*) > 1;"
      },
      {
        id: 10,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, tampilkan <code>id_produk</code> dan total unit terjual dari kolom <code>jumlah</code> (alias <code>total_terjual</code>) hanya bagi produk yang laku lebih dari <code>5</code> unit, urutkan dari yang paling laris.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT id_produk, SUM(jumlah) AS total_terjual FROM transaksi GROUP BY id_produk HAVING SUM(jumlah) > 5 ORDER BY total_terjual DESC;",
        requiredTokens: ["select", "id_produk", "sum(", "jumlah", "from", "transaksi", "group by", "id_produk", "having", "sum(", "5", "order by", "desc"],
        explanation: "Gunakan GROUP BY id_produk HAVING SUM(jumlah) > 5 ORDER BY total_terjual DESC;"
      }
    ]
  },
  {
    id: "kuis-p7-join-laporan",
    title: "Kuis 6 (Praktikum 7): Laporan Analitik Multi-Tabel",
    course: "Basis Data",
    durationMinutes: 35,
    badge: "Praktikum 7 • 10 Soal",
    description: "10 soal full query SQL tingkat lanjut: menggabungkan 2–3 tabel, agregasi, pengelompokan, penyaringan kelompok, dan pengurutan.",
    questions: [
      {
        id: 1,
        type: "sql",
        text: "Dari tabel <code>transaksi</code> dan <code>produk</code> (hubungkan lewat <code>id_produk</code>), tampilkan <code>produk.nama_produk</code> dan total unit barang terjual dari <code>transaksi.jumlah</code> (alias <code>total_barang</code>) per produk, urutkan dari yang paling banyak terjual.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT produk.nama_produk, SUM(transaksi.jumlah) AS total_barang FROM transaksi JOIN produk ON transaksi.id_produk = produk.id_produk GROUP BY produk.id_produk, produk.nama_produk ORDER BY total_barang DESC;",
        requiredTokens: ["select", "nama_produk", "sum(", "jumlah", "from", "transaksi", "join", "produk", "on", "id_produk", "group by", "order by", "desc"],
        explanation: "Gabungkan transaksi dan produk, kelompokkan per produk, jumlahkan transaksi.jumlah, lalu urutkan DESC."
      },
      {
        id: 2,
        type: "sql",
        text: "Dari tabel <code>transaksi</code>, tampilkan <code>id_produk</code> dan total penjualannya dari <code>total_harga</code> (alias <code>total_penjualan</code>) khusus bagi produk yang total penjualannya berada di kisaran <code>1000000</code> sampai <code>5000000</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT id_produk, SUM(total_harga) AS total_penjualan FROM transaksi GROUP BY id_produk HAVING SUM(total_harga) BETWEEN 1000000 AND 5000000;",
        requiredTokens: ["select", "id_produk", "sum(", "total_harga", "from", "transaksi", "group by", "id_produk", "having", "between", "1000000", "and", "5000000"],
        explanation: "Saring hasil kelompok memakai HAVING SUM(total_harga) BETWEEN 1000000 AND 5000000;"
      },
      {
        id: 3,
        type: "sql",
        text: "Dari tabel <code>transaksi</code> dan <code>produk</code> (lewat <code>id_produk</code>), tampilkan <code>produk.nama_produk</code> dan total pendapatan dari <code>transaksi.total_harga</code> (alias <code>total_penjualan</code>) untuk setiap produk.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT produk.nama_produk, SUM(transaksi.total_harga) AS total_penjualan FROM transaksi JOIN produk ON transaksi.id_produk = produk.id_produk GROUP BY produk.id_produk, produk.nama_produk;",
        requiredTokens: ["select", "nama_produk", "sum(", "total_harga", "from", "transaksi", "join", "produk", "on", "id_produk", "group by"],
        explanation: "Gabungkan transaksi dan produk lalu GROUP BY produk.id_produk, produk.nama_produk."
      },
      {
        id: 4,
        type: "sql",
        text: "Dari tabel <code>transaksi</code> dan <code>produk</code> (lewat <code>id_produk</code>), tampilkan <code>produk.nama_produk</code> dan total penjualannya (alias <code>total_penjualan</code>) khusus untuk produk yang total penjualannya melampaui <code>2000000</code>, urutkan dari omzet tertinggi.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT produk.nama_produk, SUM(transaksi.total_harga) AS total_penjualan FROM transaksi JOIN produk ON transaksi.id_produk = produk.id_produk GROUP BY produk.id_produk, produk.nama_produk HAVING SUM(transaksi.total_harga) > 2000000 ORDER BY total_penjualan DESC;",
        requiredTokens: ["select", "nama_produk", "sum(", "total_harga", "from", "transaksi", "join", "produk", "on", "id_produk", "group by", "having", "2000000", "order by", "desc"],
        explanation: "Tambahkan HAVING SUM(transaksi.total_harga) > 2000000 ORDER BY total_penjualan DESC;"
      },
      {
        id: 5,
        type: "sql",
        text: "Hubungkan <code>transaksi</code>, <code>produk</code> (via <code>id_produk</code>), dan <code>kategori</code> (via <code>id_kategori</code>) untuk menampilkan <code>kategori.nama_kategori</code> serta total pendapatannya (alias <code>total_penjualan</code>) per kategori.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT kategori.nama_kategori, SUM(transaksi.total_harga) AS total_penjualan FROM transaksi JOIN produk ON transaksi.id_produk = produk.id_produk JOIN kategori ON produk.id_kategori = kategori.id_kategori GROUP BY kategori.id_kategori, kategori.nama_kategori;",
        requiredTokens: ["select", "nama_kategori", "sum(", "total_harga", "from", "transaksi", "join", "produk", "join", "kategori", "group by"],
        explanation: "Rangkai JOIN 3 tabel dari transaksi -> produk -> kategori lalu GROUP BY kategori."
      },
      {
        id: 6,
        type: "sql",
        text: "Hubungkan <code>transaksi</code>, <code>produk</code>, dan <code>kategori</code> untuk menampilkan <code>kategori.nama_kategori</code> dan banyaknya transaksi di tiap kategori (alias <code>jumlah_transaksi</code>), urutkan dari yang paling ramai.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT kategori.nama_kategori, COUNT(transaksi.id_transaksi) AS jumlah_transaksi FROM transaksi JOIN produk ON transaksi.id_produk = produk.id_produk JOIN kategori ON produk.id_kategori = kategori.id_kategori GROUP BY kategori.id_kategori, kategori.nama_kategori ORDER BY jumlah_transaksi DESC;",
        requiredTokens: ["select", "nama_kategori", "count(", "from", "transaksi", "join", "produk", "join", "kategori", "group by", "order by", "desc"],
        explanation: "Gunakan COUNT(transaksi.id_transaksi) pada JOIN 3 tabel lalu ORDER BY jumlah_transaksi DESC."
      },
      {
        id: 7,
        type: "sql",
        text: "Hubungkan <code>transaksi</code>, <code>produk</code>, dan <code>kategori</code> untuk menampilkan <code>kategori.nama_kategori</code> dan total penjualannya (alias <code>total_penjualan</code>) khusus bagi kategori yang omzetnya di atas <code>5000000</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT kategori.nama_kategori, SUM(transaksi.total_harga) AS total_penjualan FROM transaksi JOIN produk ON transaksi.id_produk = produk.id_produk JOIN kategori ON produk.id_kategori = kategori.id_kategori GROUP BY kategori.id_kategori, kategori.nama_kategori HAVING SUM(transaksi.total_harga) > 5000000;",
        requiredTokens: ["select", "nama_kategori", "sum(", "total_harga", "from", "transaksi", "join", "produk", "join", "kategori", "group by", "having", "5000000"],
        explanation: "Saring hasil agregat kategori dengan HAVING SUM(transaksi.total_harga) > 5000000;"
      },
      {
        id: 8,
        type: "sql",
        text: "Dari tabel <code>transaksi</code> dan <code>produk</code> (via <code>id_produk</code>), tampilkan <code>produk.nama_produk</code>, total barang terjual (alias <code>jumlah_terjual</code>), dan total pendapatannya (alias <code>total_pendapatan</code>) untuk setiap produk.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT produk.nama_produk, SUM(transaksi.jumlah) AS jumlah_terjual, SUM(transaksi.total_harga) AS total_pendapatan FROM transaksi JOIN produk ON transaksi.id_produk = produk.id_produk GROUP BY produk.id_produk, produk.nama_produk;",
        requiredTokens: ["select", "nama_produk", "sum(", "jumlah", "sum(", "total_harga", "from", "transaksi", "join", "produk", "group by"],
        explanation: "Gunakan dua fungsi SUM() sekaligus dalam satu query GROUP BY."
      },
      {
        id: 9,
        type: "sql",
        text: "Hubungkan <code>data_venue</code>, <code>data_event</code> (via <code>Venue_id</code>), dan <code>booking_order</code> (via <code>Event_id</code>) untuk menampilkan <code>data_venue.Nama_venue</code> beserta total biaya venunya (dari <code>Total_biaya_venue</code>, alias <code>Total_Biaya</code>), urutkan dari pendapatan venue tertinggi.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT data_venue.Nama_venue, SUM(booking_order.Total_biaya_venue) AS Total_Biaya FROM data_venue INNER JOIN data_event ON data_venue.Venue_id = data_event.Venue_id INNER JOIN booking_order ON data_event.Event_id = booking_order.Event_id GROUP BY data_venue.Venue_id, data_venue.Nama_venue ORDER BY Total_Biaya DESC;",
        requiredTokens: ["select", "nama_venue", "sum(", "total_biaya_venue", "from", "data_venue", "join", "data_event", "join", "booking_order", "group by", "order by", "desc"],
        explanation: "JOIN 3 tabel banquet + SUM(Total_biaya_venue) + GROUP BY + ORDER BY Total_Biaya DESC."
      },
      {
        id: 10,
        type: "sql",
        text: "Hubungkan <code>mahasiswa</code> dan <code>prodi</code> (via <code>id_prodi</code>) untuk menampilkan <code>prodi.nama_prodi</code> dan rata-rata <code>mahasiswa.ipk</code> (alias <code>rata_ipk</code>) khusus untuk prodi dengan rata-rata IPK di atas <code>3.20</code>, urutkan dari rata-rata tertinggi.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT prodi.nama_prodi, AVG(mahasiswa.ipk) AS rata_ipk FROM mahasiswa INNER JOIN prodi ON mahasiswa.id_prodi = prodi.id_prodi GROUP BY prodi.id_prodi, prodi.nama_prodi HAVING AVG(mahasiswa.ipk) > 3.20 ORDER BY rata_ipk DESC;",
        requiredTokens: ["select", "nama_prodi", "avg(", "ipk", "from", "mahasiswa", "join", "prodi", "on", "id_prodi", "group by", "having", "3.2", "order by", "desc"],
        explanation: "Gabungkan mahasiswa dan prodi, GROUP BY prodi, saring dengan HAVING AVG(mahasiswa.ipk) > 3.20, lalu ORDER BY rata_ipk DESC."
      }
    ]
  }
];
