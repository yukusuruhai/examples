#!/usr/bin/env bash
set -euo pipefail

MODEL_NAME="${1:-qwen2.5:7b}"

echo "=== Setup Local Model via Ollama (YukSuruhAI Modul #12) ==="

if ! command -v ollama >/dev/null 2>&1; then
  echo "Installing Ollama..."
  curl -fsSL https://ollama.com/install.sh | sh
else
  echo "Ollama already installed."
fi

echo "Pulling model: ${MODEL_NAME}..."
ollama pull "${MODEL_NAME}"

echo ""
echo "Quick health check:"
ollama run "${MODEL_NAME}" "Jawab dalam 1 kalimat singkat: Ollama lokal siap dipakai."

echo ""
echo "Ready. Local REST endpoint: http://localhost:11434"
