# Template Prompt: Ekstraksi Foto Nota & Struk ke JSON (Modul #09)

Gunakan bersama foto struk/nota pada model Vision modern (aktif di mode Structured Outputs / JSON mode jika tersedia).

```text
Tugas: Ekstrak data transaksi dari foto struk/nota yang dilampirkan ke dalam JSON valid sesuai schema di bawah.

Aturan ketat:
- Hanya baca angka dan teks yang terlihat jelas di foto.
- Jika suatu angka atau field buram, terpotong, atau tidak tercetak, isi null (dilarang menebak).
- Jangan menghitung ulang atau mengoreksi total di dalam JSON; salin angka persis seperti tercetak, lalu set "needs_manual_check": true jika ada bagian yang ragu atau tidak jelas.
- Output HANYA JSON valid tanpa teks pengantar.

Schema JSON:
{
  "tanggal": "YYYY-MM-DD | null",
  "nama_toko": "string | null",
  "kategori": "Konsumsi | Operasional | Transportasi | Logistik | Lainnya",
  "daftar_barang": [
    {
      "nama": "string",
      "qty": "number | null",
      "harga_satuan": "number | null",
      "subtotal": "number | null"
    }
  ],
  "pajak": "number | null",
  "total_akhir": "number | null",
  "metode_bayar": "CASH | QRIS | DEBIT | KREDIT | TRANSFER | UNKNOWN",
  "nomor_struk": "string | null",
  "needs_manual_check": "boolean",
  "catatan_ketidakjelasan": "string | null"
}
```

## Catatan Praktik
- Jangan pernah langsung mempercayai hasil OCR untuk uang kas tanpa rumus cek di Google Sheets (`SUM(subtotal) + pajak == total_akhir`).
- Kirim hasil JSON yang lolos verifikasi ke webhook `Code.gs` di folder ini.
