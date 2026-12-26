# Modul #06: Minimal MCP Server dalam 30 Baris Code (TS & Python)

Contoh minimal membangun server **Model Context Protocol (MCP)** untuk menghubungkan AI ke data inventori lokal secara read-only.

## Mengapa MCP?
Tanpa tool contract, AI hanya menebak stok dari memori. Dengan MCP, AI memanggil fungsi deterministic (`cek_stok_produk`) sehingga angka stok dan harga selalu berasal dari sumber data nyata.

## Cara Menjalankan

### TypeScript / Node.js
```bash
pnpm add @modelcontextprotocol/sdk
npx tsx server.ts
```

### Python
```bash
pip install mcp
python server.py
```

### Konfigurasi di Client MCP (Claude Desktop / Cursor)
```json
{
  "mcpServers": {
    "yuksuruhai-inventory": {
      "command": "python",
      "args": ["/path/ke/day-06-mcp-server-30-baris/server.py"]
    }
  }
}
```

Setelah aktif, uji dengan pertanyaan: *"Berapa stok KEMEJA-01 sekarang?"*. Untuk hardening tingkat production (Zod schema validation, path guard, dan Vitest suite), lanjutkan ke Modul #18.
