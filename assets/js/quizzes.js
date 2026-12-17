window.KUISKU_QUIZZES = [
  {
    id: "kuis-p5-where-dasar",
    title: "Kuis 1 (Praktikum 5): Penyaringan Data & Logika",
    course: "Basis Data",
    durationMinutes: 25,
    badge: "Praktikum 5 • 10 Soal",
    description: "10 soal full query SQL dengan studi kasus baru (Ojek Online, Streaming Musik, Kafe & E-Sports) untuk melatih logika penyaringan.",
    questions: [
      {
        id: 1,
        type: "sql",
        text: "Dari tabel <code>driver</code> (<code>id_driver, nama_driver, kota, rating, kendaraan</code>), tampilkan <code>nama_driver</code> dan <code>rating</code> untuk pengemudi di kota <code>'Jakarta'</code> yang memiliki <code>rating</code> di atas <code>4.7</code>, urutkan dari rating tertinggi.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT nama_driver, rating FROM driver WHERE kota = 'Jakarta' AND rating > 4.7 ORDER BY rating DESC;",
        requiredTokens: ["select", "nama_driver", "rating", "from", "driver", "where", "kota", "'jakarta'", "rating", ">", "4.7", "order by", "desc"],
        explanation: "Gunakan WHERE kota = 'Jakarta' AND rating > 4.7 ORDER BY rating DESC;"
      },
      {
        id: 2,
        type: "sql",
        text: "Dari tabel <code>menu</code> (<code>id_menu, nama_menu, kategori, harga</code>), tampilkan <code>nama_menu</code> dan <code>harga</code> untuk menu dengan <code>harga</code> maksimal <code>25000</code>, urutkan dari yang termurah.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT nama_menu, harga FROM menu WHERE harga <= 25000 ORDER BY harga ASC;",
        requiredTokens: ["select", "nama_menu", "harga", "from", "menu", "where", "harga", "<=", "25000", "order by", "harga"],
        explanation: "Maksimal 25000 berarti <= 25000, lalu ORDER BY harga ASC."
      },
      {
        id: 3,
        type: "sql",
        text: "Dari tabel <code>lagu</code> (<code>id_lagu, judul, genre, id_artis, durasi_detik, jumlah_putar</code>), tampilkan <code>judul</code> dan <code>jumlah_putar</code> untuk lagu yang diputar minimal <code>1000000</code> kali, urutkan dari yang paling populer.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT judul, jumlah_putar FROM lagu WHERE jumlah_putar >= 1000000 ORDER BY jumlah_putar DESC;",
        requiredTokens: ["select", "judul", "jumlah_putar", "from", "lagu", "where", "jumlah_putar", ">=", "1000000", "order by", "desc"],
        explanation: "Minimal 1000000 berarti >= 1000000, urutkan populer dengan ORDER BY jumlah_putar DESC."
      },
      {
        id: 4,
        type: "sql",
        text: "Dari tabel <code>perjalanan</code> (<code>id_trip, id_driver, tanggal, jarak_km, tarif, status</code>), tampilkan <code>id_trip</code>, <code>tarif</code>, dan <code>status</code> untuk perjalanan yang statusnya selain <code>'Dibatalkan'</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT id_trip, tarif, status FROM perjalanan WHERE status <> 'Dibatalkan';",
        requiredTokens: ["select", "id_trip", "tarif", "status", "from", "perjalanan", "where", "status", "'dibatalkan'"],
        explanation: "Selain 'Dibatalkan' bisa ditulis status <> 'Dibatalkan' atau != 'Dibatalkan' atau NOT status = 'Dibatalkan'."
      },
      {
        id: 5,
        type: "sql",
        text: "Dari tabel <code>driver</code>, tampilkan <code>nama_driver</code>, <code>kota</code>, dan <code>kendaraan</code> untuk pengemudi di kota <code>'Jakarta'</code> atau <code>'Bandung'</code> yang mengendarai <code>'Motor'</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT nama_driver, kota, kendaraan FROM driver WHERE (kota = 'Jakarta' OR kota = 'Bandung') AND kendaraan = 'Motor';",
        requiredTokens: ["select", "nama_driver", "kota", "kendaraan", "from", "driver", "where", "(", "kota", "'jakarta'", "'bandung'", ")", "kendaraan", "'motor'"],
        explanation: "Bungkus (kota = 'Jakarta' OR kota = 'Bandung') dengan kurung sebelum digabung AND kendaraan = 'Motor'."
      },
      {
        id: 6,
        type: "sql",
        text: "Dari tabel <code>pemain</code> (<code>id_pemain, nickname, role, id_tim, poin_kill</code>), tampilkan <code>nickname</code>, <code>role</code>, dan <code>poin_kill</code> untuk pemain ber-role <code>'Jungler'</code> atau <code>'Goldlaner'</code> yang poin kill-nya di atas <code>100</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT nickname, role, poin_kill FROM pemain WHERE (role = 'Jungler' OR role = 'Goldlaner') AND poin_kill > 100;",
        requiredTokens: ["select", "nickname", "role", "poin_kill", "from", "pemain", "where", "role", "'jungler'", "'goldlaner'", "poin_kill", ">", "100"],
        explanation: "Gunakan (role = 'Jungler' OR role = 'Goldlaner') AND poin_kill > 100;"
      },
      {
        id: 7,
        type: "sql",
        text: "Dari tabel <code>pesanan_kafe</code> (<code>id_order, id_menu, tanggal, qty, total_bayar, metode_bayar</code>), tampilkan <code>id_order</code>, <code>qty</code>, dan <code>total_bayar</code> yang dibayar memakai <code>'QRIS'</code> dengan <code>qty >= 3</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT id_order, qty, total_bayar FROM pesanan_kafe WHERE metode_bayar = 'QRIS' AND qty >= 3;",
        requiredTokens: ["select", "id_order", "qty", "total_bayar", "from", "pesanan_kafe", "where", "metode_bayar", "'qris'", "qty", ">=", "3"],
        explanation: "Gabungkan metode_bayar = 'QRIS' AND qty >= 3."
      },
      {
        id: 8,
        type: "sql",
        text: "Dari tabel <code>lagu</code>, tampilkan <code>judul</code>, <code>genre</code>, dan <code>durasi_detik</code> untuk lagu bergenre <code>'Indie'</code> atau <code>'Pop'</code> yang durasinya kurang dari <code>200</code> detik.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT judul, genre, durasi_detik FROM lagu WHERE (genre = 'Indie' OR genre = 'Pop') AND durasi_detik < 200;",
        requiredTokens: ["select", "judul", "genre", "durasi_detik", "from", "lagu", "where", "genre", "'indie'", "'pop'", "durasi_detik", "<", "200"],
        explanation: "Gunakan (genre = 'Indie' OR genre = 'Pop') AND durasi_detik < 200;"
      },
      {
        id: 9,
        type: "sql",
        text: "Dari tabel <code>perjalanan</code>, tampilkan <code>id_trip</code>, <code>jarak_km</code>, dan <code>tarif</code> untuk trip yang berjarak lebih dari <code>10</code> km serta tidak berstatus <code>'Dibatalkan'</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT id_trip, jarak_km, tarif FROM perjalanan WHERE jarak_km > 10 AND status <> 'Dibatalkan';",
        requiredTokens: ["select", "id_trip", "jarak_km", "tarif", "from", "perjalanan", "where", "jarak_km", ">", "10", "status", "'dibatalkan'"],
        explanation: "Gunakan jarak_km > 10 AND status <> 'Dibatalkan'."
      },
      {
        id: 10,
        type: "sql",
        text: "Dari tabel <code>menu</code>, tampilkan <code>nama_menu</code> dan <code>harga</code> untuk menu berkategori <code>'Minuman'</code> yang harganya tidak sama dengan <code>18000</code>, urutkan dari harga termahal.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT nama_menu, harga FROM menu WHERE kategori = 'Minuman' AND harga <> 18000 ORDER BY harga DESC;",
        requiredTokens: ["select", "nama_menu", "harga", "from", "menu", "where", "kategori", "'minuman'", "harga", "18000", "order by", "desc"],
        explanation: "Gunakan kategori = 'Minuman' AND harga <> 18000 ORDER BY harga DESC."
      }
    ]
  },
  {
    id: "kuis-p5-like-in-between",
    title: "Kuis 2 (Praktikum 5): Pencarian Pola, Rentang & Daftar",
    course: "Basis Data",
    durationMinutes: 25,
    badge: "Praktikum 5 • 10 Soal",
    description: "10 soal full query SQL skenario baru untuk pencarian pola teks, rentang nilai, daftar pilihan, nilai unik, dan pembatasan baris.",
    questions: [
      {
        id: 1,
        type: "sql",
        text: "Dari tabel <code>driver</code> (<code>id_driver, nama_driver, kota, rating, kendaraan</code>), tampilkan daftar <code>kota</code> asal pengemudi tanpa ada nama kota yang berulang.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT DISTINCT kota FROM driver;",
        requiredTokens: ["select", "distinct", "kota", "from", "driver"],
        explanation: "Gunakan DISTINCT untuk menampilkan nilai unik."
      },
      {
        id: 2,
        type: "sql",
        text: "Dari tabel <code>pemain</code> (<code>id_pemain, nickname, role, id_tim, poin_kill</code>), tampilkan <code>nickname</code> dan <code>role</code> bagi pemain yang nickname-nya terdiri dari <strong>tepat 3 huruf</strong> dan berawalan huruf <code>R</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT nickname, role FROM pemain WHERE nickname LIKE 'R__';",
        requiredTokens: ["select", "nickname", "role", "from", "pemain", "where", "nickname", "like", "'r__'"],
        explanation: "Pola 'R__' mencari kata 3 huruf berawalan R (cocok dengan 'Ryu')."
      },
      {
        id: 3,
        type: "sql",
        text: "Dari tabel <code>menu</code> (<code>id_menu, nama_menu, kategori, harga</code>), tampilkan <code>nama_menu</code> dan <code>harga</code> untuk menu yang namanya mengandung kata <code>'Latte'</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT nama_menu, harga FROM menu WHERE nama_menu LIKE '%Latte%';",
        requiredTokens: ["select", "nama_menu", "harga", "from", "menu", "where", "nama_menu", "like", "'%latte%'"],
        explanation: "Gunakan LIKE '%Latte%' untuk mencari kata Latte di bagian mana saja."
      },
      {
        id: 4,
        type: "sql",
        text: "Dari tabel <code>perjalanan</code> (<code>id_trip, id_driver, tanggal, jarak_km, tarif, status</code>), tampilkan <code>id_trip</code>, <code>jarak_km</code>, dan <code>tarif</code> untuk perjalanan dengan <code>tarif</code> di kisaran <code>20000</code> hingga <code>65000</code>, urutkan dari tarif termurah.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT id_trip, jarak_km, tarif FROM perjalanan WHERE tarif BETWEEN 20000 AND 65000 ORDER BY tarif ASC;",
        requiredTokens: ["select", "id_trip", "jarak_km", "tarif", "from", "perjalanan", "where", "tarif", "between", "20000", "and", "65000", "order by", "tarif"],
        explanation: "Gunakan BETWEEN 20000 AND 65000 ORDER BY tarif ASC."
      },
      {
        id: 5,
        type: "sql",
        text: "Dari tabel <code>lagu</code> (<code>id_lagu, judul, genre, id_artis, durasi_detik, jumlah_putar</code>), tampilkan <code>judul</code> dan <code>jumlah_putar</code>, urutkan dari yang paling sering diputar dan ambil hanya <code>3</code> lagu teratas.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT judul, jumlah_putar FROM lagu ORDER BY jumlah_putar DESC LIMIT 3;",
        requiredTokens: ["select", "judul", "jumlah_putar", "from", "lagu", "order by", "desc", "limit", "3"],
        explanation: "Gunakan ORDER BY jumlah_putar DESC LIMIT 3."
      },
      {
        id: 6,
        type: "sql",
        text: "Dari tabel <code>pesanan_kafe</code> (<code>id_order, id_menu, tanggal, qty, total_bayar, metode_bayar</code>), tampilkan <code>id_order</code>, <code>metode_bayar</code>, dan <code>total_bayar</code> untuk pembayaran menggunakan <code>'QRIS'</code> atau <code>'Debit'</code> dalam satu daftar kondisi.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT id_order, metode_bayar, total_bayar FROM pesanan_kafe WHERE metode_bayar IN ('QRIS', 'Debit');",
        requiredTokens: ["select", "id_order", "metode_bayar", "total_bayar", "from", "pesanan_kafe", "where", "metode_bayar", "in", "'qris'", "'debit'"],
        explanation: "Gunakan IN ('QRIS', 'Debit')."
      },
      {
        id: 7,
        type: "sql",
        text: "Dari tabel <code>tim</code> (<code>id_tim, nama_tim, region</code>), tampilkan <code>nama_tim</code> dan <code>region</code> untuk tim yang berasal dari <code>'Indonesia'</code> atau <code>'Malaysia'</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT nama_tim, region FROM tim WHERE region IN ('Indonesia', 'Malaysia');",
        requiredTokens: ["select", "nama_tim", "region", "from", "tim", "where", "region", "in", "'indonesia'", "'malaysia'"],
        explanation: "Gunakan WHERE region IN ('Indonesia', 'Malaysia')."
      },
      {
        id: 8,
        type: "sql",
        text: "Dari tabel <code>lagu</code>, tampilkan <code>judul</code> dan <code>durasi_detik</code> bagi lagu yang durasinya berada di rentang <code>180</code> sampai <code>240</code> detik, urutkan dari durasi terpendek.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT judul, durasi_detik FROM lagu WHERE durasi_detik BETWEEN 180 AND 240 ORDER BY durasi_detik ASC;",
        requiredTokens: ["select", "judul", "durasi_detik", "from", "lagu", "where", "durasi_detik", "between", "180", "and", "240", "order by", "durasi_detik"],
        explanation: "Gunakan BETWEEN 180 AND 240 ORDER BY durasi_detik ASC."
      },
      {
        id: 9,
        type: "sql",
        text: "Dari tabel <code>driver</code>, tampilkan <code>nama_driver</code> dan <code>kota</code> bagi pengemudi yang namanya diakhiri huruf <code>'a'</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT nama_driver, kota FROM driver WHERE nama_driver LIKE '%a';",
        requiredTokens: ["select", "nama_driver", "kota", "from", "driver", "where", "nama_driver", "like", "'%a'"],
        explanation: "Pola '%a' mencari nama yang berakhiran huruf a."
      },
      {
        id: 10,
        type: "sql",
        text: "Dari tabel <code>pemain</code>, tampilkan <code>nickname</code>, <code>role</code>, dan <code>poin_kill</code> untuk pemain dengan <code>poin_kill</code> antara <code>80</code> sampai <code>130</code>, urutkan berdasarkan <code>nickname</code> sesuai abjad.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT nickname, role, poin_kill FROM pemain WHERE poin_kill BETWEEN 80 AND 130 ORDER BY nickname ASC;",
        requiredTokens: ["select", "nickname", "role", "poin_kill", "from", "pemain", "where", "poin_kill", "between", "80", "and", "130", "order by", "nickname"],
        explanation: "Gunakan BETWEEN 80 AND 130 ORDER BY nickname ASC."
      }
    ]
  },
  {
    id: "kuis-p6-join-orderby",
    title: "Kuis 3 (Praktikum 6): Penggabungan Tabel & Pengurutan",
    course: "Basis Data",
    durationMinutes: 30,
    badge: "Praktikum 6 • 10 Soal",
    description: "10 soal full query SQL Praktikum 6 dengan skenario baru: penggabungan 2 tabel, pengurutan multi-kolom, dan pengelompokan sederhana.",
    questions: [
      {
        id: 1,
        type: "sql",
        text: "Dari tabel <code>driver</code> (<code>id_driver, nama_driver, kota, rating, kendaraan</code>), tampilkan <code>kota</code>, <code>nama_driver</code>, dan <code>rating</code>, diurutkan berdasarkan <code>kota</code> sesuai abjad lalu <code>rating</code> tertinggi di tiap kota.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT kota, nama_driver, rating FROM driver ORDER BY kota ASC, rating DESC;",
        requiredTokens: ["select", "kota", "nama_driver", "rating", "from", "driver", "order by", "kota", "asc", "rating", "desc"],
        explanation: "Gunakan ORDER BY kota ASC, rating DESC;"
      },
      {
        id: 2,
        type: "sql",
        text: "Gabungkan tabel <code>tim</code> (<code>id_tim, nama_tim, region</code>) dan <code>pemain</code> (<code>id_pemain, nickname, role, id_tim, poin_kill</code>) lewat <code>id_tim</code> untuk menampilkan <code>tim.nama_tim</code> dan <code>pemain.nickname</code>; pastikan semua tim tetap muncul meskipun belum memiliki pemain.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT tim.nama_tim, pemain.nickname FROM tim LEFT JOIN pemain ON tim.id_tim = pemain.id_tim;",
        requiredTokens: ["select", "nama_tim", "nickname", "from", "tim", "left join", "pemain", "on", "id_tim"],
        explanation: "Gunakan LEFT JOIN dari tim ke pemain agar Phantom Apex (yang belum punya pemain) tetap tampil."
      },
      {
        id: 3,
        type: "sql",
        text: "Gabungkan tabel <code>lagu</code> (<code>id_lagu, judul, genre, id_artis</code>) dan <code>artis</code> (<code>id_artis, nama_artis, negara</code>) lewat <code>id_artis</code> untuk menampilkan <code>lagu.judul</code>, <code>lagu.genre</code>, dan <code>artis.nama_artis</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT lagu.judul, lagu.genre, artis.nama_artis FROM lagu INNER JOIN artis ON lagu.id_artis = artis.id_artis;",
        requiredTokens: ["select", "judul", "genre", "nama_artis", "from", "lagu", "join", "artis", "on", "id_artis"],
        explanation: "Gabungkan lagu dan artis berdasarkan id_artis."
      },
      {
        id: 4,
        type: "sql",
        text: "Gabungkan tabel <code>perjalanan</code> (<code>id_trip, id_driver, tarif, status</code>) dan <code>driver</code> (<code>id_driver, nama_driver, kota</code>) lewat <code>id_driver</code> untuk menampilkan <code>perjalanan.id_trip</code>, <code>driver.nama_driver</code>, dan <code>perjalanan.tarif</code> khusus perjalanan berstatus <code>'Selesai'</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT perjalanan.id_trip, driver.nama_driver, perjalanan.tarif FROM perjalanan INNER JOIN driver ON perjalanan.id_driver = driver.id_driver WHERE perjalanan.status = 'Selesai';",
        requiredTokens: ["select", "id_trip", "nama_driver", "tarif", "from", "perjalanan", "join", "driver", "on", "id_driver", "where", "'selesai'"],
        explanation: "Gabungkan perjalanan dan driver lalu saring WHERE perjalanan.status = 'Selesai'."
      },
      {
        id: 5,
        type: "sql",
        text: "Tampilkan seluruh <code>driver.nama_driver</code> beserta <code>perjalanan.id_trip</code> yang pernah dijalankannya (hubungkan lewat <code>id_driver</code>); pengemudi yang belum pernah mengambil perjalanan harus tetap muncul.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT driver.nama_driver, perjalanan.id_trip FROM driver LEFT JOIN perjalanan ON driver.id_driver = perjalanan.id_driver;",
        requiredTokens: ["select", "nama_driver", "id_trip", "from", "driver", "left join", "perjalanan", "on", "id_driver"],
        explanation: "Gunakan LEFT JOIN dari driver ke perjalanan agar Tono tetap muncul."
      },
      {
        id: 6,
        type: "sql",
        text: "Gabungkan tabel <code>pesanan_kafe</code> (<code>id_order, id_menu, qty, total_bayar</code>) dan <code>menu</code> (<code>id_menu, nama_menu, kategori</code>) lewat <code>id_menu</code> untuk menampilkan <code>pesanan_kafe.id_order</code>, <code>menu.nama_menu</code>, dan <code>pesanan_kafe.total_bayar</code>, urutkan dari total bayar tertinggi.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT pesanan_kafe.id_order, menu.nama_menu, pesanan_kafe.total_bayar FROM pesanan_kafe INNER JOIN menu ON pesanan_kafe.id_menu = menu.id_menu ORDER BY pesanan_kafe.total_bayar DESC;",
        requiredTokens: ["select", "id_order", "nama_menu", "total_bayar", "from", "pesanan_kafe", "join", "menu", "on", "id_menu", "order by", "desc"],
        explanation: "Gabungkan pesanan_kafe dan menu lalu ORDER BY pesanan_kafe.total_bayar DESC."
      },
      {
        id: 7,
        type: "sql",
        text: "Dari tabel <code>pemain</code>, tampilkan setiap <code>role</code> beserta jumlah pemainnya (alias <code>jumlah_pemain</code>), urutkan berdasarkan <code>role</code> sesuai abjad.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT role, COUNT(*) AS jumlah_pemain FROM pemain GROUP BY role ORDER BY role ASC;",
        requiredTokens: ["select", "role", "count(*)", "from", "pemain", "group by", "role", "order by", "role"],
        explanation: "Gunakan COUNT(*) AS jumlah_pemain, GROUP BY role, ORDER BY role ASC."
      },
      {
        id: 8,
        type: "sql",
        text: "Dari tabel <code>pesanan_kafe</code>, tampilkan setiap <code>metode_bayar</code> beserta banyaknya transaksi (alias <code>jumlah_order</code>), urutkan dari metode yang paling sering dipakai.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT metode_bayar, COUNT(*) AS jumlah_order FROM pesanan_kafe GROUP BY metode_bayar ORDER BY jumlah_order DESC;",
        requiredTokens: ["select", "metode_bayar", "count(*)", "from", "pesanan_kafe", "group by", "metode_bayar", "order by", "desc"],
        explanation: "Gunakan GROUP BY metode_bayar ORDER BY jumlah_order DESC."
      },
      {
        id: 9,
        type: "sql",
        text: "Dari tabel <code>pemain</code>, tampilkan <code>id_tim</code>, <code>nickname</code>, dan <code>poin_kill</code>, urutkan berdasarkan <code>id_tim</code> menaik lalu <code>poin_kill</code> tertinggi di tiap tim.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT id_tim, nickname, poin_kill FROM pemain ORDER BY id_tim ASC, poin_kill DESC;",
        requiredTokens: ["select", "id_tim", "nickname", "poin_kill", "from", "pemain", "order by", "id_tim", "asc", "poin_kill", "desc"],
        explanation: "Gunakan ORDER BY id_tim ASC, poin_kill DESC;"
      },
      {
        id: 10,
        type: "sql",
        text: "Gabungkan <code>lagu</code> dan <code>artis</code> (lewat <code>id_artis</code>) untuk menampilkan <code>lagu.judul</code>, <code>artis.nama_artis</code>, dan <code>lagu.jumlah_putar</code> khusus artis dari negara <code>'Indonesia'</code>, urutkan dari jumlah putar terbanyak.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT lagu.judul, artis.nama_artis, lagu.jumlah_putar FROM lagu INNER JOIN artis ON lagu.id_artis = artis.id_artis WHERE artis.negara = 'Indonesia' ORDER BY lagu.jumlah_putar DESC;",
        requiredTokens: ["select", "judul", "nama_artis", "jumlah_putar", "from", "lagu", "join", "artis", "on", "id_artis", "where", "'indonesia'", "order by", "desc"],
        explanation: "Gabungkan lagu dan artis, saring artis.negara = 'Indonesia', lalu urutkan jumlah_putar DESC."
      }
    ]
  },
  {
    id: "kuis-p7-aggregate",
    title: "Kuis 4 (Praktikum 7): Perhitungan Agregat Laporan",
    course: "Basis Data",
    durationMinutes: 25,
    badge: "Praktikum 7 • 10 Soal",
    description: "10 soal full query SQL Praktikum 7 dengan studi kasus baru untuk menghitung total, rata-rata, jumlah data, nilai unik, dan ekstrem.",
    questions: [
      {
        id: 1,
        type: "sql",
        text: "Dari tabel <code>perjalanan</code> (<code>id_trip, id_driver, tanggal, jarak_km, tarif, status</code>), hitung total seluruh pendapatan <code>tarif</code> khusus perjalanan yang berstatus <code>'Selesai'</code> (alias <code>total_tarif</code>).",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT SUM(tarif) AS total_tarif FROM perjalanan WHERE status = 'Selesai';",
        requiredTokens: ["select", "sum(", "tarif", "from", "perjalanan", "where", "status", "'selesai'"],
        explanation: "Gunakan SUM(tarif) dengan WHERE status = 'Selesai'."
      },
      {
        id: 2,
        type: "sql",
        text: "Dari tabel <code>lagu</code> (<code>id_lagu, judul, genre, id_artis, durasi_detik, jumlah_putar</code>), hitung rata-rata <code>durasi_detik</code> seluruh lagu (alias <code>rata_durasi</code>).",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT AVG(durasi_detik) AS rata_durasi FROM lagu;",
        requiredTokens: ["select", "avg(", "durasi_detik", "from", "lagu"],
        explanation: "Menghitung rata-rata menggunakan AVG(durasi_detik)."
      },
      {
        id: 3,
        type: "sql",
        text: "Dari tabel <code>pesanan_kafe</code> (<code>id_order, id_menu, tanggal, qty, total_bayar, metode_bayar</code>), hitung ada berapa jenis <code>id_menu</code> berbeda yang pernah dipesan pelanggan (alias <code>menu_terjual</code>).",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT COUNT(DISTINCT id_menu) AS menu_terjual FROM pesanan_kafe;",
        requiredTokens: ["select", "count(", "distinct", "id_menu", "from", "pesanan_kafe"],
        explanation: "Menghitung nilai unik memakai COUNT(DISTINCT id_menu)."
      },
      {
        id: 4,
        type: "sql",
        text: "Dari tabel <code>pemain</code> (<code>id_pemain, nickname, role, id_tim, poin_kill</code>), tampilkan perolehan <code>poin_kill</code> tertinggi (alias <code>kill_tertinggi</code>) dan terendah (alias <code>kill_terendah</code>).",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT MAX(poin_kill) AS kill_tertinggi, MIN(poin_kill) AS kill_terendah FROM pemain;",
        requiredTokens: ["select", "max(", "poin_kill", "min(", "poin_kill", "from", "pemain"],
        explanation: "Gunakan MAX(poin_kill) dan MIN(poin_kill)."
      },
      {
        id: 5,
        type: "sql",
        text: "Dari tabel <code>pesanan_kafe</code>, hitung total seluruh unit makanan/minuman dari kolom <code>qty</code> yang dibayar menggunakan <code>'QRIS'</code> (alias <code>total_qty_qris</code>).",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT SUM(qty) AS total_qty_qris FROM pesanan_kafe WHERE metode_bayar = 'QRIS';",
        requiredTokens: ["select", "sum(", "qty", "from", "pesanan_kafe", "where", "metode_bayar", "'qris'"],
        explanation: "Gunakan SUM(qty) WHERE metode_bayar = 'QRIS'."
      },
      {
        id: 6,
        type: "sql",
        text: "Dari tabel <code>perjalanan</code>, hitung rata-rata jarak tempuh dari kolom <code>jarak_km</code> khusus perjalanan dengan <code>tarif >= 30000</code> (alias <code>rata_jarak</code>).",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT AVG(jarak_km) AS rata_jarak FROM perjalanan WHERE tarif >= 30000;",
        requiredTokens: ["select", "avg(", "jarak_km", "from", "perjalanan", "where", "tarif", ">=", "30000"],
        explanation: "Gunakan AVG(jarak_km) WHERE tarif >= 30000."
      },
      {
        id: 7,
        type: "sql",
        text: "Dari tabel <code>driver</code>, hitung ada berapa banyak pengemudi unik yang kotanya berbeda (berdasarkan kolom <code>kota</code>, alias <code>jumlah_kota</code>).",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT COUNT(DISTINCT kota) AS jumlah_kota FROM driver;",
        requiredTokens: ["select", "count(", "distinct", "kota", "from", "driver"],
        explanation: "Gunakan COUNT(DISTINCT kota) FROM driver;"
      },
      {
        id: 8,
        type: "sql",
        text: "Dari tabel <code>lagu</code>, hitung total keseluruhan pemutaran dari kolom <code>jumlah_putar</code> khusus untuk lagu bergenre <code>'Indie'</code> (alias <code>total_putar_indie</code>).",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT SUM(jumlah_putar) AS total_putar_indie FROM lagu WHERE genre = 'Indie';",
        requiredTokens: ["select", "sum(", "jumlah_putar", "from", "lagu", "where", "genre", "'indie'"],
        explanation: "Gunakan SUM(jumlah_putar) WHERE genre = 'Indie'."
      },
      {
        id: 9,
        type: "sql",
        text: "Dari tabel <code>menu</code>, hitung rata-rata <code>harga</code> untuk kategori <code>'Minuman'</code> (alias <code>rata_minuman</code>).",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT AVG(harga) AS rata_minuman FROM menu WHERE kategori = 'Minuman';",
        requiredTokens: ["select", "avg(", "harga", "from", "menu", "where", "kategori", "'minuman'"],
        explanation: "Gunakan AVG(harga) WHERE kategori = 'Minuman'."
      },
      {
        id: 10,
        type: "sql",
        text: "Dari tabel <code>pesanan_kafe</code>, hitung banyaknya pesanan yang nilai <code>total_bayar</code>-nya minimal <code>70000</code> (alias <code>order_besar</code>).",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT COUNT(*) AS order_besar FROM pesanan_kafe WHERE total_bayar >= 70000;",
        requiredTokens: ["select", "count(*)", "from", "pesanan_kafe", "where", "total_bayar", ">=", "70000"],
        explanation: "Gunakan COUNT(*) WHERE total_bayar >= 70000."
      }
    ]
  },
  {
    id: "kuis-p7-groupby-having",
    title: "Kuis 5 (Praktikum 7): Pengelompokan & Penyaringan Kelompok",
    course: "Basis Data",
    durationMinutes: 30,
    badge: "Praktikum 7 • 10 Soal",
    description: "10 soal full query SQL dengan studi kasus baru untuk mengelompokkan data dan menyaring hasil agregat.",
    questions: [
      {
        id: 1,
        type: "sql",
        text: "Dari tabel <code>perjalanan</code>, tampilkan setiap <code>id_driver</code> beserta total pendapatan <code>tarif</code>-nya (alias <code>total_tarif</code>), urutkan dari pendapatan tertinggi.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT id_driver, SUM(tarif) AS total_tarif FROM perjalanan GROUP BY id_driver ORDER BY total_tarif DESC;",
        requiredTokens: ["select", "id_driver", "sum(", "tarif", "from", "perjalanan", "group by", "id_driver", "order by", "desc"],
        explanation: "Gunakan SUM(tarif), GROUP BY id_driver, dan ORDER BY total_tarif DESC."
      },
      {
        id: 2,
        type: "sql",
        text: "Dari tabel <code>perjalanan</code>, tampilkan <code>id_driver</code> dan banyaknya trip yang dijalankannya (alias <code>jumlah_trip</code>) khusus untuk pengemudi yang memiliki lebih dari <code>1</code> trip.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT id_driver, COUNT(*) AS jumlah_trip FROM perjalanan GROUP BY id_driver HAVING COUNT(*) > 1;",
        requiredTokens: ["select", "id_driver", "count(*)", "from", "perjalanan", "group by", "id_driver", "having", "count(*)", "1"],
        explanation: "Saring hasil kelompok memakai HAVING COUNT(*) > 1."
      },
      {
        id: 3,
        type: "sql",
        text: "Dari tabel <code>pesanan_kafe</code>, tampilkan laporan per <code>tanggal</code> berupa <code>tanggal</code> dan total omzet dari <code>total_bayar</code> (alias <code>omzet_harian</code>), urutkan dari tanggal paling awal.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT tanggal, SUM(total_bayar) AS omzet_harian FROM pesanan_kafe GROUP BY tanggal ORDER BY tanggal ASC;",
        requiredTokens: ["select", "tanggal", "sum(", "total_bayar", "from", "pesanan_kafe", "group by", "tanggal", "order by", "tanggal"],
        explanation: "Gunakan GROUP BY tanggal ORDER BY tanggal ASC."
      },
      {
        id: 4,
        type: "sql",
        text: "Dari tabel <code>pemain</code>, tampilkan setiap <code>id_tim</code> dan total <code>poin_kill</code>-nya (alias <code>total_kill</code>) khusus untuk tim yang total kill-nya di atas <code>200</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT id_tim, SUM(poin_kill) AS total_kill FROM pemain GROUP BY id_tim HAVING SUM(poin_kill) > 200;",
        requiredTokens: ["select", "id_tim", "sum(", "poin_kill", "from", "pemain", "group by", "id_tim", "having", "200"],
        explanation: "Gunakan GROUP BY id_tim HAVING SUM(poin_kill) > 200;"
      },
      {
        id: 5,
        type: "sql",
        text: "Dari tabel <code>lagu</code>, tampilkan <code>genre</code> dan rata-rata pemutarannya dari <code>jumlah_putar</code> (alias <code>rata_putar</code>) khusus untuk genre yang rata-rata pemutarannya di atas <code>1000000</code>, urutkan dari tertinggi.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT genre, AVG(jumlah_putar) AS rata_putar FROM lagu GROUP BY genre HAVING AVG(jumlah_putar) > 1000000 ORDER BY rata_putar DESC;",
        requiredTokens: ["select", "genre", "avg(", "jumlah_putar", "from", "lagu", "group by", "genre", "having", "1000000", "order by", "desc"],
        explanation: "Gunakan GROUP BY genre HAVING AVG(jumlah_putar) > 1000000 ORDER BY rata_putar DESC."
      },
      {
        id: 6,
        type: "sql",
        text: "Dari tabel <code>pesanan_kafe</code>, tampilkan <code>id_menu</code> yang total pendapatannya dari <code>total_bayar</code> lebih dari <code>100000</code> <strong>dan</strong> total <code>qty</code> terjualnya minimal <code>5</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT id_menu, SUM(qty) AS total_qty, SUM(total_bayar) AS total_omzet FROM pesanan_kafe GROUP BY id_menu HAVING SUM(total_bayar) > 100000 AND SUM(qty) >= 5;",
        requiredTokens: ["select", "id_menu", "from", "pesanan_kafe", "group by", "id_menu", "having", "total_bayar", "100000", "and", "qty", ">=", "5"],
        explanation: "Gabungkan kedua syarat agregat di dalam HAVING menggunakan AND."
      },
      {
        id: 7,
        type: "sql",
        text: "Dari tabel <code>driver</code>, tampilkan nama <code>kota</code> dan rata-rata <code>rating</code> pengemudinya (alias <code>rata_rating</code>) khusus untuk kota yang memiliki rata-rata rating di atas <code>4.70</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT kota, AVG(rating) AS rata_rating FROM driver GROUP BY kota HAVING AVG(rating) > 4.70;",
        requiredTokens: ["select", "kota", "avg(", "rating", "from", "driver", "group by", "kota", "having", "4.7"],
        explanation: "Gunakan GROUP BY kota HAVING AVG(rating) > 4.70;"
      },
      {
        id: 8,
        type: "sql",
        text: "Dari tabel <code>menu</code>, tampilkan setiap <code>kategori</code> beserta banyaknya variasi menu (alias <code>jumlah_menu</code>) dan harga rata-ratanya (alias <code>rata_harga</code>).",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT kategori, COUNT(*) AS jumlah_menu, AVG(harga) AS rata_harga FROM menu GROUP BY kategori;",
        requiredTokens: ["select", "kategori", "count(*)", "avg(", "harga", "from", "menu", "group by", "kategori"],
        explanation: "Gunakan COUNT(*) dan AVG(harga) bersamaan dengan GROUP BY kategori."
      },
      {
        id: 9,
        type: "sql",
        text: "Dari tabel <code>perjalanan</code>, tampilkan <code>id_driver</code> dan total jarak tempuhnya dari <code>jarak_km</code> (alias <code>total_jarak</code>) khusus bagi pengemudi yang total jaraknya antara <code>15</code> sampai <code>30</code> km.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT id_driver, SUM(jarak_km) AS total_jarak FROM perjalanan GROUP BY id_driver HAVING SUM(jarak_km) BETWEEN 15 AND 30;",
        requiredTokens: ["select", "id_driver", "sum(", "jarak_km", "from", "perjalanan", "group by", "id_driver", "having", "between", "15", "and", "30"],
        explanation: "Gunakan HAVING SUM(jarak_km) BETWEEN 15 AND 30;"
      },
      {
        id: 10,
        type: "sql",
        text: "Dari tabel <code>pesanan_kafe</code>, tampilkan <code>metode_bayar</code> dan total nominal dari <code>total_bayar</code> (alias <code>total_masuk</code>) untuk metode pembayaran yang total uang masuknya lebih dari <code>100000</code>, urutkan dari terbesar.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT metode_bayar, SUM(total_bayar) AS total_masuk FROM pesanan_kafe GROUP BY metode_bayar HAVING SUM(total_bayar) > 100000 ORDER BY total_masuk DESC;",
        requiredTokens: ["select", "metode_bayar", "sum(", "total_bayar", "from", "pesanan_kafe", "group by", "metode_bayar", "having", "100000", "order by", "desc"],
        explanation: "Gunakan GROUP BY metode_bayar HAVING SUM(total_bayar) > 100000 ORDER BY total_masuk DESC;"
      }
    ]
  },
  {
    id: "kuis-p7-join-laporan",
    title: "Kuis 6 (Praktikum 7): Laporan Analitik Multi-Tabel",
    course: "Basis Data",
    durationMinutes: 35,
    badge: "Praktikum 7 • 10 Soal",
    description: "10 soal full query SQL tingkat lanjut dengan skenario baru: menggabungkan tabel, agregasi, penyaringan kelompok, dan pengurutan.",
    questions: [
      {
        id: 1,
        type: "sql",
        text: "Hubungkan tabel <code>perjalanan</code> dan <code>driver</code> (lewat <code>id_driver</code>) untuk menampilkan <code>driver.nama_driver</code> beserta total pendapatan <code>perjalanan.tarif</code> (alias <code>total_tarif</code>) per pengemudi, urutkan dari yang tertinggi.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT driver.nama_driver, SUM(perjalanan.tarif) AS total_tarif FROM perjalanan JOIN driver ON perjalanan.id_driver = driver.id_driver GROUP BY driver.id_driver, driver.nama_driver ORDER BY total_tarif DESC;",
        requiredTokens: ["select", "nama_driver", "sum(", "tarif", "from", "perjalanan", "join", "driver", "on", "id_driver", "group by", "order by", "desc"],
        explanation: "Gabungkan perjalanan dan driver, kelompokkan per pengemudi, jumlahkan tarif, lalu urutkan DESC."
      },
      {
        id: 2,
        type: "sql",
        text: "Hubungkan <code>pesanan_kafe</code> dan <code>menu</code> (lewat <code>id_menu</code>) untuk menampilkan <code>menu.nama_menu</code> dan total unit terjual dari <code>pesanan_kafe.qty</code> (alias <code>total_terjual</code>) khusus untuk menu yang laku lebih dari <code>3</code> unit.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT menu.nama_menu, SUM(pesanan_kafe.qty) AS total_terjual FROM pesanan_kafe JOIN menu ON pesanan_kafe.id_menu = menu.id_menu GROUP BY menu.id_menu, menu.nama_menu HAVING SUM(pesanan_kafe.qty) > 3;",
        requiredTokens: ["select", "nama_menu", "sum(", "qty", "from", "pesanan_kafe", "join", "menu", "on", "id_menu", "group by", "having", "3"],
        explanation: "Gunakan JOIN pesanan_kafe dan menu, GROUP BY, lalu HAVING SUM(pesanan_kafe.qty) > 3."
      },
      {
        id: 3,
        type: "sql",
        text: "Hubungkan <code>lagu</code> dan <code>artis</code> (lewat <code>id_artis</code>) untuk menampilkan <code>artis.nama_artis</code> dan total pemutaran dari <code>lagu.jumlah_putar</code> (alias <code>total_putar</code>) per artis, urutkan dari yang paling populer.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT artis.nama_artis, SUM(lagu.jumlah_putar) AS total_putar FROM lagu JOIN artis ON lagu.id_artis = artis.id_artis GROUP BY artis.id_artis, artis.nama_artis ORDER BY total_putar DESC;",
        requiredTokens: ["select", "nama_artis", "sum(", "jumlah_putar", "from", "lagu", "join", "artis", "on", "id_artis", "group by", "order by", "desc"],
        explanation: "Gabungkan lagu dan artis, kelompokkan per artis, lalu ORDER BY total_putar DESC."
      },
      {
        id: 4,
        type: "sql",
        text: "Hubungkan <code>pemain</code> dan <code>tim</code> (lewat <code>id_tim</code>) untuk menampilkan <code>tim.nama_tim</code> beserta total <code>pemain.poin_kill</code>-nya (alias <code>total_kill</code>) khusus tim yang total kill-nya di atas <code>200</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT tim.nama_tim, SUM(pemain.poin_kill) AS total_kill FROM pemain JOIN tim ON pemain.id_tim = tim.id_tim GROUP BY tim.id_tim, tim.nama_tim HAVING SUM(pemain.poin_kill) > 200;",
        requiredTokens: ["select", "nama_tim", "sum(", "poin_kill", "from", "pemain", "join", "tim", "on", "id_tim", "group by", "having", "200"],
        explanation: "Gabungkan pemain dan tim lalu saring dengan HAVING SUM(pemain.poin_kill) > 200."
      },
      {
        id: 5,
        type: "sql",
        text: "Hubungkan <code>pesanan_kafe</code> dan <code>menu</code> (lewat <code>id_menu</code>) untuk menampilkan setiap <code>menu.kategori</code> beserta total pendapatannya dari <code>pesanan_kafe.total_bayar</code> (alias <code>total_pendapatan</code>) per kategori.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT menu.kategori, SUM(pesanan_kafe.total_bayar) AS total_pendapatan FROM pesanan_kafe JOIN menu ON pesanan_kafe.id_menu = menu.id_menu GROUP BY menu.kategori;",
        requiredTokens: ["select", "kategori", "sum(", "total_bayar", "from", "pesanan_kafe", "join", "menu", "on", "id_menu", "group by", "kategori"],
        explanation: "Gabungkan pesanan_kafe dan menu lalu GROUP BY menu.kategori."
      },
      {
        id: 6,
        type: "sql",
        text: "Hubungkan <code>perjalanan</code> dan <code>driver</code> (lewat <code>id_driver</code>) untuk menampilkan <code>driver.kota</code> beserta banyaknya perjalanan (alias <code>jumlah_trip</code>) yang berstatus <code>'Selesai'</code> di tiap kota, urutkan dari kota tersibuk.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT driver.kota, COUNT(perjalanan.id_trip) AS jumlah_trip FROM perjalanan JOIN driver ON perjalanan.id_driver = driver.id_driver WHERE perjalanan.status = 'Selesai' GROUP BY driver.kota ORDER BY jumlah_trip DESC;",
        requiredTokens: ["select", "kota", "count(", "from", "perjalanan", "join", "driver", "on", "id_driver", "where", "'selesai'", "group by", "kota", "order by", "desc"],
        explanation: "Saring WHERE perjalanan.status = 'Selesai' sebelum GROUP BY driver.kota."
      },
      {
        id: 7,
        type: "sql",
        text: "Hubungkan <code>lagu</code> dan <code>artis</code> (lewat <code>id_artis</code>) untuk menampilkan <code>artis.nama_artis</code> dan total pemutarannya (alias <code>total_putar</code>) khusus artis yang total pemutaran lagunya di atas <code>1500000</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT artis.nama_artis, SUM(lagu.jumlah_putar) AS total_putar FROM lagu JOIN artis ON lagu.id_artis = artis.id_artis GROUP BY artis.id_artis, artis.nama_artis HAVING SUM(lagu.jumlah_putar) > 1500000;",
        requiredTokens: ["select", "nama_artis", "sum(", "jumlah_putar", "from", "lagu", "join", "artis", "on", "id_artis", "group by", "having", "1500000"],
        explanation: "Gunakan HAVING SUM(lagu.jumlah_putar) > 1500000."
      },
      {
        id: 8,
        type: "sql",
        text: "Hubungkan <code>pesanan_kafe</code> dan <code>menu</code> (lewat <code>id_menu</code>) untuk menampilkan <code>menu.nama_menu</code>, total unit terjual dari <code>pesanan_kafe.qty</code> (alias <code>total_qty</code>), dan total pendapatannya dari <code>pesanan_kafe.total_bayar</code> (alias <code>total_omzet</code>) per menu.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT menu.nama_menu, SUM(pesanan_kafe.qty) AS total_qty, SUM(pesanan_kafe.total_bayar) AS total_omzet FROM pesanan_kafe JOIN menu ON pesanan_kafe.id_menu = menu.id_menu GROUP BY menu.id_menu, menu.nama_menu;",
        requiredTokens: ["select", "nama_menu", "sum(", "qty", "sum(", "total_bayar", "from", "pesanan_kafe", "join", "menu", "group by"],
        explanation: "Gunakan dua fungsi SUM() sekaligus pada JOIN pesanan_kafe dan menu."
      },
      {
        id: 9,
        type: "sql",
        text: "Hubungkan <code>tim</code> dan <code>pemain</code> (lewat <code>id_tim</code>) untuk menampilkan <code>tim.region</code> dan rata-rata <code>pemain.poin_kill</code>-nya (alias <code>rata_kill</code>) khusus untuk region yang rata-rata kill-nya di atas <code>90</code>, urutkan dari tertinggi.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT tim.region, AVG(pemain.poin_kill) AS rata_kill FROM tim JOIN pemain ON tim.id_tim = pemain.id_tim GROUP BY tim.region HAVING AVG(pemain.poin_kill) > 90 ORDER BY rata_kill DESC;",
        requiredTokens: ["select", "region", "avg(", "poin_kill", "from", "tim", "join", "pemain", "on", "id_tim", "group by", "region", "having", "90", "order by", "desc"],
        explanation: "Gabungkan tim dan pemain, GROUP BY tim.region, HAVING AVG(pemain.poin_kill) > 90, lalu ORDER BY rata_kill DESC."
      },
      {
        id: 10,
        type: "sql",
        text: "Hubungkan <code>perjalanan</code> dan <code>driver</code> (lewat <code>id_driver</code>) untuk menampilkan <code>driver.kendaraan</code>, banyaknya trip (alias <code>jumlah_trip</code>), dan total pendapatan dari <code>perjalanan.tarif</code> (alias <code>total_tarif</code>) per jenis kendaraan, urutkan dari total pendapatan tertinggi.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "SELECT driver.kendaraan, COUNT(perjalanan.id_trip) AS jumlah_trip, SUM(perjalanan.tarif) AS total_tarif FROM perjalanan JOIN driver ON perjalanan.id_driver = driver.id_driver GROUP BY driver.kendaraan ORDER BY total_tarif DESC;",
        requiredTokens: ["select", "kendaraan", "count(", "sum(", "tarif", "from", "perjalanan", "join", "driver", "on", "id_driver", "group by", "kendaraan", "order by", "desc"],
        explanation: "Gabungkan perjalanan dan driver, GROUP BY driver.kendaraan, hitung COUNT dan SUM(tarif), lalu urutkan DESC."
      }
    ]
  },
  {
    id: "kuis-dml-insert-update-delete",
    title: "Kuis 7: Manipulasi Data (INSERT, UPDATE, DELETE)",
    course: "Basis Data",
    durationMinutes: 25,
    badge: "DML • 10 Soal",
    description: "10 soal full query SQL untuk menambah data baru, memperbarui isi kolom, dan menghapus baris data dengan syarat tertentu.",
    questions: [
      {
        id: 1,
        type: "sql",
        text: "Tambahkan 1 baris data baru ke tabel <code>driver</code> (<code>id_driver, nama_driver, kota, rating, kendaraan</code>) dengan nilai: <code>id_driver</code> <code>'DRV06'</code>, <code>nama_driver</code> <code>'Nadia'</code>, <code>kota</code> <code>'Yogyakarta'</code>, <code>rating</code> <code>4.8</code>, dan <code>kendaraan</code> <code>'Motor'</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "INSERT INTO driver (id_driver, nama_driver, kota, rating, kendaraan) VALUES ('DRV06', 'Nadia', 'Yogyakarta', 4.8, 'Motor');",
        requiredTokens: ["insert", "into", "driver", "values", "'drv06'", "'nadia'", "'yogyakarta'", "4.8", "'motor'"],
        explanation: "Gunakan perintah INSERT INTO driver (...) VALUES (...); dengan urutan kolom dan nilai yang sesuai."
      },
      {
        id: 2,
        type: "sql",
        text: "Masukkan 1 menu baru ke tabel <code>menu</code> (<code>id_menu, nama_menu, kategori, harga</code>) dengan <code>id_menu</code> <code>'M06'</code>, <code>nama_menu</code> <code>'Red Velvet Latte'</code>, <code>kategori</code> <code>'Minuman'</code>, dan <code>harga</code> <code>30000</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "INSERT INTO menu (id_menu, nama_menu, kategori, harga) VALUES ('M06', 'Red Velvet Latte', 'Minuman', 30000);",
        requiredTokens: ["insert", "into", "menu", "values", "'m06'", "'red velvet latte'", "'minuman'", "30000"],
        explanation: "Gunakan INSERT INTO menu (id_menu, nama_menu, kategori, harga) VALUES ('M06', 'Red Velvet Latte', 'Minuman', 30000);"
      },
      {
        id: 3,
        type: "sql",
        text: "Tambahkan 1 artis baru ke tabel <code>artis</code> (<code>id_artis, nama_artis, negara</code>) dengan <code>id_artis</code> <code>'ART05'</code>, <code>nama_artis</code> <code>'Tulus'</code>, dan <code>negara</code> <code>'Indonesia'</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "INSERT INTO artis (id_artis, nama_artis, negara) VALUES ('ART05', 'Tulus', 'Indonesia');",
        requiredTokens: ["insert", "into", "artis", "values", "'art05'", "'tulus'", "'indonesia'"],
        explanation: "Gunakan INSERT INTO artis (id_artis, nama_artis, negara) VALUES ('ART05', 'Tulus', 'Indonesia');"
      },
      {
        id: 4,
        type: "sql",
        text: "Perbarui data pada tabel <code>menu</code> (<code>id_menu, nama_menu, kategori, harga</code>): ubah <code>harga</code> menjadi <code>25000</code> khusus untuk menu yang memiliki <code>id_menu</code> <code>'M01'</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "UPDATE menu SET harga = 25000 WHERE id_menu = 'M01';",
        requiredTokens: ["update", "menu", "set", "harga", "25000", "where", "id_menu", "'m01'"],
        explanation: "Gunakan UPDATE menu SET harga = 25000 WHERE id_menu = 'M01'; agar hanya menu M01 yang berubah."
      },
      {
        id: 5,
        type: "sql",
        text: "Ubah data pada tabel <code>driver</code> (<code>id_driver, nama_driver, kota, rating, kendaraan</code>): atur <code>rating</code> menjadi <code>4.9</code> dan <code>kota</code> menjadi <code>'Jakarta'</code> untuk pengemudi dengan <code>id_driver</code> <code>'DRV02'</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "UPDATE driver SET rating = 4.9, kota = 'Jakarta' WHERE id_driver = 'DRV02';",
        requiredTokens: ["update", "driver", "set", "rating", "4.9", "kota", "'jakarta'", "where", "id_driver", "'drv02'"],
        explanation: "Beberapa kolom bisa diubah sekaligus dipisahkan tanda koma di klausa SET."
      },
      {
        id: 6,
        type: "sql",
        text: "Perbarui tabel <code>pemain</code> (<code>id_pemain, nickname, role, id_tim, poin_kill</code>): tambahkan <code>10</code> ke nilai <code>poin_kill</code> saat ini khusus untuk pemain ber-nickname <code>'Kuro'</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "UPDATE pemain SET poin_kill = poin_kill + 10 WHERE nickname = 'Kuro';",
        requiredTokens: ["update", "pemain", "set", "poin_kill", "+", "10", "where", "nickname", "'kuro'"],
        explanation: "Gunakan ekspresi poin_kill = poin_kill + 10 dengan WHERE nickname = 'Kuro'."
      },
      {
        id: 7,
        type: "sql",
        text: "Perbarui tabel <code>lagu</code> (<code>id_lagu, judul, genre, id_artis, durasi_detik, jumlah_putar</code>): ubah <code>genre</code> menjadi <code>'Alternative'</code> untuk semua lagu yang saat ini bergenre <code>'Indie'</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "UPDATE lagu SET genre = 'Alternative' WHERE genre = 'Indie';",
        requiredTokens: ["update", "lagu", "set", "genre", "'alternative'", "where", "genre", "'indie'"],
        explanation: "Gunakan UPDATE lagu SET genre = 'Alternative' WHERE genre = 'Indie';"
      },
      {
        id: 8,
        type: "sql",
        text: "Hapus baris data pada tabel <code>perjalanan</code> (<code>id_trip, id_driver, tanggal, jarak_km, tarif, status</code>) khusus untuk perjalanan yang memiliki <code>status</code> <code>'Dibatalkan'</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "DELETE FROM perjalanan WHERE status = 'Dibatalkan';",
        requiredTokens: ["delete", "from", "perjalanan", "where", "status", "'dibatalkan'"],
        explanation: "Selalu sertakan klausa WHERE pada DELETE FROM agar tidak menghapus seluruh isi tabel."
      },
      {
        id: 9,
        type: "sql",
        text: "Hapus data pesanan pada tabel <code>pesanan_kafe</code> (<code>id_order, id_menu, tanggal, qty, total_bayar, metode_bayar</code>) yang dibayar menggunakan <code>'Debit'</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "DELETE FROM pesanan_kafe WHERE metode_bayar = 'Debit';",
        requiredTokens: ["delete", "from", "pesanan_kafe", "where", "metode_bayar", "'debit'"],
        explanation: "Gunakan DELETE FROM pesanan_kafe WHERE metode_bayar = 'Debit';"
      },
      {
        id: 10,
        type: "sql",
        text: "Hapus data pemain pada tabel <code>pemain</code> (<code>id_pemain, nickname, role, id_tim, poin_kill</code>) yang memiliki <code>poin_kill</code> kurang dari <code>50</code>.",
        placeholder: "Tulis query SQL...",
        sampleAnswer: "DELETE FROM pemain WHERE poin_kill < 50;",
        requiredTokens: ["delete", "from", "pemain", "where", "poin_kill", "<", "50"],
        explanation: "Gunakan DELETE FROM pemain WHERE poin_kill < 50;"
      }
    ]
  }
];
