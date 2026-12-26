# YukSuruhAI — Katalog Prompt, Script Otomasi & MCP Lokal (#01–#29)

Katalog terbuka berisi template prompt terstruktur, Google Apps Script, script Python/TypeScript, dan konfigurasi Model Context Protocol (MCP) dari **YukSuruhAI** (`shiningnight.biz`). Seluruh materi berlisensi MIT (Rp0) dengan prinsip **deterministic-first**: hitungan pasti pakai formula atau code, AI dipakai di bagian bahasa, klasifikasi, dan sintesis dengan batas verifikasi manusia.

- **Portal Web Interaktif:** [yukusuruhai.github.io/examples](https://yukusuruhai.github.io/examples/)
- **Website Utama & Jalur Pendampingan:** [shiningnight.biz](https://shiningnight.biz/)
- **Unit Implementasi Toko (UMKM Lab):** [shiningnight.biz/umkm](https://shiningnight.biz/umkm)
- **Komunitas Telegram:** [YukSuruhAI Hub](https://t.me/+mYEesFREPu8zOTg9)

---

## Daftar Modul Praktik (#01–#29)

### Fondasi Prompt, MCP Lokal & Script Dasar (#01–#14)

| Modul | Topik & Folder | Track |
|---|---|---|
| **#01** | [Kamus 15 Prompt Kerja Harian (Track 1–3)](./day-01-kamus-prompt-anti-pusing/) | Track 1, 2, 3 |
| **#02** | [Konfigurasi Dasar MCP Filesystem Lokal](./day-02-pengenalan-mcp-tanpa-copas/) | Track 1 & 2 |
| **#03** | [Anatomi MCP untuk Non-Teknis (Host, Client, Server)](./day-03-anatomi-mcp-awam/) | Track 1 |
| **#04** | [Kontrak Fakta Toko Online (CS Anti-Halusinasi)](./day-04-mcp-bisnis-anti-halusinasi/) | Track 2 |
| **#05** | [Checklist Keamanan MCP (Read-Only & Isolasi Folder)](./day-05-keamanan-mcp-read-only/) | Track 2 & 3 |
| **#06** | [Minimal MCP Server dalam 30 Baris Code (TS & Python)](./day-06-mcp-server-30-baris/) | Track 3 |
| **#07** | [Starter Kit MCP 30 Menit](./day-07-rangkuman-starter-kit-mcp/) | Semua Track |
| **#08** | [Pipeline Notulensi Rapat & Action Items (Prompt + Python CLI)](./day-08-notulensi-rapat/) | Track 1 |
| **#09** | [Ekstraksi Foto Nota & Struk ke Google Sheets](./day-09-nota-to-sheets/) | Track 2 |
| **#10** | [Bot Telegram Cek Stok Toko dari Google Sheets](./day-10-telegram-bot-cek-stok/) | Track 2 |
| **#11** | [Strict JSON Schema Validation (Pydantic & Zod)](./day-11-json-schema-pydantic-zod/) | Track 3 |
| **#12** | [Local Model Rp0 via Ollama & Dual-Tier Routing](./day-12-ollama-local-model-rp0/) | Track 3 |
| **#13** | [Sortir Otomatis Folder Downloads (Dry-Run First)](./day-13-sortir-folder-downloads/) | Track 1 & 2 |
| **#14** | [Paket Persiapan Senin: 7 Prompt & SOP Spreadsheet](./day-14-persiapan-senin-7-prompt-sop/) | Track 1 & 2 |

### Audit Data, Workflow Spreadsheet & Guardrail Agent (#15–#29)

| Modul | Topik & Folder | Track |
|---|---|---|
| **#15** | [Ringkasan Dokumen Lokal Rp0 (Ollama + MCP Filesystem)](./day-15-local-ollama-mcp-starter/) | Track 1 |
| **#16** | [Sitasi Sel Spreadsheet & Local Hash Audit Log](./day-16-audit-jejak-sel-spreadsheet/) | Track 1 |
| **#17** | [MCP Gudang Lokal: Inspeksi CSV & Script Restock Deterministic](./day-17-umkm-mcp-restock-recap/) | Track 2 |
| **#18** | [Production-Ready Read-Only MCP Tool Contract (Zod + Vitest)](./day-18-mcp-readonly-tool-contract-designer/) | Track 3 |
| **#19** | [Laporan Pagi Lintas 3 Sheet (Pre-Computed Totals + Briefing AI)](./day-19-laporan-pagi-lintas-sheet/) | Track 2 |
| **#20** | [Weekly Automation Retro dari Local Logs](./day-20-weekly-automation-retro-from-local-logs/) | Track 1 & 3 |
| **#21** | [AI Work Log: Pencatat Jejak Kerja Harian (Internal Audit)](./day-21-pencatat-jejak-kerja-ai-jujur/) | Track 1 |
| **#22** | [Pre-Send Fact-Check: Audit Ringkasan AI ke Sheet Asli](./day-22-cek-angka-ringkasan-sebelum-kirim/) | Track 1 |
| **#23** | [Claim Labeling Anti-Halusinasi ("Boleh Bilang Tidak Tahu")](./day-23-label-klaim-anti-halusinasi/) | Track 1 |
| **#24** | [Restock Mingguan Google Sheets (Formula Deterministic + AI Risk Review)](./day-24-asisten-restock-mingguan-sheet/) | Track 2 |
| **#25** | [Hash-Chained Agent Action Ledger (JSONL + SHA-256 Verifier)](./day-25-arsitek-ledger-aksi-agent-hash-chain/) | Track 3 |
| **#26** | [Rencana Latihan AI 7 Hari untuk Non-Teknis (Rp0)](./day-26-pemandu-7-hari-ai-non-teknis/) | Track 1 |
| **#27** | [AI Disclosure Statement: Kalimat Transparansi ke Klien & Publik](./day-27-penanda-kontribusi-ai-jujur/) | Track 1 |
| **#28** | [Weekly Kickoff Capacity Triage (Maksimal 3 Prioritas)](./day-28-weekly-kickoff-triage-sheet/) | Track 1 |
| **#29** | [Sheet Column Normalizer (Lookup Table CSV + Human Check)](./day-29-sheet-column-normalizer/) | Track 1 |

---

## Regenerasi & Verifikasi Portal Web

Portal `index.html` di-generate secara deterministic dari file sumber di folder `day-01-*` hingga `day-29-*` agar tidak pernah terjadi split-brain atau salinan terpotong:

```bash
node scripts/build-portal.mjs
node scripts/verify-portal.mjs
```
