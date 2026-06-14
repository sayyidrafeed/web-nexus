# Nexus AI — Frontend

Frontend React untuk Nexus AI, proyek learning AI wrapper — chat AI kaya ChatGPT.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build tool:** Vite
- **Styling:** Tailwind CSS v4
- **Icons:** lucide-react
- **Linting:** oxlint, oxfmt

## Setup

```bash
bun install
```

Salin `.env.example` ke `.env`:

```bash
cp .env.example .env
```

Jalankan dev server:

```bash
bun run dev
```

Aplikasi akan jalan di `http://localhost:5173`.

Pastikan **backend** juga jalan di `http://localhost:3001` (sesuaikan `VITE_API_URL` di `.env` kalau beda port).

## Build

```bash
bun run build
```

Hasil build ada di folder `dist/`.

## Struktur

```
src/
├── main.tsx              # Entry point React
├── App.tsx               # Root component, state management
├── api.ts                # HTTP client ke backend (/chat)
├── types.ts              # Type definitions (Message, ChatResponse)
├── index.css             # Tailwind import
├── components/
│   └── ChatBox.tsx       # UI chat utama
└── assets/
    ├── hero.png
    ├── react.svg
    └── vite.svg
```
