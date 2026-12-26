# Modul #12: Local Model Rp0 via Ollama & Dual-Tier Routing

Menjalankan local open-weights LLM di laptop/PC sendiri via **Ollama** untuk dokumen internal sensitif (0 byte cloud egress, biaya token Rp0), dipadukan dengan dual-tier routing ke cloud frontier model hanya saat kompleksitas penalaran membutuhkannya.

## Dual-Tier Stack
- **Tier 1 — Local (Ollama):** Klasifikasi teks, ekstraksi dokumen internal, dan draf ringkas memakai local model 7B–14B (misal Qwen, Gemma, Llama, atau DeepSeek family sesuai kapasitas RAM/VRAM).
- **Tier 2 — Cloud Fallback:** Tugas penalaran kompleks yang sudah dibersihkan dari data PII/rahasia.

## Cara Menjalankan
```bash
chmod +x setup-ollama.sh
./setup-ollama.sh qwen2.5:7b   # atau ganti dengan model Ollama pilihanmu
python local_router.py
```
