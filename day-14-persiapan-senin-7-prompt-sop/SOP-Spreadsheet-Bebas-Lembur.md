# SOP Standar Operasional: Spreadsheet Bebas Lembur (Modul #14)

**Tujuan:** Menghentikan lembur berulang akibat rumus Excel/Google Sheets yang rusak, data mentah yang tercampur format cetak, dan rekonsiliasi manual di akhir pekan.

---

## 1. Aturan Struktur Tabel (One-Table Principle)
1. **Satu Baris = Satu Transaksi:** Jangan memakai *merge cells* di tab data mentah. *Merge cells* hanya untuk tab laporan cetak akhir.
2. **Satu Kolom = Satu Tipe Data:** Kolom Tanggal hanya berisi tanggal valid (`YYYY-MM-DD`); jangan mencampur catatan teks seperti `"belum lunas"` di kolom angka.
3. **Kunci Input dengan Data Validation:** Kolom status, metode pembayaran, dan kategori wajib memakai dropdown agar formula `SUMIFS`/`QUERY` tidak meleset karena typo.

## 2. Rutinitas Audit Jumat Sore (15 Menit)
1. **Cek baris kosong/janggal:** Filter kolom ID dan nominal untuk menangkap baris kosong atau Rp0.
2. **Snapshot arsip mingguan:** Duplikasi tab data aktif dengan format nama `Data_YYYYWW` (misal `Data_2026W48`).
3. **Rekap via formula, bukan kalkulator:** Semua total dan selisih dihitung otomatis lewat `SUMIFS` / `QUERY` di tab Dashboard terpisah.

## 3. Checklist Kesiapan Senin Pagi
- [ ] Seluruh transaksi Jumat sudah tercatat di tab data mentah.
- [ ] Angka Dashboard klop dengan mutasi bank dan uang kas fisik.
- [ ] Action items pekan depan masing-masing sudah memiliki 1 PIC.
