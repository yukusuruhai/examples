# Modul #09: Ekstraksi Foto Nota & Struk ke Google Sheets

Workflow pencatatan pengeluaran operasional dari foto struk belanja ke Google Sheets menggunakan Vision LLM + Google Apps Script webhook (`Code.gs`), dengan cek verifikasi total secara deterministic di spreadsheet.

## Isi Folder
1. `prompt-ocr-nota.md` — Prompt Vision LLM untuk ekstraksi struk ke strict JSON schema dengan aturan `null` bila angka buram.
2. `Code.gs` — Google Apps Script webhook untuk menulis baris transaksi ke Google Sheets.

## Cara Pemasangan (5 Menit)
1. Buat Google Sheets baru dengan kolom transaksi.
2. Buka **Extensions -> Apps Script**, salin isi `Code.gs`, lalu simpan.
3. Pilih **Deploy -> New deployment -> Web app** (`Execute as: Me`, sesuaikan akses deployment).
4. Salin URL Web App untuk menerima HTTP POST JSON dari workflow ekstraksi nota.
5. Di Google Sheets, pasang kolom formula validasi `=SUM(subtotal_items)+pajak=total_akhir` agar setiap selisih hasil OCR langsung tertangkap sebelum masuk rekap kas.
