# 5 Checklist Keamanan MCP di Laptop Kerja

1. **Batasi ke Satu Folder Khusus (Scoped Directory):** Jangan arahkan MCP ke root `/home/user` atau `C:\Users`. Buat satu folder khusus seperti `~/ruang-baca-ai` dan salin hanya file kerja yang relevan.
2. **Default Read-Only:** Untuk analisis laporan, notulensi, atau rekonsiliasi data, nonaktifkan tool mutasi seperti `write_file`, `move_file`, atau `delete_file`.
3. **Zero Credentials di Folder MCP:** Pastikan file `.env`, API key, SSH key, rekap rekening pribadi, dan data PII pelanggan tidak pernah disimpan di dalam folder yang dibaca MCP.
4. **Pisahkan Data Sensitif ke Local Model:** Untuk dokumen internal yang tidak boleh keluar jaringan, jalankan model lokal via Ollama agar 0 byte keluar ke cloud.
5. **Audit Log Setiap Tool Call:** Catat timestamp, nama tool, dan path file yang dibaca agar setiap aksi agent bisa ditelusuri ulang (lihat Modul #18 dan #25 untuk implementasi engineering).
