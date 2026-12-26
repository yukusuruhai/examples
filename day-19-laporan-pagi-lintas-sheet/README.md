# Modul #19: Laporan Pagi Lintas 3 Sheet (Pre-Computed Totals + Briefing AI)

Menggabungkan rekap pesanan, stok, dan kas dari 3 sheet menjadi 1 briefing pagi 5 baris yang cepat dibaca pemilik usaha—dengan pemisahan tegas antara hitungan deterministic (spreadsheet/script) dan narasi ringkasan (LLM).

## Kenapa Angka Dihitung di Sheet Lebih Dulu?
Model bahasa lokal maupun cloud rawan salah hitung pada ratusan baris CSV. Biarkan Google Sheets (`SUMIFS`/`COUNTIF`) atau script Python menghasilkan angka rekap, lalu gunakan prompt di `prompt-template.txt` untuk menyusun briefing pagi dan menyorot anomali.
