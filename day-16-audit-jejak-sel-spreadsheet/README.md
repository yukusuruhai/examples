# Modul #16: Sitasi Sel Spreadsheet & Local Hash Audit Log

Memaksa setiap angka dalam ringkasan AI menyertakan alamat sel/baris sumbernya dan menyimpan jejak audit lokal yang terkunci hash (`sha256sum`), sehingga laporan selalu bisa ditelusuri ulang.

## Alur Singkat
1. Wajibkan sitasi sel di setiap angka (`[Tab!Sel]` atau `[Baris X, Kolom Y]`).
2. Verifikasi silang angka kunci sebelum laporan dikirim (lihat Modul #22 untuk pre-send audit).
3. Catat baris audit log ke file lokal dengan hash baris sebelumnya.

## Contoh Hash-Chained Log Lokal
```bash
PREV=$(tail -1 jejak.log 2>/dev/null | sha256sum | cut -c1-16)
echo "$(date -I) | ringkasan-omzet | Penjualan!B14 | prev:${PREV:-genesis}" >> jejak.log
```

Lihat `prompt-template.txt` untuk template lengkap.
