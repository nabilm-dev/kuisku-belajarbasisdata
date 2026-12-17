(function () {
  function initKuiskuDb() {
    if (typeof alasql === 'undefined') return;

    alasql('CREATE TABLE IF NOT EXISTS prodi (id_prodi STRING, nama_prodi STRING)');
    alasql('DELETE FROM prodi');
    alasql.tables.prodi.data = [
      { id_prodi: 'P01', nama_prodi: 'Informatika' },
      { id_prodi: 'P02', nama_prodi: 'Sistem Informasi' },
      { id_prodi: 'P03', nama_prodi: 'Manajemen' }
    ];

    alasql('CREATE TABLE IF NOT EXISTS mahasiswa (nim STRING, nama STRING, prodi STRING, id_prodi STRING, semester INT, ipk NUMBER)');
    alasql('DELETE FROM mahasiswa');
    alasql.tables.mahasiswa.data = [
      { nim: '23001', nama: 'Andi', prodi: 'Informatika', id_prodi: 'P01', semester: 2, ipk: 3.50 },
      { nim: '23002', nama: 'Budi', prodi: 'Sistem Informasi', id_prodi: 'P02', semester: 4, ipk: 3.20 },
      { nim: '23003', nama: 'Citra', prodi: 'Informatika', id_prodi: 'P01', semester: 2, ipk: 3.85 },
      { nim: '23004', nama: 'Dinda', prodi: 'Manajemen', id_prodi: 'P03', semester: 6, ipk: 3.10 },
      { nim: '23005', nama: 'Eko', prodi: 'Informatika', id_prodi: 'P01', semester: 4, ipk: 2.90 },
      { nim: '23006', nama: 'Fajar', prodi: 'Sistem Informasi', id_prodi: 'P02', semester: 6, ipk: 3.75 },
      { nim: '23007', nama: 'Gina', prodi: 'Manajemen', id_prodi: 'P03', semester: 2, ipk: 3.00 },
      { nim: '23008', nama: 'Hendra', prodi: 'Informatika', id_prodi: 'P01', semester: 8, ipk: 3.45 },
      { nim: '23009', nama: 'Indah', prodi: 'Sistem Informasi', id_prodi: 'P02', semester: 4, ipk: 2.85 },
      { nim: '23010', nama: 'Joko', prodi: 'Manajemen', id_prodi: 'P03', semester: 8, ipk: 3.60 }
    ];

    alasql('CREATE TABLE IF NOT EXISTS kategori (id_kategori INT, nama_kategori STRING)');
    alasql('DELETE FROM kategori');
    alasql.tables.kategori.data = [
      { id_kategori: 1, nama_kategori: 'Elektronik' },
      { id_kategori: 2, nama_kategori: 'Aksesoris' },
      { id_kategori: 3, nama_kategori: 'Peralatan Kantor' },
      { id_kategori: 4, nama_kategori: 'Furniture' }
    ];

    alasql('CREATE TABLE IF NOT EXISTS produk (id_produk INT, nama_produk STRING, id_kategori INT, harga INT)');
    alasql('DELETE FROM produk');
    alasql.tables.produk.data = [
      { id_produk: 101, nama_produk: 'Laptop', id_kategori: 1, harga: 5000000 },
      { id_produk: 102, nama_produk: 'Mouse', id_kategori: 2, harga: 150000 },
      { id_produk: 103, nama_produk: 'Keyboard', id_kategori: 2, harga: 250000 },
      { id_produk: 104, nama_produk: 'Monitor', id_kategori: 1, harga: 2000000 },
      { id_produk: 105, nama_produk: 'Printer', id_kategori: 1, harga: 1500000 },
      { id_produk: 106, nama_produk: 'Kertas A4', id_kategori: 3, harga: 50000 },
      { id_produk: 107, nama_produk: 'Meja', id_kategori: 4, harga: 800000 },
      { id_produk: 108, nama_produk: 'Kursi', id_kategori: 4, harga: 500000 }
    ];

    alasql('CREATE TABLE IF NOT EXISTS transaksi (id_transaksi INT, tanggal STRING, id_produk INT, jumlah INT, total_harga INT)');
    alasql('DELETE FROM transaksi');
    alasql.tables.transaksi.data = [
      { id_transaksi: 1, tanggal: '2026-11-01', id_produk: 101, jumlah: 2, total_harga: 10000000 },
      { id_transaksi: 2, tanggal: '2026-11-02', id_produk: 102, jumlah: 5, total_harga: 750000 },
      { id_transaksi: 3, tanggal: '2026-11-03', id_produk: 103, jumlah: 3, total_harga: 750000 },
      { id_transaksi: 4, tanggal: '2026-11-04', id_produk: 104, jumlah: 2, total_harga: 4000000 },
      { id_transaksi: 5, tanggal: '2026-11-05', id_produk: 105, jumlah: 1, total_harga: 1500000 },
      { id_transaksi: 6, tanggal: '2026-11-06', id_produk: 106, jumlah: 10, total_harga: 500000 },
      { id_transaksi: 7, tanggal: '2026-11-07', id_produk: 107, jumlah: 2, total_harga: 1600000 },
      { id_transaksi: 8, tanggal: '2026-11-08', id_produk: 108, jumlah: 4, total_harga: 2000000 },
      { id_transaksi: 9, tanggal: '2026-11-09', id_produk: 101, jumlah: 1, total_harga: 5000000 },
      { id_transaksi: 10, tanggal: '2026-11-10', id_produk: 102, jumlah: 10, total_harga: 1500000 }
    ];

    alasql('CREATE TABLE IF NOT EXISTS data_venue (Venue_id STRING, Nama_venue STRING, Jenis_venue STRING, Kapasitas_max INT, Harga_sewa INT, Lokasi STRING)');
    alasql('DELETE FROM data_venue');
    alasql.tables.data_venue.data = [
      { Venue_id: 'VNU001', Nama_venue: 'Grand Ballroom', Jenis_venue: 'Ballroom', Kapasitas_max: 600, Harga_sewa: 45000000, Lokasi: 'Lantai 2' },
      { Venue_id: 'VNU002', Nama_venue: 'Merapi Meeting Room', Jenis_venue: 'Meeting Room', Kapasitas_max: 80, Harga_sewa: 8500000, Lokasi: 'Lantai 3' },
      { Venue_id: 'VNU003', Nama_venue: 'Krakatau Meeting Room', Jenis_venue: 'Meeting Room', Kapasitas_max: 50, Harga_sewa: 6500000, Lokasi: 'Lantai 3' },
      { Venue_id: 'VNU004', Nama_venue: 'Skyline Rooftop', Jenis_venue: 'Rooftop', Kapasitas_max: 150, Harga_sewa: 18000000, Lokasi: 'Lantai 12' },
      { Venue_id: 'VNU005', Nama_venue: 'Garden Pavilion', Jenis_venue: 'Garden', Kapasitas_max: 250, Harga_sewa: 22000000, Lokasi: 'Area taman' },
      { Venue_id: 'VNU006', Nama_venue: 'Nusantara Ballroom', Jenis_venue: 'Ballroom', Kapasitas_max: 300, Harga_sewa: 28000000, Lokasi: 'Lantai 1' }
    ];

    alasql('CREATE TABLE IF NOT EXISTS data_klien (Klien_id STRING, Nama_organisasi_klien STRING, Kategori_klien STRING, Nama_pic STRING, Kota STRING)');
    alasql('DELETE FROM data_klien');
    alasql.tables.data_klien.data = [
      { Klien_id: 'KLI001', Nama_organisasi_klien: 'PT Arunika Teknologi', Kategori_klien: 'Corporate', Nama_pic: 'Dimas Pratama', Kota: 'Jakarta' },
      { Klien_id: 'KLI002', Nama_organisasi_klien: 'Keluarga Putri & Mahendra', Kategori_klien: 'Personal', Nama_pic: 'Nadia Putri', Kota: 'Karawang' },
      { Klien_id: 'KLI003', Nama_organisasi_klien: 'Universitas Cakrawala', Kategori_klien: 'Education', Nama_pic: 'Rina Puspitasari', Kota: 'Bandung' },
      { Klien_id: 'KLI004', Nama_organisasi_klien: 'PT Bumi Pangan Sejahtera', Kategori_klien: 'Corporate', Nama_pic: 'Fajar Nugroho', Kota: 'Bekasi' },
      { Klien_id: 'KLI005', Nama_organisasi_klien: 'Komunitas Kreatif Nusantara', Kategori_klien: 'Community', Nama_pic: 'Alya Safitri', Kota: 'Karawang' }
    ];

    alasql('CREATE TABLE IF NOT EXISTS data_event (Event_id STRING, Nama_event STRING, Jenis_event STRING, Tanggal_event STRING, Jumlah_peserta INT, Venue_id STRING, Klien_id STRING)');
    alasql('DELETE FROM data_event');
    alasql.tables.data_event.data = [
      { Event_id: 'EVT001', Nama_event: 'Wedding Putri & Mahendra', Jenis_event: 'Wedding', Tanggal_event: '2026-11-07', Jumlah_peserta: 250, Venue_id: 'VNU005', Klien_id: 'KLI002' },
      { Event_id: 'EVT002', Nama_event: 'Annual Leadership Summit', Jenis_event: 'Seminar', Tanggal_event: '2026-11-10', Jumlah_peserta: 70, Venue_id: 'VNU002', Klien_id: 'KLI001' },
      { Event_id: 'EVT003', Nama_event: 'Gala Dinner Bumi Pangan', Jenis_event: 'Gala Dinner', Tanggal_event: '2026-11-13', Jumlah_peserta: 180, Venue_id: 'VNU001', Klien_id: 'KLI004' },
      { Event_id: 'EVT004', Nama_event: 'Creative Market Meetup', Jenis_event: 'Corporate Event', Tanggal_event: '2026-11-15', Jumlah_peserta: 120, Venue_id: 'VNU004', Klien_id: 'KLI005' },
      { Event_id: 'EVT005', Nama_event: 'Workshop Kurikulum Digital', Jenis_event: 'Seminar', Tanggal_event: '2026-11-18', Jumlah_peserta: 45, Venue_id: 'VNU003', Klien_id: 'KLI003' }
    ];

    alasql('CREATE TABLE IF NOT EXISTS booking_order (Booking_id STRING, Event_id STRING, Status_Booking STRING, Total_biaya_venue INT, Sisa_pembayaran INT)');
    alasql('DELETE FROM booking_order');
    alasql.tables.booking_order.data = [
      { Booking_id: 'BKG001', Event_id: 'EVT001', Status_Booking: 'Confirmed', Total_biaya_venue: 45000000, Sisa_pembayaran: 0 },
      { Booking_id: 'BKG002', Event_id: 'EVT002', Status_Booking: 'Confirmed', Total_biaya_venue: 8500000, Sisa_pembayaran: 0 },
      { Booking_id: 'BKG003', Event_id: 'EVT003', Status_Booking: 'Confirmed', Total_biaya_venue: 45000000, Sisa_pembayaran: 0 },
      { Booking_id: 'BKG004', Event_id: 'EVT004', Status_Booking: 'Pending', Total_biaya_venue: 18000000, Sisa_pembayaran: 13000000 },
      { Booking_id: 'BKG005', Event_id: 'EVT005', Status_Booking: 'Tentative', Total_biaya_venue: 6500000, Sisa_pembayaran: 6500000 }
    ];

    // New case-study tables for fresh quiz scenarios
    alasql('CREATE TABLE IF NOT EXISTS driver (id_driver STRING, nama_driver STRING, kota STRING, rating NUMBER, kendaraan STRING)');
    alasql('DELETE FROM driver');
    alasql.tables.driver.data = [
      { id_driver: 'DRV01', nama_driver: 'Raka', kota: 'Jakarta', rating: 4.9, kendaraan: 'Motor' },
      { id_driver: 'DRV02', nama_driver: 'Bagas', kota: 'Bandung', rating: 4.6, kendaraan: 'Mobil' },
      { id_driver: 'DRV03', nama_driver: 'Sinta', kota: 'Jakarta', rating: 4.8, kendaraan: 'Mobil' },
      { id_driver: 'DRV04', nama_driver: 'Dedi', kota: 'Surabaya', rating: 4.3, kendaraan: 'Motor' },
      { id_driver: 'DRV05', nama_driver: 'Tono', kota: 'Bandung', rating: 4.7, kendaraan: 'Motor' }
    ];

    alasql('CREATE TABLE IF NOT EXISTS perjalanan (id_trip STRING, id_driver STRING, tanggal STRING, jarak_km INT, tarif INT, status STRING)');
    alasql('DELETE FROM perjalanan');
    alasql.tables.perjalanan.data = [
      { id_trip: 'TRP01', id_driver: 'DRV01', tanggal: '2026-12-01', jarak_km: 8, tarif: 24000, status: 'Selesai' },
      { id_trip: 'TRP02', id_driver: 'DRV02', tanggal: '2026-12-01', jarak_km: 15, tarif: 65000, status: 'Selesai' },
      { id_trip: 'TRP03', id_driver: 'DRV01', tanggal: '2026-12-02', jarak_km: 12, tarif: 36000, status: 'Selesai' },
      { id_trip: 'TRP04', id_driver: 'DRV03', tanggal: '2026-12-02', jarak_km: 5, tarif: 25000, status: 'Dibatalkan' },
      { id_trip: 'TRP05', id_driver: 'DRV03', tanggal: '2026-12-03', jarak_km: 20, tarif: 90000, status: 'Selesai' },
      { id_trip: 'TRP06', id_driver: 'DRV04', tanggal: '2026-12-03', jarak_km: 6, tarif: 18000, status: 'Selesai' }
    ];

    alasql('CREATE TABLE IF NOT EXISTS artis (id_artis STRING, nama_artis STRING, negara STRING)');
    alasql('DELETE FROM artis');
    alasql.tables.artis.data = [
      { id_artis: 'ART01', nama_artis: 'Hindia', negara: 'Indonesia' },
      { id_artis: 'ART02', nama_artis: 'NIKI', negara: 'Indonesia' },
      { id_artis: 'ART03', nama_artis: 'Coldplay', negara: 'Inggris' },
      { id_artis: 'ART04', nama_artis: 'YOASOBI', negara: 'Jepang' }
    ];

    alasql('CREATE TABLE IF NOT EXISTS lagu (id_lagu STRING, judul STRING, genre STRING, id_artis STRING, durasi_detik INT, jumlah_putar INT)');
    alasql('DELETE FROM lagu');
    alasql.tables.lagu.data = [
      { id_lagu: 'L01', judul: 'Evaluasi', genre: 'Indie', id_artis: 'ART01', durasi_detik: 195, jumlah_putar: 850000 },
      { id_lagu: 'L02', judul: 'Rumah Ke Rumah', genre: 'Indie', id_artis: 'ART01', durasi_detik: 240, jumlah_putar: 920000 },
      { id_lagu: 'L03', judul: 'Lowkey', genre: 'Pop', id_artis: 'ART02', durasi_detik: 170, jumlah_putar: 1200000 },
      { id_lagu: 'L04', judul: 'Yellow', genre: 'Rock', id_artis: 'ART03', durasi_detik: 266, jumlah_putar: 2500000 },
      { id_lagu: 'L05', judul: 'Idol', genre: 'J-Pop', id_artis: 'ART04', durasi_detik: 213, jumlah_putar: 1800000 }
    ];

    alasql('CREATE TABLE IF NOT EXISTS menu (id_menu STRING, nama_menu STRING, kategori STRING, harga INT)');
    alasql('DELETE FROM menu');
    alasql.tables.menu.data = [
      { id_menu: 'M01', nama_menu: 'Kopi Susu Gula Aren', kategori: 'Minuman', harga: 22000 },
      { id_menu: 'M02', nama_menu: 'Matcha Latte', kategori: 'Minuman', harga: 28000 },
      { id_menu: 'M03', nama_menu: 'Croissant Butter', kategori: 'Makanan', harga: 25000 },
      { id_menu: 'M04', nama_menu: 'Nasi Goreng Spesial', kategori: 'Makanan', harga: 35000 },
      { id_menu: 'M05', nama_menu: 'Espresso', kategori: 'Minuman', harga: 18000 }
    ];

    alasql('CREATE TABLE IF NOT EXISTS pesanan_kafe (id_order STRING, id_menu STRING, tanggal STRING, qty INT, total_bayar INT, metode_bayar STRING)');
    alasql('DELETE FROM pesanan_kafe');
    alasql.tables.pesanan_kafe.data = [
      { id_order: 'ORD01', id_menu: 'M01', tanggal: '2026-12-01', qty: 3, total_bayar: 66000, metode_bayar: 'QRIS' },
      { id_order: 'ORD02', id_menu: 'M04', tanggal: '2026-12-01', qty: 2, total_bayar: 70000, metode_bayar: 'Tunai' },
      { id_order: 'ORD03', id_menu: 'M01', tanggal: '2026-12-02', qty: 5, total_bayar: 110000, metode_bayar: 'QRIS' },
      { id_order: 'ORD04', id_menu: 'M02', tanggal: '2026-12-02', qty: 2, total_bayar: 56000, metode_bayar: 'Debit' },
      { id_order: 'ORD05', id_menu: 'M03', tanggal: '2026-12-03', qty: 4, total_bayar: 100000, metode_bayar: 'QRIS' }
    ];

    alasql('CREATE TABLE IF NOT EXISTS tim (id_tim STRING, nama_tim STRING, region STRING)');
    alasql('DELETE FROM tim');
    alasql.tables.tim.data = [
      { id_tim: 'T01', nama_tim: 'Garuda Esports', region: 'Indonesia' },
      { id_tim: 'T02', nama_tim: 'Nusantara Five', region: 'Indonesia' },
      { id_tim: 'T03', nama_tim: 'Dragon Squad', region: 'Malaysia' },
      { id_tim: 'T04', nama_tim: 'Phantom Apex', region: 'Singapura' }
    ];

    alasql('CREATE TABLE IF NOT EXISTS pemain (id_pemain STRING, nickname STRING, role STRING, id_tim STRING, poin_kill INT)');
    alasql('DELETE FROM pemain');
    alasql.tables.pemain.data = [
      { id_pemain: 'P01', nickname: 'Kuro', role: 'Jungler', id_tim: 'T01', poin_kill: 120 },
      { id_pemain: 'P02', nickname: 'Vex', role: 'Midlaner', id_tim: 'T01', poin_kill: 95 },
      { id_pemain: 'P03', nickname: 'Ryu', role: 'Goldlaner', id_tim: 'T02', poin_kill: 140 },
      { id_pemain: 'P04', nickname: 'Zed', role: 'Roamer', id_tim: 'T03', poin_kill: 45 },
      { id_pemain: 'P05', nickname: 'Kai', role: 'EXP', id_tim: 'T02', poin_kill: 88 }
    ];
  }

  function escapeHtml(val) {
    if (val === null || val === undefined) return '<span class="text-muted fst-italic">NULL</span>';
    return String(val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  window.KUISKU_SCHEMAS = {
    mahasiswa: ['nim', 'nama', 'prodi', 'id_prodi', 'semester', 'ipk'],
    prodi: ['id_prodi', 'nama_prodi'],
    kategori: ['id_kategori', 'nama_kategori'],
    produk: ['id_produk', 'nama_produk', 'id_kategori', 'harga'],
    transaksi: ['id_transaksi', 'tanggal', 'id_produk', 'jumlah', 'total_harga'],
    data_venue: ['Venue_id', 'Nama_venue', 'Jenis_venue', 'Kapasitas_max', 'Harga_sewa', 'Lokasi'],
    data_klien: ['Klien_id', 'Nama_organisasi_klien', 'Kategori_klien', 'Nama_pic', 'Kota'],
    data_event: ['Event_id', 'Nama_event', 'Jenis_event', 'Tanggal_event', 'Jumlah_peserta', 'Venue_id', 'Klien_id'],
    booking_order: ['Booking_id', 'Event_id', 'Status_Booking', 'Total_biaya_venue', 'Sisa_pembayaran']
  };

  function detectDmlTarget(sql) {
    const normalized = sql.replace(/--.*$/gm, '').trim();
    let match = normalized.match(/^INSERT\s+INTO\s+([a-zA-Z0-9_]+)/i);
    if (match) return { dmlType: 'INSERT', targetTable: match[1] };
    match = normalized.match(/^UPDATE\s+([a-zA-Z0-9_]+)/i);
    if (match) return { dmlType: 'UPDATE', targetTable: match[1] };
    match = normalized.match(/^DELETE\s+FROM\s+([a-zA-Z0-9_]+)/i);
    if (match) return { dmlType: 'DELETE', targetTable: match[1] };
    return null;
  }

  window.runKuiskuSql = function (sql) {
    if (typeof alasql === 'undefined') {
      return { ok: false, error: 'Mesin SQL (AlaSQL) belum termuat.' };
    }
    initKuiskuDb();
    const cleaned = String(sql || '').trim();
    if (!cleaned) {
      return { ok: false, error: 'Query kosong.' };
    }
    try {
      const dmlInfo = detectDmlTarget(cleaned);
      const res = alasql(cleaned);

      if (dmlInfo && typeof res === 'number') {
        const previewRows = alasql('SELECT * FROM ' + dmlInfo.targetTable);
        const rows = Array.isArray(previewRows) ? previewRows : [];
        const columns = rows.length > 0 ? Object.keys(rows[0]) : [];
        return {
          ok: true,
          isDml: true,
          dmlType: dmlInfo.dmlType,
          targetTable: dmlInfo.targetTable,
          affectedRows: res,
          columns,
          rows
        };
      }

      const rows = Array.isArray(res) ? res : [];
      const columns = rows.length > 0 ? Object.keys(rows[0]) : [];
      return { ok: true, columns, rows };
    } catch (err) {
      return { ok: false, error: err && err.message ? err.message : String(err) };
    }
  };

  window.renderSqlTable = function (result, emptyMsg) {
    if (!result.ok) {
      return `<div class="alert alert-danger py-2 px-3 small mb-0"><i class="bi bi-exclamation-triangle-fill me-1"></i> <strong>Error SQL:</strong> ${escapeHtml(result.error)}</div>`;
    }
    const dmlBanner = result.isDml
      ? `<div class="alert alert-success py-2 px-3 small mb-2"><i class="bi bi-check-circle-fill me-1"></i> Query <strong>${escapeHtml(result.dmlType)}</strong> berhasil dijalankan (<strong>${result.affectedRows}</strong> baris terpengaruh). Kondisi tabel <code>${escapeHtml(result.targetTable)}</code> setelah diubah:</div>`
      : '';
    if (result.rows.length === 0) {
      return dmlBanner + `<div class="alert alert-secondary py-2 px-3 small mb-0">${emptyMsg || 'Query berhasil dijalankan, tetapi menghasilkan 0 baris.'}</div>`;
    }
    const headers = result.columns.map(c => `<th class="text-nowrap">${escapeHtml(c)}</th>`).join('');
    const body = result.rows.map(r => {
      const cells = result.columns.map(c => `<td class="text-nowrap">${escapeHtml(r[c])}</td>`).join('');
      return `<tr>${cells}</tr>`;
    }).join('');
    return `
      ${dmlBanner}
      <div class="table-responsive border rounded">
        <table class="table table-sm table-striped table-hover mb-0 small">
          <thead class="table-primary"><tr>${headers}</tr></thead>
          <tbody>${body}</tbody>
        </table>
      </div>
      <div class="text-muted mt-1" style="font-size: 0.75rem;">Menampilkan ${result.rows.length} baris</div>
    `;
  };
})();
