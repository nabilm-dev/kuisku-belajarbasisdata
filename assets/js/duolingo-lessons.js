window.KUISKU_DUOLINGO_UNITS = [
  {
    id: "unit-1",
    level: 1,
    title: "Kenalan dengan Tabel & Kunci",
    subtitle: "Baris, Kolom, Primary Key & Foreign Key",
    icon: "bi-table",
    color: "#16a34a",
    steps: [
      {
        type: "info",
        badge: "Konsep Dasar",
        title: "Tabel itu seperti lembaran Excel",
        body: "Di Basis Data, data disimpan dalam <strong>Tabel</strong>. Bagian atas disebut <strong>Kolom</strong> (misal: <code>nim</code>, <code>nama</code>), dan setiap data orang disebut <strong>Baris</strong>.",
        example: "Tabel mahasiswa:\n| nim (PK)  | nama |\n| 230101001 | Budi |"
      },
      {
        type: "mcq",
        prompt: "Kolom yang menjadi identitas unik setiap baris (tidak boleh kembar & tidak boleh kosong) disebut...",
        options: ["Foreign Key", "Primary Key", "Normal Key", "Duplicate Key"],
        answer: 1,
        explanation: "Primary Key (PK) adalah kunci utama yang membedakan setiap baris secara unik."
      },
      {
        type: "info",
        badge: "Relasi Tabel",
        title: "Menghubungkan Dua Tabel (M:N)",
        body: "Kalau ada relasi <strong>Many-to-Many (M:N)</strong>—misalnya Mahasiswa mengambil banyak MataKuliah—kita tidak bisa langsung menaruhnya di satu tabel. Kita harus membuat <strong>tabel penghubung</strong> di tengahnya (misalnya tabel <code>krs</code>).",
        example: "mahasiswa (1) ---> [ krs ] <--- (1) matakuliah"
      },
      {
        type: "mcq",
        prompt: "Relasi Many-to-Many (M:N) antara Mahasiswa dan MataKuliah dipecah menjadi tabel relasional menggunakan...",
        options: [
          "Menghapus Primary Key",
          "Membuat tabel penghubung (junction table) seperti KRS",
          "Menaruh semua data di satu kolom",
          "Mengubahnya jadi 1NF saja"
        ],
        answer: 1,
        explanation: "Tabel penghubung menyimpan Foreign Key dari kedua tabel agar relasi M:N bisa disimpan rapi."
      }
    ]
  },
  {
    id: "unit-2",
    level: 2,
    title: "Merapikan Tabel (Normalisasi)",
    subtitle: "1NF, 2NF & 3NF tanpa pusing",
    icon: "bi-layers",
    color: "#2563eb",
    steps: [
      {
        type: "info",
        badge: "1NF (Atomik)",
        title: "Satu Kotak = Satu Nilai",
        body: "Aturan <strong>1NF</strong> itu simpel: satu sel tidak boleh berisi banyak nilai sekaligus (misal <code>\"Coding, Basket\"</code> harus dipisah). Setiap nilai harus <strong>atomik</strong> (tunggal).",
        example: "SALAH: hobi = \"Coding, Basket\"\nBENAR: 1 baris untuk Coding, 1 baris untuk Basket"
      },
      {
        type: "mcq",
        prompt: "Syarat utama agar sebuah tabel memenuhi Bentuk Normal Pertama (1NF) adalah...",
        options: [
          "Semua nilai atribut bersifat atomik (tunggal, tidak ganda)",
          "Tabel harus punya minimal 5 kolom",
          "Tidak boleh ada Foreign Key",
          "Harus memakai GROUP BY"
        ],
        answer: 0,
        explanation: "1NF memastikan setiap sel tabel hanya berisi satu nilai tunggal (atomik)."
      },
      {
        type: "mcq",
        prompt: "Menghilangkan ketergantungan parsial (kolom non-kunci yang hanya bergantung pada sebagian composite key) terjadi pada tahap...",
        options: ["1NF", "2NF", "3NF", "Unnormalized"],
        answer: 1,
        explanation: "2NF menghilangkan partial dependency; 3NF menghilangkan transitive dependency."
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
    title: "Hitung & Kelompokkan (GROUP BY)",
    subtitle: "COUNT, AVG, GROUP BY & HAVING",
    icon: "bi-bar-chart-line",
    color: "#0f766e",
    steps: [
      {
        type: "info",
        badge: "Agregasi",
        title: "GROUP BY & HAVING",
        body: "<code>GROUP BY</code> mengelompokkan baris yang sama (misal per <code>prodi</code>) agar bisa dihitung dengan <code>COUNT(*)</code> atau <code>AVG()</code>.<br>Ingat: untuk menyaring hasil <em>setelah</em> dihitung fungsi agregat, gunakan <strong>HAVING</strong> (bukan WHERE)!",
        example: "SELECT prodi, COUNT(*)\nFROM mahasiswa\nGROUP BY prodi\nHAVING COUNT(*) >= 5;"
      },
      {
        type: "mcq",
        prompt: "Klausa SQL yang digunakan untuk menyaring hasil pengelompokan setelah fungsi agregat (COUNT, SUM, AVG) dijalankan adalah...",
        options: ["WHERE", "ORDER BY", "HAVING", "DISTINCT"],
        answer: 2,
        explanation: "WHERE menyaring sebelum GROUP BY, sedangkan HAVING menyaring setelah GROUP BY dan agregasi."
      },
      {
        type: "builder",
        prompt: "Susun query untuk menghitung jumlah mahasiswa per <code>prodi</code>:",
        tokens: ["GROUP BY prodi;", "FROM mahasiswa", "SELECT prodi, COUNT(*)"],
        correctOrder: ["SELECT prodi, COUNT(*)", "FROM mahasiswa", "GROUP BY prodi;"],
        explanation: "Kolom non-agregat (prodi) yang ada di SELECT wajib ditulis ulang di GROUP BY."
      }
    ]
  }
];
