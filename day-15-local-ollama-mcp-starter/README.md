# Modul #15: Ringkasan Dokumen Lokal Rp0 (Ollama + MCP Filesystem)

Menjalankan ringkasan dan ekstraksi action items untuk dokumen kerja lokal secara 100% offline memakai Ollama + MCP filesystem server (0 byte cloud egress, biaya token Rp0).

## Alur Singkat
1. Install Ollama dan pull model lokal 7B–14B (misal `ollama pull qwen2.5:7b` atau model Ollama pilihanmu).
2. Hubungkan satu folder terisolasi lewat `@modelcontextprotocol/server-filesystem` (lihat Modul #02 & #05).
3. Jalankan prompt di `prompt-template.txt` untuk mendapatkan ringkasan bersumber kutipan asli.

## Contoh Perintah Lokal
```bash
npx -y @modelcontextprotocol/server-filesystem ~/ruang-kerja-ai
ollama run qwen2.5:7b < prompt-template.txt
```

Lihat `prompt-template.txt` untuk template siap salin.
