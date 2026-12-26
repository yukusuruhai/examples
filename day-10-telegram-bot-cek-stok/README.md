# Modul #10: Bot Telegram Cek Stok Toko dari Google Sheets

Menjawab pertanyaan berulang pelanggan (*"Warna hitam ready?"*, *"Size L masih ada?"*) langsung dari Google Sheets dalam <1 detik, 100% deterministic tanpa biaya server bulanan dan tanpa risiko AI mengarang stok.

## Arsitektur Rp0
1. Staf memperbarui stok lewat HP di **Google Sheets**.
2. **Google Apps Script** (`Code.gs`) menyediakan endpoint HTTP read-only.
3. **Telegram Bot** (`telegram_stock_bot.py`) mengambil data SKU real-time dari endpoint tersebut.

## Langkah Pemasangan
1. Buat Google Sheets dengan header kolom: `SKU`, `Nama Produk`, `Stok`, `Harga Satuan`.
2. Buka **Extensions -> Apps Script**, tempel `Code.gs`, lalu pilih **Deploy -> New deployment** (Web App).
3. Masukkan URL deployment ke `SHEETS_API_URL` di `telegram_stock_bot.py` (simpan token bot di environment variable, bukan hardcoded).
4. Jalankan `python telegram_stock_bot.py`.
