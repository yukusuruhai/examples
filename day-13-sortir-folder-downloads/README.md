# Modul #13: Sortir Otomatis Folder Downloads (Dry-Run First)

Script Python deterministic untuk merapikan folder `Downloads` yang penuh file bernama acak (`Scan_00129.pdf`, `Invoice_baru(1).pdf`, `Unduhan_final.docx`) secara 100% lokal tanpa mengirim isi file ke cloud.

## Cara Kerja
1. Membaca 50 kata pertama isi dokumen (PDF, DOCX, TXT) secara lokal.
2. Mengklasifikasikan dokumen (Faktur Pajak, Invoice, Proposal, Laporan) memakai keyword rules yang bisa diaudit.
3. Default berjalan dalam mode **dry-run** agar kita bisa memverifikasi rencana pemindahan sebelum file benar-benar dipindah.

## Cara Menjalankan
```bash
# 1. Simulasi aman (dry-run, tidak memindahkan file)
python sort_downloads.py

# 2. Eksekusi nyata setelah hasil dry-run dicek
python sort_downloads.py --apply

# 3. Target folder custom
python sort_downloads.py /path/ke/folder --apply
```
