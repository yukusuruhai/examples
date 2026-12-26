# Modul #11: Output JSON Tanpa Patah — Schema Validation (Pydantic & Zod)

Mengunci output LLM ke runtime schema validation agar integrasi production tidak rusak oleh format JSON patah, field hilang, atau tipe data yang melenceng.

## Pola Industri: Structured Outputs + Runtime Validation
- **Python:** Pydantic V2 (`schema_validation.py`)
- **TypeScript / Node.js:** Zod (`schema_validation.ts`)

## Manfaat Utama
1. Menjamin payload LLM 100% type-safe sebelum menyentuh database atau API downstream.
2. Mencegah token explosion akibat retry loop tak berujung.
3. Memberikan error deterministic yang mudah diuji dengan unit test.
