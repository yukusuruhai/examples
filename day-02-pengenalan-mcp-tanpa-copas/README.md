# Modul #02: Stop Copy-Paste — Konfigurasi Dasar MCP Lokal

Menghubungkan AI langsung ke satu folder kerja khusus di laptop sendiri dengan izin baca yang terkontrol, tanpa copy-paste manual berulang kali.

## Isi Folder
1. `claude_desktop_config.example.json` — Contoh konfigurasi resmi Model Context Protocol (MCP) filesystem untuk satu folder kerja terisolasi.
2. `prompt-uji-koneksi.md` — Tiga prompt awal untuk memverifikasi koneksi MCP dalam mode read-only.

## Cara Pakai Singkat
1. Salin isi `claude_desktop_config.example.json` ke pengaturan MCP di aplikasi AI desktop (Claude Desktop, Cursor, atau client MCP lain).
2. Ganti `/home/username/dokumen-kerja` dengan path folder khusus yang ingin diizinkan (jangan arahkan ke root home directory).
3. Jalankan prompt uji di `prompt-uji-koneksi.md` untuk memastikan AI hanya membaca folder yang ditentukan.
