window.KUISKU_QUIZZES = [
  {
    id: "kuis-p5-where-dasar",
    title: "Kuis 1 (Praktikum 5): WHERE, Perbandingan & Logika",
    course: "Basis Data",
    durationMinutes: 15,
    badge: "Praktikum 5",
    description: "Latihan soal Praktikum 5 pada tabel mahasiswa(nim, nama, prodi, semester, ipk) dengan operator perbandingan dan AND/OR/NOT.",
    questions: [
      {
        id: 1,
        type: "mcq",
        text: "Pada SQL, operator logika yang memiliki prioritas eksekusi lebih tinggi daripada <code>OR</code> sehingga perlu tanda kurung saat digabung adalah...",
        options: ["NOT", "AND", "LIKE", "IN"],
        answer: 1,
        explanation: "Sesuai catatan Praktikum 5: operator AND memiliki prioritas lebih tinggi daripada OR."
      },
      {
        id: 2,
        type: "mcq",
        text: "Query yang tepat untuk menampilkan mahasiswa yang TIDAK berada pada <code>semester = 2</code> adalah...",
        options: [
          "SELECT * FROM mahasiswa WHERE NOT semester = 2;",
          "SELECT * FROM mahasiswa WHERE semester != '2';",
          "SELECT * FROM mahasiswa HAVING semester <> 2;",
          "SELECT * FROM mahasiswa WHERE semester IS NOT 2;"
        ],
        answer: 0,
        explanation: "WHERE NOT semester = 2 (atau WHERE semester <> 2) membalikkan kondisi semester = 2."
      },
      {
        id: 3,
        type: "sql",
        text: "Tuliskan query untuk menampilkan semua kolom dari tabel <code>mahasiswa</code> yang memiliki <code>ipk</code> lebih dari <code>3.20</code>.",
        placeholder: "SELECT * FROM mahasiswa ...",
        sampleAnswer: "SELECT * FROM mahasiswa WHERE ipk > 3.20;",
        requiredTokens: ["select", "*", "from", "mahasiswa", "where", "ipk", ">", "3.2"],
        explanation: "Latihan Praktikum 5a: SELECT * FROM mahasiswa WHERE ipk > 3.20;"
      },
      {
        id: 4,
        type: "sql",
        text: "Tuliskan query untuk menampilkan <code>mahasiswa</code> dari prodi <code>'Informatika'</code> dengan <code>ipk >= 3.00</code> dan <code>semester = 2</code>.",
        placeholder: "SELECT * FROM mahasiswa WHERE ...",
        sampleAnswer: "SELECT * FROM mahasiswa WHERE prodi = 'Informatika' AND ipk >= 3.00 AND semester = 2;",
        requiredTokens: ["select", "*", "from", "mahasiswa", "where", "prodi", "'informatika'", "and", "ipk", ">=", "3", "semester", "2"],
        explanation: "Latihan Praktikum 5b: gabungkan seluruh syarat dengan operator AND."
      },
      {
        id: 5,
        type: "sql",
        text: "Latihan Dosen 5d: Tampilkan mahasiswa <code>semester = 2</code> atau <code>semester = 4</code> yang memiliki <code>ipk > 3.00</code> (gunakan tanda kurung pada OR).",
        placeholder: "SELECT * FROM mahasiswa WHERE (...)",
        sampleAnswer: "SELECT * FROM mahasiswa WHERE (semester = 2 OR semester = 4) AND ipk > 3.00;",
        requiredTokens: ["select", "*", "from", "mahasiswa", "where", "(", "semester = 2", "or", "semester = 4", ")", "and", "ipk > 3"],
        explanation: "Karena AND lebih kuat dari OR, kondisi (semester = 2 OR semester = 4) wajib dibungkus tanda kurung."
      },
      {
        id: 6,
        type: "sql",
        text: "Latihan Dosen 5d: Tampilkan mahasiswa yang berada di <code>semester = 4</code> atau <code>6</code>, tetapi bukan dari prodi <code>'Manajemen'</code>.",
        placeholder: "SELECT * FROM mahasiswa WHERE (...)",
        sampleAnswer: "SELECT * FROM mahasiswa WHERE (semester = 4 OR semester = 6) AND prodi <> 'Manajemen';",
        requiredTokens: ["select", "*", "from", "mahasiswa", "where", "(", "semester = 4", "or", "semester = 6", ")", "and", "prodi", "'manajemen'"],
        explanation: "Gunakan (semester = 4 OR semester = 6) AND prodi <> 'Manajemen' (atau != 'Manajemen')."
      }
    ]
  },
  {
    id: "kuis-p5-like-in-between",
    title: "Kuis 2 (Praktikum 5): LIKE, IN, BETWEEN & IS NULL",
    course: "Basis Data",
    durationMinutes: 15,
    badge: "Praktikum 5",
    description: "Latihan pencarian pola karakter (% dan _), operator IN, BETWEEN, IS NULL, serta kombinasi WHERE.",
    questions: [
      {
        id: 1,
        type: "mcq",
        text: "Pada operator <code>LIKE</code>, karakter wildcard yang mewakili <strong>tepat satu karakter</strong> (contoh: <code>'A__'</code> untuk nama 3 huruf diawali A) adalah...",
        options: ["%", "*", "_", "?"],
        answer: 2,
        explanation: "Wildcard _ mewakili tepat satu karakter, sedangkan % mewakili nol, satu, atau banyak karakter."
      },
      {
        id: 2,
        type: "mcq",
        text: "Query untuk menampilkan mahasiswa yang belum memiliki nilai <code>ipk</code> (bernilai NULL) adalah...",
        options: [
          "SELECT * FROM mahasiswa WHERE ipk = NULL;",
          "SELECT * FROM mahasiswa WHERE ipk IS NULL;",
          "SELECT * FROM mahasiswa WHERE ipk == 0;",
          "SELECT * FROM mahasiswa WHERE NOT ipk;"
        ],
        answer: 1,
        explanation: "Gunakan IS NULL (atau IS NOT NULL) untuk memeriksa nilai NULL."
      },
      {
        id: 3,
        type: "sql",
        text: "Tuliskan query untuk menampilkan <code>mahasiswa</code> yang namanya mengandung huruf <code>a</code> menggunakan <code>LIKE</code>.",
        placeholder: "SELECT * FROM mahasiswa WHERE ...",
        sampleAnswer: "SELECT * FROM mahasiswa WHERE nama LIKE '%a%';",
        requiredTokens: ["select", "*", "from", "mahasiswa", "where", "nama", "like", "'%a%'"],
        explanation: "Percobaan Praktikum 5: WHERE nama LIKE '%a%';"
      },
      {
        id: 4,
        type: "sql",
        text: "Tuliskan query untuk menampilkan <code>mahasiswa</code> dengan <code>ipk</code> antara <code>3.20</code> sampai <code>3.80</code> menggunakan <code>BETWEEN</code>.",
        placeholder: "SELECT * FROM mahasiswa WHERE ...",
        sampleAnswer: "SELECT * FROM mahasiswa WHERE ipk BETWEEN 3.20 AND 3.80;",
        requiredTokens: ["select", "*", "from", "mahasiswa", "where", "ipk", "between", "3.2", "and", "3.8"],
        explanation: "Latihan Praktikum 5c: WHERE ipk BETWEEN 3.20 AND 3.80;"
      },
      {
        id: 5,
        type: "sql",
        text: "Latihan Dosen 5c: Tampilkan mahasiswa yang namanya <strong>diakhiri huruf a</strong> menggunakan <code>LIKE</code>.",
        placeholder: "SELECT * FROM mahasiswa WHERE ...",
        sampleAnswer: "SELECT * FROM mahasiswa WHERE nama LIKE '%a';",
        requiredTokens: ["select", "*", "from", "mahasiswa", "where", "nama", "like", "'%a'"],
        explanation: "Wildcard % di depan ('%a') mencari teks yang diakhiri huruf a."
      },
      {
        id: 6,
        type: "sql",
        text: "Latihan Dosen 5c: Tampilkan mahasiswa dari prodi <code>'Informatika'</code> dan <code>'Manajemen'</code> menggunakan operator <code>IN</code>.",
        placeholder: "SELECT * FROM mahasiswa WHERE ...",
        sampleAnswer: "SELECT * FROM mahasiswa WHERE prodi IN ('Informatika', 'Manajemen');",
        requiredTokens: ["select", "*", "from", "mahasiswa", "where", "prodi", "in", "'informatika'", "'manajemen'"],
        explanation: "Gunakan WHERE prodi IN ('Informatika', 'Manajemen');"
      }
    ]
  },
  {
    id: "kuis-p6-join-orderby",
    title: "Kuis 3 (Praktikum 6): JOIN, ORDER BY & db_banquet_event",
    course: "Basis Data",
    durationMinutes: 25,
    badge: "Praktikum 6",
    description: "Latihan soal Praktikum 6: INNER/LEFT/RIGHT JOIN, ORDER BY 2 kolom, urutan konseptual SQL, serta studi kasus db_banquet_event.",
    questions: [
      {
        id: 1,
        type: "mcq",
        text: "Berdasarkan catatan Praktikum 6, manakah <strong>urutan pemrosesan konseptual</strong> query SQL yang benar?",
        options: [
          "SELECT -> FROM & JOIN -> ON -> GROUP BY -> ORDER BY",
          "FROM & JOIN -> ON -> GROUP BY -> ORDER BY -> SELECT",
          "ON -> FROM & JOIN -> SELECT -> GROUP BY -> ORDER BY",
          "GROUP BY -> FROM & JOIN -> ON -> ORDER BY -> SELECT"
        ],
        answer: 1,
        explanation: "Secara konseptual SQL memproses FROM & JOIN -> ON -> GROUP BY -> ORDER BY -> SELECT (meski SELECT tetap ditulis paling awal)."
      },
      {
        id: 2,
        type: "mcq",
        text: "Pada <code>ORDER BY id_prodi ASC, nama DESC;</code>, bagaimana urutan data yang dihasilkan?",
        options: [
          "Semua nama diurutkan Z–A terlebih dahulu, baru id_prodi A–Z",
          "id_prodi diurutkan menaik (ASC), lalu di dalam tiap id_prodi, nama diurutkan menurun (DESC)",
          "Hanya id_prodi yang diurutkan, nama diabaikan",
          "Terjadi error karena tidak boleh ada 2 kolom di ORDER BY"
        ],
        answer: 1,
        explanation: "Pengurutan dilakukan berurutan dari kolom pertama (id_prodi ASC), lalu kolom kedua (nama DESC) untuk tiap kelompok."
      },
      {
        id: 3,
        type: "mcq",
        text: "Agar program studi yang belum memiliki mahasiswa tetap tampil dengan jumlah <code>0</code>, query yang tepat adalah...",
        options: [
          "FROM prodi INNER JOIN mahasiswa ... COUNT(*)",
          "FROM prodi LEFT JOIN mahasiswa ... COUNT(mahasiswa.nim)",
          "FROM prodi RIGHT JOIN mahasiswa ... COUNT(*)",
          "FROM mahasiswa LEFT JOIN prodi ... COUNT(*)"
        ],
        answer: 1,
        explanation: "LEFT JOIN dari prodi ke mahasiswa mempertahankan semua prodi, dan COUNT(mahasiswa.nim) bernilai 0 jika tidak ada mahasiswa."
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
  }
,
  {
    id: "kuis-p7-aggregate",
    title: "Kuis 4 (Praktikum 7): Aggregate Function (SUM, AVG, COUNT)",
    course: "Basis Data",
    durationMinutes: 15,
    badge: "Praktikum 7",
    description: "Latihan soal Praktikum 7 pada database db_penjualan (tabel transaksi) menggunakan SUM, AVG, COUNT, dan COUNT(DISTINCT).",
    questions: [
      {
        id: 1,
        type: "mcq",
        text: "Fungsi agregat yang digunakan untuk menghitung <strong>jumlah produk berbeda</strong> (unik dan tidak NULL) pada tabel <code>transaksi</code> adalah...",
        options: [
          "COUNT(*)",
          "COUNT(id_produk)",
          "COUNT(DISTINCT id_produk)",
          "SUM(id_produk)"
        ],
        answer: 2,
        explanation: "Sesuai tabel 4.3 Praktikum 7: COUNT(DISTINCT kolom) menghitung jumlah nilai unik yang tidak NULL."
      },
      {
        id: 2,
        type: "mcq",
        text: "Perbedaan utama antara <code>COUNT(*)</code> dan <code>SUM(total_harga)</code> adalah...",
        options: [
          "COUNT(*) menghitung jumlah baris, sedangkan SUM() menjumlahkan nilai numerik",
          "COUNT(*) hanya untuk angka, SUM() untuk teks",
          "Keduanya menghasilkan angka yang selalu sama",
          "SUM() tidak bisa dipakai bersama WHERE"
        ],
        answer: 0,
        explanation: "COUNT() menghitung banyaknya baris, sedangkan SUM() menjumlahkan nilai numeriknya."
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
    durationMinutes: 20,
    badge: "Praktikum 7",
    description: "Latihan mengelompokkan data transaksi per produk/tanggal, menyaring dengan HAVING, dan membedakan WHERE vs HAVING.",
    questions: [
      {
        id: 1,
        type: "mcq",
        text: "Manakah pernyataan yang BENAR mengenai perbedaan <code>WHERE</code> dan <code>HAVING</code> sesuai Praktikum 7?",
        options: [
          "WHERE digunakan setelah GROUP BY, HAVING sebelum GROUP BY",
          "WHERE menyaring baris sebelum GROUP BY, sedangkan HAVING menyaring hasil kelompok setelah GROUP BY",
          "WHERE dapat memfilter SUM() dan AVG(), sedangkan HAVING tidak",
          "HAVING hanya bisa dipakai tanpa GROUP BY"
        ],
        answer: 1,
        explanation: "WHERE menyaring baris sebelum GROUP BY; HAVING menyaring hasil kelompok setelah GROUP BY dan bisa memakai SUM/AVG/COUNT."
      },
      {
        id: 2,
        type: "mcq",
        text: "Untuk mencari produk yang memiliki jumlah transaksi lebih dari satu pada tabel <code>transaksi</code>, klausa HAVING yang tepat adalah...",
        options: [
          "HAVING SUM(id_produk) > 1",
          "HAVING COUNT(*) > 1",
          "WHERE COUNT(*) > 1",
          "ORDER BY COUNT(*) > 1"
        ],
        answer: 1,
        explanation: "Jumlah transaksi dihitung dengan COUNT(*), disaring setelah GROUP BY dengan HAVING COUNT(*) > 1."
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
    badge: "Praktikum 7 • Lanjutan",
    description: "Latihan 4 Praktikum 7: menggabungkan tabel transaksi, produk, dan kategori bersama GROUP BY dan HAVING.",
    questions: [
      {
        id: 1,
        type: "mcq",
        text: "Pada <code>db_penjualan</code>, saat menggabungkan tabel <code>transaksi</code> dan <code>produk</code> dengan JOIN, kolom penghubung yang dicocokkan pada klausa <code>ON</code> adalah...",
        options: [
          "transaksi.id_transaksi = produk.id_produk",
          "transaksi.id_produk = produk.id_produk",
          "transaksi.total_harga = produk.harga",
          "produk.id_kategori = transaksi.jumlah"
        ],
        answer: 1,
        explanation: "Kolom id_produk pada tabel transaksi merujuk ke id_produk pada tabel produk."
      },
      {
        id: 2,
        type: "mcq",
        text: "Untuk menampilkan produk yang total penjualannya antara <code>1000000</code> sampai <code>5000000</code> setelah dikelompokkan, klausa yang dipakai adalah...",
        options: [
          "WHERE SUM(total_harga) BETWEEN 1000000 AND 5000000",
          "HAVING SUM(total_harga) BETWEEN 1000000 AND 5000000",
          "ORDER BY SUM(total_harga) BETWEEN 1000000 AND 5000000",
          "GROUP BY SUM(total_harga)"
        ],
        answer: 1,
        explanation: "Latihan 3 no. 5 Praktikum 7: filter hasil agregat memakai HAVING ... BETWEEN ..."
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
