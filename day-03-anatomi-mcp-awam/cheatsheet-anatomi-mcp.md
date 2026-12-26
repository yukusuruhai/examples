# Cheatsheet Anatomi MCP: Analogi Restoran

| Komponen | Analogi Sehari-hari | Tugas Utama |
|---|---|---|
| **Host** | Ruang Makan | Tempat kita duduk dan mengetik permintaan ke AI |
| **Client** | Pelayan Pencatat | Meneruskan permintaan ke dapur dengan format protokol standar |
| **Server** | Penjaga Gudang Bahan | Mengambil data dari folder/database lokal sesuai izin read-only yang ditetapkan |

## Alur Singkat Saat Kamu Bertanya
1. Kamu mengetik pertanyaan di **Host**.
2. **Client** mengecek daftar tool resmi yang tersedia dari **Server**.
3. **Server** membaca hanya file/data di dalam direktori yang diizinkan, lalu mengembalikan hasilnya.
4. AI menyusun jawaban berdasarkan data nyata tersebut—bukan menebak dari memori lama.

## Mengapa Pemisahan Ini Penting?
AI tidak pernah memegang akses bebas ke seluruh laptopmu. Batas aman dikunci di sisi **MCP Server** (folder terbatas, mode read-only, dan audit log).
