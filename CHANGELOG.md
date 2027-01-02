# Changelog

Seluruh perubahan penting pada proyek portofolio **M Taufik Iqbal** dicatat dalam berkas ini.

## [2.2.0] - 2027-01-02

### Added
- **Callsight** (`callsight`): plugin Claude Code dengan indeks kode lokal Rust + SQLite, menjadi proyek unggulan ke-15, lengkap dengan kapabilitas baru di `/skills`.
- Live demo kelima: `Credit-Risk-Dynamics-Explainable-AI` (mode showcase simulasi).

### Changed
- Bahasa utama, bintang, tanggal dibuat, dan tanggal pembaruan semua proyek disamakan dengan GitHub API (51 repositori publik).
- Isi proyek disesuaikan dengan README terbaru: `AutomatedGraph`, `Enterprise-RAG`, `OmniMed-Insight`, BESS Optimizer, `AeghisChain`, `LMS`, `Medchain`, dan `Harvest_Drone`.
- Kartu *Latest Public Build*, jumlah live demo, dan jumlah proyek kini dihitung dari data, bukan ditulis manual.

### Fixed
- URL situs bawaan (canonical, Open Graph, sitemap) kini mengarah ke `portofolio-mocha-five-23.vercel.app`; sebelumnya menunjuk ke domain milik orang lain.

## [2.1.0] - 2026-12-29

### Added
- **Sinkronisasi GitHub Terbaru (46+ Repositori Publik, 14 Sistem Unggulan)**:
  - Menambahkan **AEGISCHAIN — OmniChain Sentinel** (`AeghisChain`: auditor keamanan smart contract 10-crate Rust + Next.js 15, Solidity/Anchor, EIP-1967, Chainlink oracle, Ollama lokal anti-halusinasi, Sepolia monitor, SARIF 2.1.0).
  - Menambahkan **DroneStackBridge (iOS)** (`DroneStackBridge-iOS`: jembatan native Swift/DJI Mobile SDK ke `rosbridge_server` dan batch photo stitching `Harvest_Drone`).
- **Desain Hero Asimetris & Grid Arsitektural**: Menambahkan `.bg-editorial-grid`, `.bg-hero-spotlight`, dan kartu sorotan *Latest Public Build* (`AEGISCHAIN`) di samping headline utama.
- **Deep-Link Filter Teknologi (`?q=`)**: Setiap pill teknologi di beranda kini dapat diklik untuk langsung memfilter `/projects`, dibungkus `<Suspense>` agar tetap SSG/ISR.
- **Share Link & Layer Arsitektur Bernomor**: Tombol `SHARE` salin tautan di header detail proyek serta kartu arsitektur berlabel `LAYER 01`–`04`.
- **Interactive Domain Tabs di `/skills`**: Filter domain keahlian interaktif dengan jumlah kapabilitas dinamis serta penambahan keahlian Smart Contract Auditing & DJI SDK Bridge.
- **Navigasi & Footer Polish**: Garis bawah Platinum pada menu aktif di `Navbar` dan baris navigasi internal di `Footer`.

### Fixed
- Menyelaraskan angka repositori publik menjadi angka publik terverifikasi (`46+`, tidak memasukkan repositori privat) serta menghitung jumlah proyek unggulan (`14`) secara dinamis di seluruh komponen.

## [2.0.0] - 2026-12-16

### Added
- **Sinkronisasi GitHub Terbaru (61+ Repositori Publik)**: Menambahkan `OmniToken` (Rust/Axum LLM Token Optimization Gateway & MCP Server) dan `Credit-Risk-Dynamics-Explainable-AI` (TreeSHAP, Split Conformal 90% CI & IFRS-9 ECL) ke katalog 12 proyek unggulan.
- **Command Palette (`Ctrl+K` / `⌘K`)**: Pencarian cepat halaman, 12 proyek, dan tautan sosial langsung dari keyboard maupun Navbar.
- **Project Image Lightbox & Adjacent Navigation**: Pratinjau tangkapan layar proyek layar penuh serta navigasi *Previous / Next* pada halaman detail proyek.
- **Filter & Sortir Proyek**: Toggle *Live Demo Only* dan pengurutan (*Featured*, *Latest Updated*, *Most Stars*).
- **Interactive Certifications**: Filter penerbit (BNSP, Google, NVIDIA, Cisco) dan salin ID kredensial satu klik.
- **UX & Aksesibilitas**: `ScrollProgressBar`, `BackToTop`, *Quick Topic Presets* di halaman kontak, one-click copy email di Footer, dan mode cetak resume PDF di `/about`.
- **SEO Structured Data**: Menambahkan `SoftwareSourceCode` JSON-LD di setiap `/projects/[slug]` dan `knowsAbout` pada `Person` JSON-LD.
- **Unit Tests**: Menambahkan cakupan uji untuk `cn`, `formatDate`, `generateProjectJsonLd`, dan inferensi kategori `OmniToken` / `Credit-Risk-Dynamics`.

## [1.5.0] - 2026-12-10

### Changed
- Redesain editorial **Obsidian (`#080808`) / Platinum (`#C5C5C5`)** dengan tipografi **Manrope** dan urutan beranda `01 · About` → `02 · Selected Work` → `03 · Expertise` → `04 · Contact`.
- Menambahkan tangkapan layar aplikasi asli untuk `AutomatedGraph`, `Enterprise RAG`, `OmniMed-Insight`, `AI Algorithmic Trading & BESS Optimizer`, `LMS`, dan `Medchain`.
- Menambahkan profil LinkedIn, pendidikan UNIKOM (IPK 3.39), pengalaman Kemendikbud Bandung, serta 8 sertifikasi resmi.
