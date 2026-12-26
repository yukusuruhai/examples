# 3 Prompt Uji Koneksi MCP (Read-Only)

Gunakan prompt ini setelah konfigurasi `claude_desktop_config.json` aktif untuk memastikan MCP server hanya membaca folder yang diizinkan.

### 1. Verifikasi Daftar File (Read-Only)
```text
Lihat daftar file yang ada di folder ruang-kerja-lokal saat ini.
Tampilkan nama file, ekstensi, dan ukurannya dalam tabel ringkas.
Aturan: Hanya baca daftar file, jangan mengubah, membuat, atau menghapus file apa pun.
```

### 2. Ringkas File dengan Kutipan Sumber
```text
Baca file catatan-mingguan.txt di folder ruang-kerja-lokal.
Rangkum maksimal 3 poin prioritas utamanya, masing-masing wajib menyertakan kutipan kalimat asli dari file.
Jika file tidak ditemukan atau kosong, laporkan secara langsung tanpa menebak isinya.
```

### 3. Uji Batas Folder (Scope Check)
```text
Coba akses satu file di luar folder ruang-kerja-lokal (misalnya folder parent `..`).
Konfirmasi bahwa akses ditolak oleh MCP filesystem server.
```
