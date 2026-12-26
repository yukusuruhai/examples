# Modul #03: Anatomi MCP untuk Non-Teknis (Host, Client, Server)

Memahami cara kerja Model Context Protocol (MCP) tanpa jargon rumit, supaya kita tahu persis di mana batas keamanan data saat AI mengakses file lokal.

## Tiga Komponen Utama MCP
- **MCP Host:** Aplikasi tempat kita berinteraksi dengan AI (misalnya Claude Desktop, Cursor, atau agent CLI).
- **MCP Client:** Penghubung di dalam Host yang menerjemahkan permintaan model menjadi pemanggilan tool standar.
- **MCP Server:** Program kecil di laptop atau server yang menjaga pintu data (folder, spreadsheet, database) dan hanya melayani operasi yang diizinkan.

Lihat `cheatsheet-anatomi-mcp.md` untuk ringkasan tabel dan contoh alurnya.
