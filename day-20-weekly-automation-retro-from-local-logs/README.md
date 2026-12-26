# Modul #20: Weekly Automation Retro dari Local Logs

Mengubah ringkasan error log mingguan dari workflow lokal (script, bot, atau MCP) menjadi retrospective terstruktur dengan satu perbaikan prioritas yang realistis dikerjakan dalam 30 menit.

## Alur Singkat
1. Agregasi dulu jumlah run dan error dari file log lokal (misal memakai `grep`/`awk` atau script ringkas) agar angkanya deterministic.
2. Tempelkan hasil ringkasan log ke `prompt-template.txt`.
3. Pilih tepat 1 perbaikan berdampak paling tinggi untuk pekan berikutnya.
