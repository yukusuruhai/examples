# Modul #17: MCP Gudang Lokal — Inspeksi CSV & Script Restock Deterministic

Menghubungkan file ekspor stok dan penjualan toko lewat MCP filesystem read-only, lalu menghasilkan script Python deterministic untuk menghitung prioritas restock tanpa membiarkan LLM menebak hitungan pembagian.

## Prinsip Deterministic-First
LLM membaca struktur file CSV via MCP untuk memetakan nama kolom dan anomali data, sementara seluruh perhitungan rata-rata harian dan estimasi stok habis dieksekusi oleh script Python yang 100% pasti.

## Alur Singkat
1. Ekspor `stok.csv` dan `penjualan.csv` ke folder terisolasi `~/Toko/Stok`.
2. Hubungkan folder tersebut dalam mode read-only via `@modelcontextprotocol/server-filesystem`.
3. Jalankan `prompt-template.txt` untuk memverifikasi schema kolom dan menghasilkan script restock lokal.
