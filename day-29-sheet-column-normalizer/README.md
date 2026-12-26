# Modul #29: Sheet Column Normalizer (Lookup Table CSV + Human Check)

Merapikan satu kolom spreadsheet yang ditulis dengan banyak variasi (nama vendor, divisi, kota, atau produk) menjadi tabel padanan CSV (`nilai_asli,nama_baku,status,alasan`) dengan flag `PERLU_CEK` untuk entitas ambigu sebelum dipakai di `VLOOKUP`/`XLOOKUP`.

## Cara Pakai Aman
1. Mulai dengan 30–50 baris unik pertama agar hasil mudah diaudit manual.
2. Periksa seluruh baris berstatus `PERLU_CEK` sebelum menggabungkan nama perusahaan atau cabang yang berbeda.
3. Simpan hasil padanan di tab terpisah (`Ref_Vendor`) dan pakai `VLOOKUP` di tab utama agar tabel mentah tidak tertimpa.
