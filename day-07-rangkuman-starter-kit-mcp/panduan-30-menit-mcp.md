# Panduan 30 Menit: Menyusun Workflow MCP Pertamamu

## Tahap 1 (Menit 1–10): Siapkan Folder Terisolasi
1. Buat folder khusus `~/ruang-kerja-ai` (jangan arahkan ke folder home atau folder yang berisi file `.env` / dokumen finansial sensitif).
2. Letakkan 1 file latihan: catatan rapat `.txt` atau contoh tabel stok `.csv`.

## Tahap 2 (Menit 11–20): Aktifkan MCP Filesystem Server
1. Salin konfigurasi `claude_desktop_config.example.json` dari **Modul #02**.
2. Arahkan path secara spesifik ke `~/ruang-kerja-ai` dan restart aplikasi AI desktop.
3. Jalankan checklist keamanan dari **Modul #05** (verifikasi batas folder & read-only).

## Tahap 3 (Menit 21–30): Uji dengan Prompt Bersumber
Jalankan prompt uji dari **Modul #02** atau **Modul #04** untuk meminta ringkasan isi file lengkap dengan kutipan baris sumbernya. Pastikan setiap klaim yang tidak ada di file dijawab `TIDAK TERSEDIA`.
