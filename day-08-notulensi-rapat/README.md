# Modul #08: Pipeline Notulensi Rapat & Action Items (Prompt + Python CLI)

Mengubah catatan rapat mentah atau transkrip audio menjadi notulensi terstruktur dengan PIC tunggal, deadline eksplisit, dan daftar keputusan yang dapat diverifikasi.

## Isi Folder
1. `prompt-notulensi.md` — Template prompt terstruktur dengan pemisah `<meeting_notes>` dan aturan eksplisit saat PIC/deadline belum diputuskan.
2. `extract_meeting_notes.py` — Script CLI Python untuk memproses file catatan rapat lokal.

## Cara Menjalankan Script
```bash
python extract_meeting_notes.py
python extract_meeting_notes.py catatan_rapat.txt
```
