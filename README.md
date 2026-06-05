<div align="center">

<!-- Banner -->
<img src="assets/brand/logo.svg" alt="GunaLab" width="120" />

# **GunaLab — Company Profile Website**

### *Etalase digital resmi untuk inovasi teknologi mutakhir.*

<br />

<!-- Badges -->
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-©_2018–2026-22D3EE)](./LICENSE)
[![Docker](https://img.shields.io/badge/Docker-ready-2496ED?logo=docker&logoColor=white)](./Dockerfile)

<br />

**Dark-mode modern** · **SEO lengkap** · **Hash-routing statis** · **Tanpa backend**

[Tentang](#-tentang) ·
[Fitur](#-fitur-utama) ·
[Quick Start](#-quick-start) ·
[Docker](#-docker) ·
[Struktur](#-struktur-proyek) ·
[Menambah Konten](#-menambah-konten) ·
[Lisensi](#-lisensi)

</div>

---

## ✨ Tentang

**GunaLab** adalah perusahaan yang dikenal luas atas inovasi teknologi mutakhirnya. Website ini berfungsi sebagai **etalase digital resmi** yang memperkenalkan identitas, kapabilitas, dan portofolio GunaLab kepada calon klien, mitra, talenta, dan publik profesional.

Tujuan strategis: membangun otoritas merek, mengakuisisi prospek B2B, dan menyediakan pusat informasi tepercaya tentang layanan serta karya kami.

---

## 🚀 Fitur Utama

| | Fitur | Keterangan |
|---|---|---|
| 🎨 | **Dark-mode modern** | Palet cyan / lime / violet, tipografi ekspresif, layout responsif 360px – 1440px+ |
| 📄 | **9 halaman** | Home, About, Services, Projects, Insights, Contact + detail & 404 |
| 🔍 | **SEO lengkap** | Meta dinamis per halaman, OpenGraph, Twitter Card, JSON-LD `Organization`, `sitemap.xml`, `robots.txt` |
| 🧭 | **Hash routing** | Kompatibel dengan static hosting (Vercel, Netlify, Cloudflare Pages) tanpa konfigurasi server |
| 🛡️ | **Form aman** | Validasi client-side, sanitasi input, honeypot anti-spam |
| 🗺️ | **Peta interaktif** | OpenStreetMap embed di halaman kontak |
| 📰 | **Insight / Blog** | Daftar + halaman detail artikel dengan metadata penulis |
| 🐳 | **Docker-ready** | Multi-stage build, image `~74 MB`, non-root, healthcheck bawaan |
| 🧩 | **Konten terstruktur** | Seed data di `src/data/*.ts` — tanpa CMS, tanpa backend |
| ♿ | **A11y & i18n-aware** | Semantic HTML, `aria` attributes, tautan eksternal `rel="noreferrer noopener"` |

---

## 🧪 Quick Start

### Prasyarat
- **Node.js 20+** dan **npm 10+** (lihat `Dockerfile` untuk versi yang sudah divalidasi)
- Opsional: **Docker 24+** untuk deployment container

### Lokal (npm)

```bash
# 1. Kloning & pasang dependensi
git clone <repo-url> gunalab
cd gunalab
npm install

# 2. Nyalakan dev server dengan HMR
npm run dev          # → http://127.0.0.1:5173

# 3. Build produksi
npm run build        # output ke dist/

# 4. Preview hasil build
npm run preview      # → http://127.0.0.1:4173

# 5. Type-check (tanpa emit)
npm run lint
```

### Perintah tersedia

| Perintah | Fungsi |
|----------|--------|
| `npm run dev` | Vite dev server dengan HMR di port `5173` |
| `npm run build` | TypeScript check + bundle produksi ke `dist/` |
| `npm run preview` | Serve `dist/` di port `4173` untuk smoke-test |
| `npm run lint` | TypeScript check saja (tanpa emit) |

---

## 🐳 Docker

Image multi-stage: **`node:20-alpine`** (build) → **`nginxinc/nginx-unprivileged:1.27-alpine`** (runtime, non-root UID 101).

```bash
# Bangun image
docker build -t gunalab:local .

# Jalankan container
docker run -d --name gunalab -p 8080:8080 gunalab:local
# → http://127.0.0.1:8080

# Atau via docker compose
docker compose up --build -d

# Tail log
docker logs -f gunalab

# Inspect healthcheck
docker inspect --format '{{.State.Health.Status}}' gunalab

# Cleanup
docker stop gunalab && docker rm gunalab
```

**Verifikasi:**

| Endpoint | Ekspektasi |
|----------|-----------|
| `GET /` | `200`, HTML shell SPA |
| `GET /proyek` | `200`, fallback ke `index.html` (React Router) |
| `GET /assets/*.js` | `200`, header `Cache-Control: public, immutable, max-age=31536000` |
| Container user | `uid=101(nginx)` (bukan root) |
| Healthcheck | `Status: healthy` dalam ≤ 10 detik |

---

## 🗂️ Struktur Proyek

```
gunalab/
├── assets/
│   └── brand/                  # logo, OG image (SVG)
├── public/                     # favicon, robots.txt, sitemap.xml
├── src/
│   ├── components/             # layout, ui, home, about, services, projects, insights, contact
│   │   ├── about/              # TeamGrid, Timeline, Values
│   │   ├── contact/            # ContactForm, ContactInfo, OfficeMap
│   │   ├── home/               # Hero, ServicesPreview, ProjectsPreview, Testimonials, CtaBanner
│   │   ├── insights/           # InsightGrid
│   │   ├── layout/             # Footer, Navbar, PageShell
│   │   ├── projects/           # ProjectCard, ProjectGrid
│   │   ├── services/           # ServiceList
│   │   └── ui/                 # BackgroundGrid, Badge, Button, Card, Section
│   ├── data/                   # types + seed data (company, services, projects, insights, team, testimonials)
│   ├── hooks/                  # useMeta, useReveal
│   ├── pages/                  # 9 halaman (Home, About, Services, Projects, ProjectDetail, Insights, InsightDetail, Contact, NotFound)
│   ├── styles/                 # globals.css (Tailwind layers)
│   ├── utils/                  # cn, formatDate
│   ├── App.tsx
│   └── main.tsx
├── .dockerignore
├── .gitignore
├── docker-compose.yml
├── Dockerfile
├── index.html
├── nginx.conf
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig*.json
└── vite.config.ts
```

---

## 🌐 Halaman & Rute

URL menggunakan **hash router** (kompatibel dengan static hosting):

| Path | Halaman |
|------|---------|
| `/` | Home |
| `/#/tentang` | Tentang Kami |
| `/#/layanan` | Layanan |
| `/#/proyek` | Daftar Portofolio |
| `/#/proyek/:slug` | Studi Kasus Proyek |
| `/#/insight` | Daftar Insight |
| `/#/insight/:slug` | Artikel Insight |
| `/#/kontak` | Kontak |
| `*` | 404 Not Found |

---

## ✍️ Menambah Konten

Semua konten disimpan sebagai **data terstruktur** di `src/data/`. Tidak ada CMS, tidak ada backend.

| Ingin menambah… | Edit file |
|------------------|-----------|
| Layanan baru | `src/data/services.ts` |
| Proyek / studi kasus | `src/data/projects.ts` (+ pola visual di `ProjectCard.tsx`) |
| Artikel insight | `src/data/insights.ts` (+ pola visual di `InsightGrid.tsx`) |
| Anggota tim | `src/data/team.ts` |
| Testimoni | `src/data/testimonials.ts` |
| Sejarah, nilai, kontak | `src/data/company.ts` |
| Tipe data bersama | `src/data/types.ts` |

---

## 🎨 Aset & Branding

- **Logo**: [`assets/brand/logo.svg`](./assets/brand/logo.svg), [`logo-mark.svg`](./assets/brand/logo-mark.svg)
- **OG image**: [`assets/brand/og-image.svg`](./assets/brand/og-image.svg) (1200×630)
- **Favicon**: [`public/favicon.svg`](./public/favicon.svg)
- **Aset gambar**: untuk MVP semua placeholder menggunakan **SVG inline**. Untuk produksi, ganti dengan foto asli di `assets/images/`.

---

## 🔍 SEO

- `<title>` & `<meta description>` di-set per halaman via hook `useMeta`
- **OpenGraph** + **Twitter Card** di `index.html`, ditimpa per halaman
- **JSON-LD** `Organization` di `index.html`
- `robots.txt` & `sitemap.xml` tersedia di `public/`

---

## 🔒 Keamanan & Privasi

- ✅ Validasi client-side + **honeypot** di formulir kontak
- ✅ Sanitasi input sebelum render
- ✅ Tidak ada inline event handler
- ✅ Tautan eksternal: `rel="noreferrer noopener"`
- ✅ HTTPS-ready (deploy ke host dengan TLS)
- 📨 Untuk produksi, hubungkan formulir ke endpoint serverless (Web3Forms, Resend, atau Vercel Function)

---

## 🌈 Browser Support

Chrome, Firefox, Safari, Edge (**2 versi terakhir**).
Layout diuji untuk viewport **≥ 360px** (ponsel kecil) hingga **≥ 1440px** (desktop lebar).

---

## 🤝 Kontribusi

1. Fork repositori
2. Buat branch fitur: `git checkout -b feat/nama-fitur`
3. Commit: `git commit -m "feat: deskripsi singkat"`
4. Push & buka Pull Request

Pastikan `npm run lint` dan `npm run build` lulus sebelum mengajukan PR.

---

## 📜 Lisensi

Hak cipta © **2018–2026 GunaLab**. Semua hak dilindungi.

<div align="center">

**[⬆ Kembali ke atas](#-gunalab--company-profile-website)**

Dibuat dengan ❤️ menggunakan React, Vite, dan Tailwind CSS.

</div>
