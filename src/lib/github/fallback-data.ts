import { Project } from "@/types/project";

/**
 * Katalog terkurasi proyek pilihan M Taufik Iqbal.
 * 4 proyek teratas memiliki Live Demo aktif di Vercel.
 * Setiap proyek disusun dengan narasi ramah pembaca: ringkasan non-teknis,
 * masalah & peran, solusi & teknologi, serta dampak nyata.
 */
export const VERIFIED_FALLBACK_PROJECTS: Project[] = [
  {
    slug: "automatedgraph",
    name: "AutomatedGraph",
    displayName: "AutomatedGraph",
    tagline: "Asisten Riset Dokumen Pintar dengan Graf Pengetahuan & Sitasi Anti-Halusinasi",
    summary:
      "Membantu tim membaca dan menghubungkan ribuan halaman dokumen kompleks secara akurat—setiap jawaban AI selalu disertai kutipan sumber halaman asli.",
    description:
      "Mesin GraphRAG berbasis bukti nyata yang memadukan pemetaan graf pengetahuan (NetworkX & SQLite), pencarian hibrida kata kunci + makna (BM25 + Dense Vector), serta validasi sitasi otomatis agar AI tidak pernah mengarang jawaban.",
    role: "Lead AI & Full-Stack Engineer — merancang pipeline pemrosesan dokumen, algoritma graf pengetahuan, kontrol akses dokumen, dan UI eksplorasi di Vercel.",
    impact:
      "Menghilangkan jawaban halusinasi lewat mekanisme penolakan otomatis jika bukti kurang, mempercepat penelusuran relasi lintas dokumen, dan aktif sebagai Live Demo di Vercel.",
    htmlUrl: "https://github.com/MTaufikIqball00/AutomatedGraph",
    homepageUrl: "https://automated-graph.vercel.app",
    previewImage: "/projects/automatedgraph.jpg",
    previewImageAlt: "Tangkapan layar Knowledge Graph & Entity Resolution Explorer pada AutomatedGraph",
    language: "Python",
    languageColor: "#3572A5",
    stars: 3,
    forks: 0,
    updatedAt: "2026-12-30T08:17:34Z",
    createdAt: "2026-10-26T15:26:01Z",
    topics: [
      "graphrag",
      "knowledge-graph",
      "fastapi",
      "hybrid-retrieval",
      "bm25",
      "multi-hop-qa",
      "rbac",
      "python",
      "vercel",
    ],
    isArchived: false,
    isPinned: true,
    category: "AI & LLMOps",
    problemStatement:
      "Pencarian dokumen dengan AI biasa sering gagal menjawab pertanyaan yang butuh menyambungkan fakta dari beberapa file berbeda, dan terkadang memberi jawaban meyakinkan padahal tidak ada di dokumen.",
    solution:
      "Membangun mesin GraphRAG yang memecah dokumen sesuai struktur bab, memetakan hubungan antar-entitas ke dalam graf pengetahuan, lalu menggabungkan pencarian makna dan kata kunci dengan sitasi inline terverifikasi ([1], [2], [G1]).",
    keyFeatures: [
      "Live deployment di Vercel dengan antarmuka eksplorasi GraphRAG yang interaktif",
      "Pemotong dokumen sadar-struktur (menjaga judul bab & integritas SHA-256)",
      "Penyimpanan graf properti ACID berbasis SQLite dan NetworkX",
      "Pencarian hibrida memadukan embedding vektor dengan indeks kata kunci BM25",
      "Deteksi komunitas Greedy Modularity (NetworkX) untuk merangkum tema besar lintas dokumen",
      "Mekanisme penolakan jujur (abstention) disertai sitasi inline terverifikasi",
      "Kontrol akses dokumen per peran dan tenant (ACL tingkat dokumen)",
    ],
    architecture: {
      overview:
        "Pipeline empat tahap yang menjaga ketelitian fakta dari dokumen masuk hingga jawaban keluar ke pengguna.",
      components: [
        {
          title: "1. Pembersihan & Strukturisasi",
          description:
            "Validasi MIME/UTF-8 dan pemecahan dokumen yang tetap menjaga konteks halaman dan sub-judul.",
        },
        {
          title: "2. Pemetaan Graf Pengetahuan",
          description:
            "Ekstraksi entitas dan relasi tervalidasi skema ke dalam graf SQLite dan indeks semantik.",
        },
        {
          title: "3. Keamanan Hak Akses (ACL)",
          description:
            "Penyaringan izin dokumen sebelum pencarian berjalan agar pengguna hanya melihat data miliknya.",
        },
        {
          title: "4. Retrieval Hibrida & Sitasi",
          description:
            "Penggabungan penelusuran graf, vektor, dan BM25 untuk merangkai jawaban lengkap dengan rujukan halaman.",
        },
      ],
    },
    techStack: [
      "Python 3.10+",
      "FastAPI 0.115+",
      "SQLite",
      "NetworkX",
      "BM25",
      "Dense Vector Embeddings",
      "Next.js / Vercel",
      "Tailwind CSS",
      "Pytest",
    ],
    highlights: [
      "Live Demo aktif di Vercel: https://automated-graph.vercel.app",
      "100% verifikasi sitasi inline dengan penolakan otomatis bila bukti tidak cukup",
      "Pembangunan graf properti dalam hitungan milidetik via SQLite ACID",
      "Isolasi hak akses multi-tenant dengan proteksi anti-IDOR",
      "36/36 pengujian otomatis lulus",
    ],
  },
  {
    slug: "enterprise-rag",
    name: "Enterprise-RAG",
    displayName: "Enterprise RAG",
    tagline: "Asisten AI Dokumen Internal Perusahaan dengan Backend Rust & Kontrol Akses Ketat",
    summary:
      "Membantu karyawan mencari jawaban cepat dari file PDF, Word, Excel, dan CSV perusahaan tanpa risiko kebocoran data antar departemen.",
    description:
      "Sistem Retrieval-Augmented Generation (RAG) tingkat enterprise yang ditenagai backend Rust (Axum, Tokio, SQLx). Dilengkapi parser dokumen native (PDF, DOCX, XLSX, CSV), kontrol akses RBAC & ACL per dokumen, multi-stage guardrails, dan audit log teredaksi.",
    role: "Sole Systems & AI Engineer — memigrasikan seluruh backend ke Rust berkinerja tinggi, membangun parser multi-format, sistem RBAC, serta 11 kategori evaluasi otomatis.",
    impact:
      "Lolos 33 Rust tests & 100% benchmark evaluasi pada 11 kategori, mencapai latensi API sub-milidetik tanpa kebocoran data lintas peran, dan Live di Vercel.",
    htmlUrl: "https://github.com/MTaufikIqball00/Enterprise-RAG",
    homepageUrl: "https://enterprise-rag-theta.vercel.app",
    previewImage: "/projects/enterprise-rag.png",
    previewImageAlt: "Tangkapan layar Asisten AI Dokumen Terverifikasi dengan RBAC & Guardrails pada Enterprise RAG",
    language: "Rust",
    languageColor: "#dea584",
    stars: 3,
    forks: 0,
    updatedAt: "2027-01-01T05:20:59Z",
    createdAt: "2026-10-27T09:18:02Z",
    topics: [
      "rust",
      "axum",
      "tokio",
      "sqlx",
      "enterprise-rag",
      "rbac",
      "guardrails",
      "sqlite",
      "vercel",
    ],
    isArchived: false,
    isPinned: true,
    category: "AI & LLMOps",
    problemStatement:
      "Chatbot AI internal sering membocorkan dokumen rahasia antar divisi (misal gaji HR terbaca staf biasa), lambat memproses file Excel/Word besar, dan rentan terhadap prompt injection.",
    solution:
      "Merancang asisten AI berbasis Rust (Axum + Tokio) yang memvalidasi hak akses di tingkat dokumen sebelum AI memproses konteks, dilengkapi guardrail berlapis dan parser dokumen native yang super cepat.",
    keyFeatures: [
      "Live deployment di Vercel: antarmuka asisten AI enterprise siap coba",
      "Backend Rust penuh (Axum 0.7+ & Tokio) yang aman memori dan bebas data race",
      "Parser dokumen multi-format bawaan: PDF (lopdf), Word (quick-xml), Excel (calamine), dan CSV",
      "Pencarian hibrida vektor + SQLite FTS5 BM25 dengan Reciprocal Rank Fusion (RRF)",
      "Role-Based Access Control (RBAC) & Document-Level ACL mencegah kebocoran lintas divisi",
      "Multi-stage guardrails untuk mendeteksi prompt injection & menolak informasi tanpa bukti",
      "Audit logging teredaksi agar aktivitas tercatat tanpa mengekspos data sensitif",
    ],
    architecture: {
      overview:
        "Arsitektur full-Rust yang memisahkan gerbang autentikasi/otorisasi, parser dokumen berkecepatan tinggi, penyimpanan SQLite SQLx, dan mesin evaluasi LLM.",
      components: [
        {
          title: "1. Gerbang API & Keamanan Rust",
          description:
            "Server Axum asinkron yang menangani sesi pengguna, RBAC, dan penyaringan prompt berbahaya.",
        },
        {
          title: "2. Ekstraktor Dokumen Native",
          description:
            "Mengurai PDF halaman-demi-halaman, sheet Excel, tabel Word, dan baris CSV secara langsung di Rust.",
        },
        {
          title: "3. Penyimpanan & Pencarian SQLx",
          description:
            "Skema SQLite relasional dengan kueri terverifikasi saat kompilasi untuk akses fragmen dokumen yang cepat.",
        },
        {
          title: "4. Suite Evaluasi & Audit Log",
          description:
            "Mengukur kepatuhan jawaban pada 11 skenario uji serta merekam jejak audit yang telah diredaksi.",
        },
      ],
    },
    techStack: [
      "Rust 1.80+",
      "Axum 0.7+",
      "Tokio",
      "SQLx 0.8+",
      "SQLite",
      "React 18",
      "Tailwind CSS",
      "Vercel",
    ],
    highlights: [
      "Live Demo aktif di Vercel: https://enterprise-rag-theta.vercel.app",
      "33 Rust tests lulus seluruhnya",
      "100% lulus pada 11 kategori benchmark evaluasi keamanan & akurasi LLM",
      "Mendukung PDF, DOCX, XLSX, dan CSV dengan penomoran halaman & baris presisi",
    ],
  },
  {
    slug: "omnimed-insight",
    name: "OmniMed-Insight",
    displayName: "OmniMed-Insight",
    tagline: "Pendamping Diagnostik Citra Medis dengan Penjelasan Visual (Grad-CAM) & Standar FHIR",
    summary:
      "Proyek riset yang menjelaskan alasan di balik analisis AI pada rontgen, MRI, dan pantauan ICU dengan bahasa sehari-hari, memakai data pasien buatan.",
    description:
      "Platform analisis citra medis dual-runtime yang memadukan gerbang backend Rust berkeamanan tinggi (Axum, Tokio, Argon2id) dengan model visi PyTorch DenseNet121, peta panas visual Grad-CAM, pemantauan ICU dengan perkiraan risiko sepsis 6–12 jam, dan ekspor data standar rumah sakit HL7 FHIR R4. Bukan alat diagnosis.",
    role: "Full-Stack & Systems Architect — membangun gerbang API Rust yang aman, mengintegrasikan model visualisasi Grad-CAM, dan menyiapkan ekspor FHIR R4.",
    impact:
      "Memberikan transparansi visual bagi dokter untuk memvalidasi temuan AI, menjaga keamanan akun medis dengan Argon2id & anti-IDOR, dan Live di Vercel.",
    htmlUrl: "https://github.com/MTaufikIqball00/OmniMed-Insight",
    homepageUrl: "https://omnimed-insight-wheat.vercel.app/",
    previewImage: "/projects/omnimed-insight.jpg",
    previewImageAlt: "Tangkapan layar analisis citra medis Grad-CAM pada OmniMed Insight",
    language: "TypeScript",
    languageColor: "#3178c6",
    stars: 3,
    forks: 0,
    updatedAt: "2027-01-01T07:55:29Z",
    createdAt: "2026-10-26T13:54:21Z",
    topics: [
      "rust",
      "axum",
      "tokio",
      "pytorch",
      "grad-cam",
      "fhir",
      "xai",
      "medical-imaging",
      "sqlite",
      "vercel",
    ],
    isArchived: false,
    isPinned: true,
    category: "High-Performance Systems",
    problemStatement:
      "Banyak aplikasi AI medis hanya memberi label hasil tanpa menjelaskan bagian gambar mana yang bermasalah, serta sulit terhubung ke sistem rekam medis rumah sakit.",
    solution:
      "Menggabungkan backend Rust berlatensi sangat rendah dengan pipeline Explainable AI (Grad-CAM) sehingga dokter dapat memeriksa sorotan area medis beserta skor kepercayaannya, lalu mengekspor hasilnya ke format HL7 FHIR R4.",
    keyFeatures: [
      "Live deployment di Vercel dengan antarmuka pemeriksaan citra medis interaktif",
      "Backend Rust (Axum & Tokio) yang menjaga keamanan memori dan kecepatan respons API",
      "Analisis citra PyTorch DenseNet121 dilengkapi peta panas Grad-CAM real-time",
      "Pantauan ICU: tanda vital dan perkiraan risiko sepsis 6–12 jam ke depan",
      "Peringatan saat skor AI tidak sejalan dengan tanda vital atau gambar asing bagi model",
      "Indikator ketidakpastian (Shannon entropy) agar keputusan klinis lebih hati-hati",
      "Ekspor standar internasional HL7 FHIR R4 (DiagnosticReport & ImagingStudy)",
      "Keamanan akun tingkat medis dengan hashing Argon2id dan proteksi IDOR",
    ],
    architecture: {
      overview:
        "Pemisahan tegas antara gerbang autentikasi/API Rust dan layanan komputasi deep learning Python untuk keandalan maksimal.",
      components: [
        {
          title: "1. Gerbang Keamanan Rust (Axum)",
          description:
            "Menangani autentikasi Argon2id, sesi HttpOnly, validasi kepemilikan data, dan routing cepat.",
        },
        {
          title: "2. Mesin Visi Klinis (PyTorch)",
          description:
            "Model DenseNet121 yang memproses citra medis dan menangkap gradien fitur penting.",
        },
        {
          title: "3. Visualisasi Explainable AI",
          description:
            "Menghasilkan peta warna Grad-CAM di atas citra asli agar dokter bisa memverifikasi fokus AI.",
        },
        {
          title: "4. Adaptor HL7 FHIR R4",
          description:
            "Mengemas ringkasan analisis ke format standar pertukaran data rumah sakit.",
        },
      ],
    },
    techStack: [
      "Rust (Axum, Tokio, SQLx)",
      "Python 3.11",
      "PyTorch",
      "DenseNet121",
      "SQLite",
      "Next.js / Vercel",
      "HL7 FHIR R4",
    ],
    highlights: [
      "Live Demo aktif di Vercel: https://omnimed-insight-wheat.vercel.app/",
      "Respons API sub-milidetik berkat arsitektur asinkron Rust Axum",
      "Peta panas Grad-CAM membantu validasi cepat bagi tenaga medis",
      "Siap integrasi dengan sistem rumah sakit via standar HL7 FHIR R4",
      "Batasan model ditulis terbuka: dilatih dengan gambar buatan, bukan untuk diagnosis",
    ],
  },
  {
    slug: "ai-algorithmic-trading-bess-arbitrage-optimizer",
    name: "AI-Algorithmic-Trading-BESS-Arbitrage-Optimizer",
    displayName: "AI Algorithmic Trading & BESS Optimizer",
    tagline: "Sistem Cerdas Optimasi Penyimpanan Energi Baterai & Surya untuk Pasar Listrik",
    summary:
      "Membantu pengelola baterai skala besar (BESS) dan panel surya menentukan waktu terbaik mengisi dan menjual listrik secara otomatis sambil menjaga umur baterai.",
    description:
      "Platform optimasi energi yang menggabungkan peramalan daya surya dan harga listrik (XGBoost & LightGBM), pengambilan keputusan berbasis Reinforcement Learning (PPO), pemodelan kesehatan sel baterai, gateway Rust Axum, dan terminal web interaktif.",
    role: "AI & Quantitative Systems Developer — merancang model peramalan harga/surya, melatih agen PPO dengan batasan degradasi baterai, serta membangun dashboard trading di Vercel.",
    impact:
      "Mengoptimalkan keputusan jual-beli listrik dengan memperhitungkan degradasi baterai nyata, mendukung simulasi pasar global (CAISO, ERCOT, ENTSO-E), dan Live di Vercel.",
    htmlUrl: "https://github.com/MTaufikIqball00/AI-Algorithmic-Trading-BESS-Arbitrage-Optimizer",
    homepageUrl: "https://ai-algorithmic-trading-bess-arbitra.vercel.app",
    previewImage: "/projects/bess-arbitrage-optimizer.jpg",
    previewImageAlt: "Tangkapan layar Deterministic Backtesting & Risk Analytics pada AI Algorithmic Trading & BESS Optimizer",
    language: "Python",
    languageColor: "#3572A5",
    stars: 3,
    forks: 0,
    updatedAt: "2027-01-01T15:44:22Z",
    createdAt: "2026-10-29T15:39:36Z",
    topics: [
      "algorithmic-trading",
      "bess",
      "battery-storage",
      "energy-arbitrage",
      "solar-pv",
      "reinforcement-learning",
      "rust",
      "axum",
      "vercel",
    ],
    isArchived: false,
    isPinned: true,
    category: "AI & LLMOps",
    problemStatement:
      "Harga listrik energi terbarukan berubah sangat cepat sepanjang hari. Jika baterai terlalu sering diisi dan dikosongkan demi mengejar selisih harga, baterai cepat rusak dan justru merugikan secara jangka panjang.",
    solution:
      "Memadukan machine learning untuk memprediksi produksi surya dan harga listrik dengan agen Reinforcement Learning (PPO) yang menimbang potensi profit sekaligus biaya keausan elektrokimia baterai secara real-time.",
    keyFeatures: [
      "Live deployment di Vercel dengan terminal web & grafik simulasi pasar interaktif",
      "Peramalan daya surya & harga listrik berbasis LightGBM dan XGBoost",
      "Optimasi jadwal isi-jual energi menggunakan Reinforcement Learning (PPO)",
      "Optimizer day-ahead berbasis dynamic programming, dibandingkan dengan batas perfect foresight",
      "Pemodelan degradasi sel baterai dan fisika panel surya (IEC 61724)",
      "Mesin backtesting cepat untuk menguji strategi pada data pasar CAISO, ERCOT, dan ENTSO-E",
      "Circuit breaker otomatis untuk mencegah transaksi berisiko tinggi",
    ],
    architecture: {
      overview:
        "Arsitektur terpadu yang menghubungkan modul prediksi Python, optimizer AI, gateway eksekusi Rust Axum, dan antarmuka dashboard React 19.",
      components: [
        {
          title: "1. Peramalan Harga & Surya (Python)",
          description:
            "Memperkirakan fluktuasi harga listrik dan output panel surya dengan model ensemble LightGBM/XGBoost.",
        },
        {
          title: "2. Agen Keputusan PPO (RL)",
          description:
            "Menentukan strategi charge/discharge optimal dengan memperhitungkan keausan siklus baterai.",
        },
        {
          title: "3. Gerbang Eksekusi Rust Axum",
          description:
            "Memvalidasi batasan risiko pre-trade dan menyalurkan stream data berlatensi rendah.",
        },
        {
          title: "4. Terminal Analitik Web (Vercel)",
          description:
            "Dashboard interaktif React 19 untuk memantau State of Charge (SoC) dan profit simulasi.",
        },
      ],
    },
    techStack: [
      "Python 3.10+",
      "Rust (Axum 0.7)",
      "PyTorch",
      "XGBoost",
      "LightGBM",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Vercel",
    ],
    highlights: [
      "Live Demo aktif di Vercel: https://ai-algorithmic-trading-bess-arbitra.vercel.app",
      "Simulasi fisika baterai yang menjaga keseimbangan antara profit dan umur perangkat",
      "Mendukung pengujian strategi pada data pasar listrik grosir CAISO, ERCOT, & ENTSO-E",
      "Optimizer menangkap 92,1% laba perfect foresight pada 24 jam terakhir data CAISO 2024",
      "83 pengujian otomatis lulus",
    ],
  },
  {
    slug: "autonomous-billing-integrity-financial-reconciliation-engine",
    name: "Autonomous-Billing-Integrity-Financial-Reconciliation-Engine",
    displayName: "ABIFR — Financial Reconciliation Engine",
    tagline: "Mesin Audit Tagihan & Rekonsiliasi Keuangan Otomatis Berbasis Bukti Dokumen",
    summary:
      "Membantu tim keuangan mencocokkan invoice, kontrak, dan purchase order secara otomatis untuk menangkap tagihan ganda atau salah hitung sejak dini.",
    description:
      "Platform rekonsiliasi keuangan enterprise (Rust Axum + PostgreSQL + Python OCR PaddleOCR PP-OCRv4 + Next.js 15) yang membaca dokumen tagihan digital maupun hasil scan, menormalisasi angka presisi desimal, dan mendeteksi selisih kontrak secara transparan.",
    role: "Lead Full-Stack & Systems Engineer — membangun arsitektur pemrosesan dokumen multimodal, kalkulasi finansial presisi rust_decimal, dan alur persetujuan dual-approval.",
    impact:
      "Mencegah kebocoran finansial dengan aritmetika desimal bebas error pembulatan (nol float), mewajibkan dual-approval pada temuan kritis, serta siap produksi via Docker.",
    htmlUrl:
      "https://github.com/MTaufikIqball00/Autonomous-Billing-Integrity-Financial-Reconciliation-Engine",
    homepageUrl: null,
    language: "Rust",
    languageColor: "#dea584",
    stars: 2,
    forks: 0,
    updatedAt: "2026-12-19T08:26:56Z",
    createdAt: "2026-11-24T16:04:46Z",
    topics: [
      "rust",
      "axum",
      "postgresql",
      "paddleocr",
      "financial-reconciliation",
      "document-intelligence",
      "nextjs",
      "docker",
    ],
    isArchived: false,
    isPinned: true,
    category: "High-Performance Systems",
    problemStatement:
      "Tim finance sering menghabiskan waktu berhari-hari mencocokkan ratusan PDF invoice hasil scan, PO, dan kontrak secara manual—yang rawan melewatkan invoice ganda, salah kurs, atau kelebihan tagih.",
    solution:
      "Membangun mesin rekonsiliasi berbasis bukti yang mengekstrak teks & tabel via PyMuPDF/PaddleOCR lengkap dengan koordinat sumbernya, menghitung selisih secara deterministik dengan rust_decimal, lalu menampilkan temuan di Evidence Viewer untuk konfirmasi manusia.",
    keyFeatures: [
      "Ingesti dokumen aman (PDF digital/scan, PNG, TIFF, DOCX, XLSX, CSV) dengan fingerprint SHA-256",
      "Document Intelligence Multimodal (PyMuPDF + PaddleOCR PP-OCRv4) yang mencatat lokasi persis tiap angka",
      "Perhitungan uang presisi penuh menggunakan rust_decimal (tanpa floating-point f32/f64) & standar ISO 4217",
      "Verified FX Rates agar konversi mata uang selalu merujuk tanggal & kurs resmi terverifikasi",
      "Dual-Approval Matrix untuk temuan kritis sebelum laporan audit difinalisasi",
      "Ekspor laporan CSV/XLSX/PDF terlindung dari CSV formula injection (CWE-1236) + Docker Compose",
    ],
    architecture: {
      overview:
        "Pipeline bukti audit yang menghubungkan antrean pemrosesan dokumen asinkron PostgreSQL, worker OCR Python, mesin rekonsiliasi Rust, dan antarmuka Next.js 15.",
      components: [
        {
          title: "1. Ingesti & Antrean Aman",
          description:
            "Validasi magic bytes, deteksi duplikat SHA-256, dan klaim job PostgreSQL bebas race condition.",
        },
        {
          title: "2. Ekstraksi OCR & Bukti Sumber",
          description:
            "Membaca dokumen teks maupun scan dengan menyimpan halaman dan bounding box sumber.",
        },
        {
          title: "3. Mesin Normalisasi & Rekonsiliasi",
          description:
            "Mencocokkan nominal invoice terhadap kontrak & PO menggunakan aritmetika rust_decimal yang ketat.",
        },
        {
          title: "4. Evidence Viewer & Dual Approval",
          description:
            "Dashboard Next.js 15 bagi auditor untuk memeriksa bukti berdampingan dan menyetujui temuan.",
        },
      ],
    },
    techStack: [
      "Rust (Axum, rust_decimal)",
      "PostgreSQL",
      "Python (PyMuPDF, PaddleOCR)",
      "Next.js 15",
      "Tailwind CSS",
      "Docker Compose",
    ],
    highlights: [
      "Nol kesalahan pembulatan finansial berkat penggunaan mutlak tipe rust_decimal & standar ISO 4217",
      "Setiap angka hasil ekstraksi menyimpan koordinat & halaman sumber asli untuk diaudit",
      "Keamanan berlapis: Argon2, HttpOnly JWT + X-CSRF-Token, proteksi CWE-1236, dan skrip backup SHA-256",
    ],
  },
  {
    slug: "autonomous-decision-intelligence-enterprise-text-to-sql-action-engine",
    name: "Autonomous-Decision-Intelligence-Enterprise-Text-to-SQL-Action-Engine",
    displayName: "DATA-TO-ACTION — Text-to-SQL & Action Engine",
    tagline: "Analis Data AI Bahasa Alami ke SQL yang Read-Only, Aman, & Terkontrol Manusia",
    summary:
      "Memungkinkan tim bisnis bertanya soal data perusahaan dengan bahasa sehari-hari untuk langsung menjadi grafik dan peringatan otomatis—tanpa risiko AI merusak database.",
    description:
      "Platform Decision Intelligence berbasis Rust (Axum, SQLx, sqlparser AST validator), PostgreSQL 17.12 dengan Row-Level Security (RLS), serta Next.js 16 + Tailwind CSS v4. Mengubah pertanyaan bahasa alami menjadi kueri SQL read-only yang lolos validasi AST deterministik.",
    role: "Lead Systems & AI Engineer — merancang validator PostgreSQL AST anti-injeksi, isolasi database analitik read-only, Live Dashboards, serta Human-in-the-Loop Action Center.",
    impact:
      "Menjamin nol eksekusi SQL berbahaya berkat validasi AST sqlparser pada setiap kueri dan menjaga keputusan penting tetap lewat persetujuan manusia.",
    htmlUrl:
      "https://github.com/MTaufikIqball00/Autonomous-Decision-Intelligence-Enterprise-Text-to-SQL-Action-Engine",
    homepageUrl: null,
    language: "Rust",
    languageColor: "#dea584",
    stars: 2,
    forks: 0,
    updatedAt: "2026-12-18T09:02:20Z",
    createdAt: "2026-11-24T16:04:18Z",
    topics: [
      "rust",
      "axum",
      "sqlparser",
      "text-to-sql",
      "postgresql",
      "rls",
      "nextjs",
      "tailwindcss",
      "decision-intelligence",
    ],
    isArchived: false,
    isPinned: true,
    category: "AI & LLMOps",
    problemStatement:
      "Tim non-teknis sering menunggu antrean tim data hanya untuk menarik angka laporan, namun memberi AI akses langsung ke database perusahaan sangat berisiko salah kueri atau menghapus data.",
    solution:
      "Membangun platform Text-to-SQL di Rust di mana setiap kueri AI wajib melewati validator AST PostgreSQL (sqlparser) serta berjalan di koneksi read-only dengan kebijakan RLS sebelum tampil sebagai widget grafik atau memicu aturan Action Engine.",
    keyFeatures: [
      "Zero Unvalidated SQL Execution: semua kueri wajib lolos validator AST sqlparser PostgreSQL",
      "Pemisahan tegas database metadata aplikasi dan database analitik read-only + RLS",
      "Live Interactive Dashboards (/dashboards) dengan grafik otomatis & tombol Refresh Live",
      "Human-in-the-Loop Action Engine (/actions) untuk memantau metrik terjadwal secara aman",
      "Tata kelola RBAC, koneksi DB terenkripsi, caching pool PgPool SHA-256, dan audit log lengkap",
      "Keamanan sesi cookie HttpOnly + sliding-window rate limiter + proteksi CSV formula injection",
    ],
    architecture: {
      overview:
        "Arsitektur secure-by-design yang memvalidasi struktur sintaks SQL sebelum menyentuh PostgreSQL dan memisahkan jalur kontrol admin dari analitik pengguna.",
      components: [
        {
          title: "1. Translator & Katalog Semantik",
          description:
            "Menerjemahkan pertanyaan bahasa Indonesia/Inggris menjadi kandidat SQL berbekal konteks tabel.",
        },
        {
          title: "2. Validator AST Deterministik (Rust)",
          description:
            "Memeriksa AST kueri (termasuk subquery dan UNION) dengan sqlparser agar mutlak hanya SELECT aman.",
        },
        {
          title: "3. Eksekutor Read-Only & RLS",
          description:
            "Menjalankan kueri di PgPool terisolasi pada PostgreSQL 17 sesuai batasan peran pemanggil.",
        },
        {
          title: "4. Dashboards & Action Center",
          description:
            "Antarmuka Next.js 16 untuk menyimpan widget grafik dan meninjau notifikasi keputusan bisnis.",
        },
      ],
    },
    techStack: [
      "Rust (Axum, Tokio, SQLx)",
      "sqlparser (PostgreSQL AST)",
      "PostgreSQL 17.12 (RLS)",
      "Next.js 16",
      "Tailwind CSS v4",
      "TypeScript",
    ],
    highlights: [
      "100% kueri melewati inspeksi AST deterministik (mencegah mutasi data atau kebocoran scope)",
      "Live Dashboards mendukung penambahan widget langsung dari hasil tanya jawab AI",
      "Autentikasi aman berbasis cookie HttpOnly tanpa JWT di localStorage",
    ],
  },
  {
    slug: "harvest_drone",
    name: "Harvest_Drone",
    displayName: "Harvest_Drone (Tugas Akhir UNIKOM)",
    tagline:
      "Tugas Akhir di Universitas Komputer Indonesia (IPK 3.39) — Drone Otonom Pemantauan Lahan Pertanian berbasis ROS 2 Jazzy & PX4",
    summary:
      "Membantu petani memantau kondisi tanaman dan luas lahan dari udara secara otomatis menggunakan drone pintar penghindar rintangan dan stasiun kontrol berbasis web.",
    description:
      "Sistem kendali drone otonom terpadu yang saya kembangkan sebagai Tugas Akhir sarjana di Universitas Komputer Indonesia (IPK 3.39). Menggabungkan ROS 2 Jazzy, PX4 Autopilot, simulasi fisika 3D Gazebo Harmonic, sensor LiDAR 2D, dan Ground Control Station Next.js 15.",
    role: "Researchers & Autonomous Systems Developer — mengerjakan tugas akhir mandiri dari arsitektur navigasi ROS 2/PX4, algoritma A*/Boustrophedon, hingga dashboard peta luring.",
    impact:
      "Berhasil diselesaikan sebagai penelitian Tugas Akhir di UNIKOM dengan IPK 3.39, mampu memetakan rute lahan otomatis dengan penghindaran rintangan LiDAR responsif <50ms.",
    htmlUrl: "https://github.com/MTaufikIqball00/Harvest_Drone",
    homepageUrl: null,
    language: "Python",
    languageColor: "#3572A5",
    stars: 3,
    forks: 0,
    updatedAt: "2026-12-19T08:47:10Z",
    createdAt: "2026-07-25T09:04:21Z",
    topics: [
      "ros2",
      "px4",
      "gazebo",
      "drone",
      "precision-agriculture",
      "lidar",
      "path-planning",
      "nextjs",
    ],
    isArchived: false,
    isPinned: true,
    category: "Autonomous Systems & Robotics",
    problemStatement:
      "Memantau kondisi tanaman di lahan pertanian yang luas secara manual memakan waktu lama, melelahkan, dan sering terlambat mendeteksi area yang butuh perawatan.",
    solution:
      "Mengembangkan sistem penerbangan otonom di mana operator cukup menentukan batas lahan di web GCS, lalu drone menyusun jalur survei zig-zag (Boustrophedon), menghindari halangan via LiDAR 2D, dan mengirim telemetri langsung.",
    keyFeatures: [
      "Perencanaan jalur survei otomatis berbasis pola Boustrophedon dan algoritma A*",
      "Penghindaran rintangan dinamis real-time menggunakan sensor LiDAR 2D",
      "Integrasi komunikasi micro-XRCE-DDS antara ROS 2 Jazzy dan PX4 Autopilot",
      "Simulasi fisika 3D realistis menggunakan Gazebo Harmonic (SITL)",
      "Dashboard Ground Control Station (GCS) Next.js 15 dengan dukungan peta offline PMTiles",
      "Klasifikasi kesiapan panen padi (segmentasi HSV + CLAHE) & ortofoto via NodeODM",
    ],
    architecture: {
      overview:
        "Arsitektur tiga lapis yang menyatukan kendali autopilot wahana udara, pemrosesan sensor ROS 2, dan stasiun operator web yang ramah pengguna.",
      components: [
        {
          title: "1. Autopilot & Stabilitas (PX4)",
          description:
            "Mengatur navigasi GPS/IMU, stabilitas terbang, dan eksekusi waypoint otonom.",
        },
        {
          title: "2. Persepsi & Navigasi (ROS 2)",
          description:
            "Memproses data pointcloud LiDAR 2D untuk menghindari penghalang serta menghitung jalur A*.",
        },
        {
          title: "3. Simulasi Fisika 3D (Gazebo)",
          description:
            "Menguji misi terbang dan dinamika sensor secara virtual sebelum uji lapangan.",
        },
        {
          title: "4. Ground Control Station Web",
          description:
            "Dashboard Next.js 15 untuk merencanakan misi dan memantau posisi drone secara langsung.",
        },
      ],
    },
    techStack: [
      "Python 3.12",
      "ROS 2 Jazzy",
      "PX4 Autopilot",
      "Gazebo Harmonic",
      "Next.js 15",
      "OpenCV",
      "LiDAR 2D",
    ],
    highlights: [
      "Projek Tugas Akhir (Skripsi) di Universitas Komputer Indonesia dengan perolehan IPK 3.39",
      "Penghindaran rintangan LiDAR dinamis dengan waktu respons di bawah 50ms",
      "Peta luring PMTiles memungkinkan pengoperasian di area kebun tanpa sinyal internet",
    ],
  },
  {
    slug: "lms",
    name: "LMS",
    displayName: "LMS — Kemendikbud Bandung",
    tagline:
      "Pengalaman Kerja di Kemendikbud Bandung (Full Stack Developer, 2 Bulan) — Platform Belajar Cerdas dengan Profiling Mahasiswa K-Means",
    summary:
      "Platform pembelajaran digital yang membantu pengajar mengelola kelas, tugas, dan mendeteksi lebih dini mahasiswa yang membutuhkan pendampingan belajar.",
    description:
      "Learning Management System (LMS) yang saya kembangkan selama bekerja 2 bulan sebagai Full Stack Developer di Kemendikbud Bandung. Memadukan antarmuka Next.js 15 yang ramah pengguna, database PostgreSQL/Supabase dengan RLS, serta analisis clustering K-Means.",
    role: "Full Stack Developer (Kemendikbud Bandung — 2 Bulan) — membangun antarmuka web Next.js, desain database PostgreSQL/Supabase, sistem akses RBAC/RLS, dan modul K-Means.",
    impact:
      "Menghadirkan pengalaman belajar-mengajar yang terstruktur, mengamankan privasi data antar kelas dengan Row-Level Security, dan membantu intervensi akademik lebih cepat.",
    htmlUrl: "https://github.com/MTaufikIqball00/LMS",
    homepageUrl: null,
    previewImage:
      "https://raw.githubusercontent.com/MTaufikIqball00/LMS/master/docs/screenshots/dashboard.jpg",
    previewImageAlt: "Tangkapan layar Dashboard Siswa pada platform LMS Kemendikbud Bandung",
    language: "TypeScript",
    languageColor: "#3178c6",
    stars: 4,
    forks: 0,
    updatedAt: "2026-12-23T08:36:55Z",
    createdAt: "2025-09-03T02:34:21Z",
    topics: [
      "nextjs",
      "typescript",
      "supabase",
      "postgresql",
      "kmeans",
      "machine-learning",
      "rbac",
      "lms",
    ],
    isArchived: false,
    isPinned: true,
    category: "Enterprise Web & Healthcare",
    problemStatement:
      "Platform pembelajaran biasa sering hanya menjadi tempat kumpul tugas, sehingga pengajar kesulitan melihat lebih awal siswa/mahasiswa mana yang mulai tertinggal dalam kelas besar.",
    solution:
      "Membangun LMS berbasis Next.js 15 dan Supabase PostgreSQL yang tidak hanya mempermudah distribusi materi dan kuis, tetapi juga mengelompokkan pola keaktifan peserta menggunakan K-Means agar dosen bisa segera memberi bantuan.",
    keyFeatures: [
      "AI Early Warning System: K-Means mengelompokkan siswa menjadi Aman, Berisiko Sedang, atau Berisiko Tinggi",
      "RBAC lima peran (Siswa, Guru, Kepala Sekolah, Admin Sekolah, Super Admin) terisolasi per sekolah",
      "Pelacakan progres materi, absensi otomatis, dan modul kuis interaktif",
      "Password hashing scrypt dengan verifikasi constant-time dan pencegahan IDOR lintas sekolah",
      "Dashboard ringkasan kelas yang mudah dipahami oleh pengajar non-teknis",
    ],
    architecture: {
      overview:
        "Arsitektur Next.js 15 App Router yang cepat di sisi pengguna dan terhubung aman ke PostgreSQL Supabase dengan isolasi data tingkat baris.",
      components: [
        {
          title: "1. Antarmuka Web Next.js 15",
          description:
            "Dashboard responsif yang nyaman dipakai di laptop maupun ponsel untuk pengajar dan siswa.",
        },
        {
          title: "2. Mesin Profiling K-Means",
          description:
            "Mengelompokkan metrik keaktifan dan nilai kuis guna memetakan kebutuhan pendampingan.",
        },
        {
          title: "3. PostgreSQL & Row-Level Security",
          description:
            "Memastikan data nilai dan tugas tiap peserta terisolasi aman sesuai perannya.",
        },
        {
          title: "4. Manajemen Berkas Supabase",
          description:
            "Menyimpan materi ajar dan tugas siswa dengan akses berbatas waktu.",
        },
      ],
    },
    techStack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Supabase",
      "Scikit-Learn (K-Means)",
    ],
    highlights: [
      "Projek dikembangkan selama masa kerja 2 bulan sebagai Full Stack Developer di Kemendikbud Bandung",
      "Clustering K-Means membantu memetakan peserta yang membutuhkan bimbingan tambahan",
      "Isolasi data ketat lewat PostgreSQL Row-Level Security (RLS)",
    ],
  },
  {
    slug: "medchain",
    name: "Medchain",
    displayName: "Medchain",
    tagline: "Rekam Medis Elektronik Terenkripsi & Terverifikasi Blockchain sesuai Standar SATUSEHAT",
    summary:
      "Menjaga catatan riwayat kesehatan pasien tetap rahasia dengan enkripsi kuat, tidak bisa diubah diam-diam, dan mudah terhubung ke standar SATUSEHAT.",
    description:
      "Sistem Rekam Medis Elektronik (EHR) terdesentralisasi yang menggabungkan enkripsi data AES-256-GCM, jaringan konsorsium Hyperledger Fabric v2.5, smart contract Ethereum, dan adaptor interoperabilitas kesehatan nasional (SATUSEHAT & SIMRS).",
    role: "Blockchain & Full-Stack Engineer — merancang skema enkripsi off-chain, chaincode audit trail Hyperledger Fabric, dan adaptor format SATUSEHAT.",
    impact:
      "Mencegah manipulasi riwayat medis dengan jejak audit permanen dan menjaga kerahasiaan data klinis pasien meskipun disimpan terdistribusi.",
    htmlUrl: "https://github.com/MTaufikIqball00/Medchain",
    homepageUrl: null,
    previewImage:
      "https://raw.githubusercontent.com/MTaufikIqball00/Medchain/main/docs/images/dashboard-preview.jpg",
    previewImageAlt: "Tangkapan layar Dashboard Overview rekam medis terenkripsi pada Medchain",
    language: "TypeScript",
    languageColor: "#3178c6",
    stars: 3,
    forks: 0,
    updatedAt: "2026-12-11T10:48:05Z",
    createdAt: "2025-12-24T05:22:59Z",
    topics: [
      "ehr",
      "blockchain",
      "hyperledger-fabric",
      "solidity",
      "satusehat",
      "simrs",
      "aes-256-gcm",
      "typescript",
      "react",
    ],
    isArchived: false,
    isPinned: true,
    category: "Enterprise Web & Healthcare",
    problemStatement:
      "Data rekam medis di banyak sistem masih rentan terhadap perubahan tanpa jejak atau kebocoran, sekaligus sulit dipertukarkan secara aman antar klinik dan rumah sakit.",
    solution:
      "Mengenkripsi isi rekam medis dengan AES-256-GCM, lalu mencatat sidik jari integritas serta persetujuan akses pasien pada Hyperledger Fabric agar setiap akses sah tercatat permanen.",
    keyFeatures: [
      "Enkripsi isi rekam medis menggunakan AES-256-GCM di tingkat field data",
      "Catatan audit permanen di Hyperledger Fabric v2.5 yang tidak dapat diubah sepihak",
      "Verifikasi integritas root hash melalui smart contract Solidity",
      "Adaptor kompatibilitas regulasi SATUSEHAT Kemenkes RI & SIMRS",
      "Manajemen persetujuan pasien (patient consent) & RBAC untuk dokter/admin",
    ],
    architecture: {
      overview:
        "Arsitektur hibrida off-chain & on-chain: data sensitif dienkripsi di database, sedangkan bukti integritas dan izin akses tercatat di konsorsium blockchain.",
      components: [
        {
          title: "1. Portal Pasien & Klinisi",
          description:
            "Antarmuka React 18 + Vite bagi dokter dan pasien untuk melihat riwayat serta memberi izin akses.",
        },
        {
          title: "2. Gateway Enkripsi API",
          description:
            "Layanan TypeScript/Node.js yang mengenkripsi payload AES-256-GCM sebelum disimpan.",
        },
        {
          title: "3. Konsorsium Hyperledger Fabric",
          description:
            "Menjalankan chaincode untuk merekam setiap peristiwa akses atau pembaruan rekam medis.",
        },
        {
          title: "4. Adaptor SATUSEHAT FHIR",
          description:
            "Mengonversi data klinis ke format resource standar Kementerian Kesehatan.",
        },
      ],
    },
    techStack: [
      "TypeScript",
      "React 18 (Vite)",
      "Hyperledger Fabric v2.5",
      "Solidity",
      "PostgreSQL",
      "Docker",
      "Tailwind CSS",
    ],
    highlights: [
      "Data medis pasien tetap terenkripsi (server penyimpan tidak bisa membaca isi plaintext)",
      "Selaras dengan standar interoperabilitas SATUSEHAT & SIMRS",
      "Jejak audit tamper-proof teruji pada jaringan multi-node",
    ],
  },
  {
    slug: "llmops-evaluasi-model-end-to-end",
    name: "LLMOps-Evaluasi-Model-End-To-End",
    displayName: "LLMOps Control Center",
    tagline: "Sistem Penilaian Otomatis & Pemantauan Kualitas Model AI Sebelum Dirilis ke Pengguna",
    summary:
      "Memastikan asisten AI selalu akurat, cepat, dan jarang berhalusinasi dengan menguji kualitas jawabannya secara otomatis sebelum dan saat digunakan.",
    description:
      "Pusat evaluasi dan observabilitas model AI end-to-end. Mengukur akurasi fakta dan tingkat halusinasi memakai Ragas dan TruLens, memantau kecepatan respon lewat Prometheus, serta ditenagai server agregasi metrik Rust Axum.",
    role: "AI & MLOps Engineer — membangun harness evaluasi Ragas/TruLens, pengumpul metrik Rust Axum, dan dashboard pemantauan performa model.",
    impact:
      "Memudahkan tim melihat model mana yang paling akurat dan hemat biaya sekaligus mencegah pembaruan prompt yang menurunkan kualitas jawaban lolos ke produksi.",
    htmlUrl: "https://github.com/MTaufikIqball00/LLMOps-Evaluasi-Model-End-To-End",
    homepageUrl: null,
    language: "TypeScript",
    languageColor: "#3178c6",
    stars: 3,
    forks: 0,
    updatedAt: "2026-12-11T11:07:24Z",
    createdAt: "2026-10-27T09:04:31Z",
    topics: [
      "llmops",
      "ragas",
      "trulens",
      "rust",
      "axum",
      "prometheus",
      "evaluation",
      "ai-safety",
      "typescript",
    ],
    isArchived: false,
    isPinned: true,
    category: "AI & LLMOps",
    problemStatement:
      "Mengubah sedikit teks prompt atau versi model AI sering diam-diam menurunkan ketepatan jawaban di aplikasi produksi, namun mengeceknya secara manual satu per satu tidak mungkin dilakukan.",
    solution:
      "Menyediakan pipeline uji kualitas otomatis berbasis Ragas & TruLens yang memberi skor fakta, lalu mengirim telemetry latensi dan hasil benchmark ke server Rust Axum + Prometheus agar perubahan kualitas langsung terdeteksi.",
    keyFeatures: [
      "Pengukuran otomatis halusinasi dan kesesuaian fakta (Faithfulness & Answer Relevance)",
      "Evaluasi ketepatan pengambilan dokumen referensi (Context Precision & Recall)",
      "Server agregasi metrik Rust Axum yang sangat ringan dan cepat",
      "Pemantauan tren latensi (p50/p95/p99) dan biaya token via Prometheus OpenMetrics",
      "Quality gate di pipeline CI/CD untuk menahan rilis jika skor akurasi turun",
    ],
    architecture: {
      overview:
        "Menghubungkan evaluator Python (Ragas/TruLens) dengan layanan telemetry Rust dan visualisasi tren kualitas model.",
      components: [
        {
          title: "1. Mesin Uji Ragas & TruLens",
          description:
            "Menilai jawaban model terhadap referensi fakta secara konsisten dan terukur.",
        },
        {
          title: "2. Agregasi Metrik Rust Axum",
          description:
            "Mengumpulkan skor evaluasi secara real-time dan mengekspornya dalam format OpenMetrics.",
        },
        {
          title: "3. Penyimpanan Prometheus",
          description:
            "Mencatat riwayat kecepatan dan ketepatan model dari waktu ke waktu.",
        },
        {
          title: "4. Dashboard Perbandingan Model",
          description:
            "Tampilan web untuk membandingkan kinerja beberapa versi model secara berdampingan.",
        },
      ],
    },
    techStack: [
      "Rust (Axum)",
      "Python",
      "Ragas",
      "TruLens",
      "Prometheus",
      "TypeScript",
      "Next.js",
    ],
    highlights: [
      "Menahan regresi kualitas jawaban AI secara otomatis sebelum rilis",
      "Perbandingan performa dan efisiensi antar model dalam satu layar",
      "Observabilitas latensi real-time berbasis standar OpenMetrics",
    ],
  },
  {
    slug: "omnitoken",
    name: "OmniToken",
    displayName: "OmniToken Gateway",
    tagline: "Gateway Optimasi Token LLM Berbasis Bukti dengan Inti Rust, SQLite Ledger & Multi-SDK",
    summary:
      "Proxy dan gateway optimasi token AI berkinerja tinggi berbasis Rust & Axum yang mendukung OpenAI, Anthropic, dan Gemini lengkap dengan dashboard Next.js, MCP server, serta SDK Rust/TypeScript/Python.",
    description:
      "OmniToken adalah gateway optimasi token berbasis bukti yang dibangun dengan Rust Core, Axum HTTP Gateway, SQLite usage ledger, dashboard Next.js, serta SDK lintas bahasa (Rust, TypeScript, Python) dan adapter MCP generik.",
    role: "Sole Systems & AI Infrastructure Engineer — merancang inti optimasi token Rust, proxy streaming OpenAI/Anthropic/Gemini, usage ledger SQLite, dashboard Next.js, dan multi-language SDKs.",
    impact:
      "Menyatukan pemantauan pemakaian token aktual lintas penyedia LLM dalam satu gateway lokal yang transparan, aman berbasis Bearer Auth, dan siap diintegrasikan lewat SDK maupun MCP.",
    htmlUrl: "https://github.com/MTaufikIqball00/OmniToken",
    homepageUrl: null,
    language: "Rust",
    languageColor: "#dea584",
    stars: 1,
    forks: 0,
    updatedAt: "2026-12-21T16:17:31Z",
    createdAt: "2026-12-13T05:38:24Z",
    topics: [
      "rust",
      "axum",
      "llm-gateway",
      "token-optimization",
      "mcp",
      "sqlite",
      "nextjs",
      "sdk",
    ],
    isArchived: false,
    isPinned: true,
    category: "High-Performance Systems",
    problemStatement:
      "Penggunaan berbagai penyedia LLM (OpenAI, Anthropic, Gemini) secara terpisah menyulitkan tim memantau konsumsi token aktual, biaya, dan efisiensi prompt tanpa mengorbankan privasi kunci API.",
    solution:
      "Membangun gateway Rust/Axum yang menyediakan endpoint kompatibel OpenAI, Anthropic, dan Gemini dengan streaming passthrough, pencatatan usage berbasis respons penyedia ke SQLite, serta SDK Rust/TypeScript/Python dan server MCP.",
    keyFeatures: [
      "Inti optimasi token dan HTTP gateway Rust (Axum) berlatensi rendah",
      "Kompatibel OpenAI (/v1/chat/completions), Anthropic (/v1/messages), dan Gemini (/v1beta/generate)",
      "Streaming passthrough dan pencatatan penggunaan token aktual ke SQLite ledger",
      "Dashboard Next.js & statis untuk statistik, benchmark, dan manajemen harga",
      "SDK resmi untuk Rust, TypeScript, dan Python serta adapter MCP generik",
      "Autentikasi Bearer token terisolasi dan dokumentasi audit keamanan lengkap",
    ],
    architecture: {
      overview:
        "Arsitektur gateway modular berbasis Rust yang menghubungkan klien/SDK/MCP ke berbagai penyedia LLM dengan pencatatan observabilitas terpusat.",
      components: [
        {
          title: "1. Rust Core & Axum Gateway",
          description:
            "Menangani autentikasi Bearer, endpoint /v1/optimize, serta proxy streaming ke penyedia LLM.",
        },
        {
          title: "2. SQLite Usage Ledger",
          description:
            "Mencatat penggunaan token aktual dari respons penyedia dan mendukung endpoint statistik serta purge.",
        },
        {
          title: "3. Multi-Language SDKs & MCP",
          description:
            "Menyediakan pustaka klien Rust, TypeScript, Python, serta adapter MCP generik untuk agen AI.",
        },
        {
          title: "4. Next.js Telemetry Dashboard",
          description:
            "Antarmuka pemantauan metrik token, konfigurasi harga, dan benchmark secara real-time.",
        },
      ],
    },
    techStack: [
      "Rust (Axum / Cargo)",
      "SQLite",
      "Next.js",
      "TypeScript SDK",
      "Python SDK",
      "MCP Server",
    ],
    highlights: [
      "Mendukung proxy streaming OpenAI, Anthropic, dan Google Gemini sekaligus",
      "Dilengkapi SDK lintas bahasa (Rust, TypeScript, Python) dan adapter MCP",
      "Pencatatan token berbasis bukti nyata dengan batas estimasi transparan",
    ],
  },
  {
    slug: "credit-risk-dynamics-explainable-ai",
    name: "Credit-Risk-Dynamics-Explainable-AI",
    displayName: "Dynamic Credit Risk XAI",
    tagline: "Platform Riset Risiko Kredit Dinamis dengan Explainable AI (TreeSHAP), Rust Axum & IFRS-9 ECL",
    summary:
      "Platform riset pemantauan risiko kredit berbasis data sintetis bebas kebocoran yang menggabungkan backend Rust Axum, LightGBM/XGBoost, TreeSHAP, Split Conformal 90% CI, dan audit fairness.",
    description:
      "AI Dynamic Credit Risk Research & Monitoring Platform — sistem riset empiris yang memadukan Rust Axum (RBAC, SSE, ChaCha8 PRNG synthetic lab), microservice Python FastAPI (LightGBM, XGBoost, Dual TF-IDF NLP, TreeSHAP, PSI Drift, IFRS-9 Macro ECL), dan dashboard React 18.",
    role: "Lead Quantitative AI & Full-Stack Engineer — merancang generator data sintetis anti-leakage, pipeline 12 sinyal fitur di Rust, layanan ML/XAI Python, serta dashboard surveilans React.",
    impact:
      "Menunjukkan arsitektur risiko kredit yang transparan dengan atribusi TreeSHAP, interval kepercayaan conformal 90%, pemantauan drift PSI, dan evaluasi fairness kohort tanpa menyentuh data pribadi nyata.",
    htmlUrl: "https://github.com/MTaufikIqball00/Credit-Risk-Dynamics-Explainable-AI",
    homepageUrl: "https://credit-risk-dynamics-explainable-ai.vercel.app",
    language: "TypeScript",
    languageColor: "#3178c6",
    stars: 2,
    forks: 0,
    updatedAt: "2026-12-20T05:11:22Z",
    createdAt: "2026-11-04T12:43:12Z",
    topics: [
      "explainable-ai",
      "shap",
      "credit-risk",
      "lightgbm",
      "xgboost",
      "rust",
      "axum",
      "fastapi",
      "ifrs-9",
    ],
    isArchived: false,
    isPinned: true,
    category: "AI & LLMOps",
    problemStatement:
      "Model prediksi risiko kredit sering bersifat kotak hitam (black-box), rentan terhadap data leakage, dan kurang dilengkapi mekanisme pemantauan drift maupun audit keadilan antar kelompok.",
    solution:
      "Membangun platform riset berlapis dengan data 100% sintetis (ChaCha8 PRNG), pemisahan ketat label gagal bayar, pemodelan temporal out-of-time LightGBM/XGBoost, penjelasan TreeSHAP + Split Conformal 90% CI, serta pemantauan PSI drift & IFRS-9 Macro ECL.",
    keyFeatures: [
      "Live showcase di Vercel: antarmuka lengkap dengan data simulasi, tanpa backend",
      "Laboratorium data sintetis deterministik berbasis ChaCha8 PRNG (anti-leakage)",
      "Backend Rust Axum dengan SSE real-time (/api/qa/events), RBAC, dan SQLx SQLite WAL",
      "Model risiko non-linear LightGBM, XGBoost, dan Dual TF-IDF NLP (narasi transaksi)",
      "Explainability berbasis TreeSHAP, Split Conformal 90% CI, dan analisis recourse",
      "Pemantauan stabilitas populasi (PSI Drift) & simulasi IFRS-9 Portfolio Macro ECL",
      "Audit keadilan (Demographic Parity, FPR/FNR, dan Cohort Brier Score)",
    ],
    architecture: {
      overview:
        "Arsitektur tiga lapis yang memisahkan antarmuka surveilans React, orkestrator Rust Axum, dan microservice analitik Python FastAPI.",
      components: [
        {
          title: "1. React 18 Surveillance SPA",
          description:
            "Dashboard riset interaktif dengan reverse proxy Nginx untuk eksplorasi risiko, SHAP, dan drift.",
        },
        {
          title: "2. Rust Axum Orchestrator",
          description:
            "Menangani RBAC, SSE event stream, ChaCha8 synthetic lab, dan 12 sinyal feature engineering.",
        },
        {
          title: "3. Python FastAPI ML & XAI Engine",
          description:
            "Menjalankan LightGBM/XGBoost, Dual TF-IDF NLP, TreeSHAP, Split Conformal CI, dan fairness audit.",
        },
        {
          title: "4. SQLite WAL Persistence",
          description:
            "Menyimpan eksperimen, metrik kalibrasi, dan riwayat surveilans risiko secara konsisten.",
        },
      ],
    },
    techStack: [
      "Rust (Axum / SQLx)",
      "Python (FastAPI)",
      "LightGBM & XGBoost",
      "TreeSHAP",
      "React 18",
      "SQLite WAL",
    ],
    highlights: [
      "Live Demo (mode showcase simulasi) di Vercel: https://credit-risk-dynamics-explainable-ai.vercel.app",
      "100% data sintetis reprodusibel (ChaCha8 PRNG) dengan desain anti-leakage ketat",
      "Integrasi TreeSHAP, Split Conformal 90% CI, PSI Drift, dan IFRS-9 Macro ECL",
      "Audit fairness lengkap (Demographic Parity, FPR/FNR, Cohort Brier)",
    ],
  },
  {
    slug: "aeghischain",
    name: "AeghisChain",
    displayName: "AEGISCHAIN — OmniChain Sentinel",
    tagline: "Auditor Keamanan Smart Contract Berbantuan AI & Monitor Eksploitasi Real-Time",
    summary:
      "Platform keamanan smart contract berbasis bukti (free-first) dengan 10-crate Rust Axum workspace dan dashboard Next.js 15 Dark Obsidian untuk audit Solidity/Anchor, inspeksi proxy/oracle, dan monitor Ethereum Sepolia.",
    description:
      "AEGISCHAIN — OmniChain Sentinel memadukan mesin audit statis & semantik multi-bahasa (Solidity EVM, Rust Anchor, Solana Native, CosmWasm), inspeksi slot EIP-1967 & Chainlink oracle, analisis AI lokal opsional (Ollama anti-halusinasi), simulasi invariant terisolasi jaringan, pemantauan blok/mempool Sepolia, serta ekspor SARIF 2.1.0 & Foundry harness.",
    role: "Sole Systems & Security Engineer — merancang 10-crate Rust workspace (audit, AI, simulation, monitor, forensics, incident, auth, storage, api) dan 16 halaman dashboard Next.js 15.",
    impact:
      "Menghadirkan alur audit smart contract deterministik dengan skor keamanan A–F, ekspor SARIF 2.1.0 siap GitHub Code Scanning, dan workflow Incident War Room human-in-the-loop tanpa ketergantungan API berbayar.",
    htmlUrl: "https://github.com/MTaufikIqball00/AeghisChain",
    homepageUrl: null,
    language: "Rust",
    languageColor: "#dea584",
    stars: 1,
    forks: 0,
    updatedAt: "2026-12-30T14:26:37Z",
    createdAt: "2026-12-25T04:41:09Z",
    topics: [
      "rust",
      "axum",
      "smart-contract-security",
      "solidity",
      "anchor",
      "sarif",
      "nextjs",
      "ollama",
      "ethereum",
    ],
    isArchived: false,
    isPinned: true,
    category: "High-Performance Systems",
    problemStatement:
      "Audit keamanan smart contract lintas ekosistem (EVM & Rust) sering bergantung pada layanan berbayar tertutup, rawan halusinasi bila menyerahkan verifikasi penuh ke AI, dan terpisah dari pemantauan eksploitasi maupun respons insiden.",
    solution:
      "Membangun workspace 10 crate Rust (Axum + SQLx SQLite WAL) dan dashboard Next.js 15 yang menggabungkan analisis statis/semantik deterministik, perlindungan prompt-injection pada Ollama lokal (dibatasi maksimal NEEDS_REVIEW), simulasi invariant terisolasi jaringan, serta monitor Sepolia real-time.",
    keyFeatures: [
      "Audit statis & semantik Solidity (EVM) serta kontrak Rust (Anchor, Solana Native, CosmWasm)",
      "Katalog 23 aturan deteksi dengan rujukan SWC dan CWE",
      "Deteksi reentrancy CEI, tx.origin, delegatecall, access control, EIP-1967 proxy & Chainlink oracle freshness",
      "Analisis AI lokal opsional (Ollama) dengan guard anti-halusinasi & prompt-injection (<UNTRUSTED_CONTRACT>)",
      "Simulasi invariant terisolasi jaringan, generator Foundry Invariant Harness (.t.sol), & Contract Upgrade Diff",
      "Monitor blok/mempool Ethereum Sepolia, forensik graf hubungan dompet, & Incident War Room human-in-the-loop",
      "Otentikasi Argon2 + JWT HS256, RBAC, ekspor laporan Markdown/CSV/SARIF 2.1.0, & metrik Prometheus",
    ],
    architecture: {
      overview:
        "Arsitektur modular 10-crate Rust + 16-page Next.js 15 Dashboard dengan prinsip free-first, SQLite WAL transaksional, dan pemisahan ketat antara analisis deterministik dan AI opsional.",
      components: [
        {
          title: "1. Rust 10-Crate Workspace & Audit Engine",
          description:
            "Menganalisis kontrak Solidity/Rust, dependensi npm/Cargo, slot proxy EIP-1967, serta menghasilkan skor A–F dan SARIF 2.1.0.",
        },
        {
          title: "2. Optional Local Ollama AI Validator",
          description:
            "Membungkus kode tidak tepercaya dengan guard prompt-injection dan melarang AI menandai temuan sebagai VERIFIED.",
        },
        {
          title: "3. Sepolia Monitor & Forensics Engine",
          description:
            "Memantau blok & mempool Sepolia via RPC gratis (PublicNode/dRPC), melakukan risk scoring, dan memetakan graf dompet.",
        },
        {
          title: "4. Next.js 15 Dark Obsidian Dashboard",
          description:
            "Antarmuka 16 halaman dengan RBAC Argon2/JWT, Incident War Room, review patch diff, dan metrik Prometheus.",
        },
      ],
    },
    techStack: [
      "Rust (Axum / SQLx)",
      "Next.js 15",
      "TypeScript",
      "SQLite WAL",
      "Solidity / Anchor",
      "SARIF 2.1.0",
      "Ollama",
    ],
    highlights: [
      "10-crate Rust workspace + 16 halaman dashboard Next.js 15 berlisensi Apache 2.0",
      "Ekspor SARIF 2.1.0 siap GitHub Code Scanning & generator Foundry Invariant Harness",
      "AI lokal opsional dibatasi anti-halusinasi (maksimal NEEDS_REVIEW) dengan fallback deterministik penuh",
    ],
  },
  {
    slug: "dronestackbridge-ios",
    name: "DroneStackBridge-iOS",
    displayName: "DroneStackBridge (iOS)",
    tagline: "Jembatan Native iOS (Swift & DJI Mobile SDK) untuk Kendali & Stitching Foto Harvest_Drone",
    summary:
      "Aplikasi iOS native berbasis Swift yang menjembatani drone DJI Spark ke dashboard Next.js dan backend AI Harvest_Drone melalui WebSocket rosbridge_server serta unggah batch foto otomatis.",
    description:
      "DroneStackBridge (iOS) adalah padanan native iOS dari jembatan Android RosBridgeClient untuk ekosistem Harvest_Drone. Menjalankan dua jalur paralel: jembatan kendali & telemetri real-time via rosbridge_server (port 9090) ke DJI Mobile SDK, serta jalur transfer foto dari kartu SD drone ke backend_ai FastAPI (POST /jobs/stitch, port 8000).",
    role: "Mobile & Robotics Systems Engineer — merancang klien WebSocket rosbridge di Swift, integrasi DJI Mobile SDK untuk DJI Spark, dan pipeline unggah batch foto ke backend_ai tanpa mengubah kontrak dashboard.",
    impact:
      "Memungkinkan operator lapangan mengendalikan DJI Spark dan mengunggah batch citra lahan pertanian langsung dari iPhone ke dashboard Harvest_Drone secara plug-and-play tanpa perubahan kode backend.",
    htmlUrl: "https://github.com/MTaufikIqball00/DroneStackBridge-iOS",
    homepageUrl: null,
    language: "Swift",
    languageColor: "#F05138",
    stars: 3,
    forks: 0,
    updatedAt: "2026-08-22T04:07:23Z",
    createdAt: "2026-08-15T08:22:36Z",
    topics: [
      "swift",
      "ios",
      "dji-sdk",
      "rosbridge",
      "websocket",
      "drone",
      "robotics",
    ],
    isArchived: false,
    isPinned: true,
    category: "Autonomous Systems & Robotics",
    problemStatement:
      "Integrasi drone komersial DJI Spark dengan stack ROS 2 dan dashboard web membutuhkan jembatan native mobile agar perintah kendali, telemetri, dan pengambilan foto kartu SD dapat berjalan mulus dari perangkat iOS.",
    solution:
      "Membangun aplikasi Swift iOS dua jalur yang kompatibel penuh dengan kontrak rosbridge_server (:9090) dan endpoint stitching FastAPI (:8000), menggantikan node bridge Python pada mode --dji tanpa perlu memodifikasi dashboard maupun backend.",
    keyFeatures: [
      "Jembatan kendali real-time WebSocket ke rosbridge_server (port 9090) dengan terjemahan DJI Mobile SDK",
      "Pengiriman balik telemetri penerbangan langsung ke dashboard Next.js Harvest_Drone",
      "Jalur transfer foto otomatis dari kartu SD DJI Spark ke iPhone melalui radio DJI",
      "Unggah batch foto terstruktur ke backend_ai FastAPI (POST /jobs/stitch, port 8000)",
      "Konfigurasi satu IP laptop untuk rosbridge dan backend agar setup lapangan cepat",
      "Kompatibilitas kontrak penuh tanpa perlu mengubah kode dashboard maupun backend_ai",
    ],
    architecture: {
      overview:
        "Arsitektur jembatan mobile dua jalur yang menghubungkan perangkat keras DJI Spark ke ekosistem web & AI Harvest_Drone di laptop operator.",
      components: [
        {
          title: "1. WebSocket rosbridge Client (Port 9090)",
          description:
            "Menerima perintah misi dari dashboard Next.js melalui rosbridge_server dan meneruskan telemetri balik.",
        },
        {
          title: "2. DJI Mobile SDK Flight Controller",
          description:
            "Menerjemahkan perintah kendali ke protokol native DJI Spark secara deterministik dan aman.",
        },
        {
          title: "3. SD Card Media Transfer Pipeline",
          description:
            "Menarik citra udara hasil survei lahan dari kartu SD drone ke penyimpanan iPhone lewat radio DJI.",
        },
        {
          title: "4. FastAPI Batch Stitch Uploader (Port 8000)",
          description:
            "Mengirim kumpulan foto sebagai satu batch ke POST /jobs/stitch untuk pemetaan dan klasifikasi panen.",
        },
      ],
    },
    techStack: [
      "Swift (iOS)",
      "DJI Mobile SDK",
      "WebSocket (rosbridge)",
      "FastAPI Integration",
      "ROS 2 Ecosystem",
    ],
    highlights: [
      "Dua jalur paralel: kendali/telemetri rosbridge (:9090) dan batch photo stitching (:8000)",
      "Plug-and-play dengan dashboard & backend Harvest_Drone tanpa perubahan kontrak API",
      "Pengganti native iOS untuk mode --dji di lapangan menggunakan DJI Spark",
    ],
  },
  {
    slug: "callsight",
    name: "callsight",
    displayName: "Callsight",
    tagline: "Plugin Claude Code dengan Indeks Kode Lokal Rust & SQLite untuk Melihat Semua Pemanggil Fungsi",
    summary:
      "Membantu pengembang mengetahui siapa saja yang memakai sebuah fungsi dan apa yang terdampak sebelum kode diubah, tanpa server dan tanpa akses jaringan.",
    description:
      "Callsight adalah kumpulan plugin Claude Code. Plugin utamanya membuat indeks kode lokal inkremental dengan Rust dan SQLite untuk mencari pemanggil, dependensi, dan dampak perubahan. Dua plugin terpisah mendukung riset kuantitatif dan perencanaan berbasis makalah ilmiah terverifikasi.",
    role: "Systems & Developer Tooling Engineer — membangun engine indeks Rust, skill dan hook Claude Code, serta benchmark yang mengukur manfaat nyatanya.",
    impact:
      "Pada pencarian pemanggil berskala luas di proyek nyata, input token turun 42%. README juga mencatat terbuka bahwa di skenario lain pemakaian token umumnya setara atau lebih tinggi.",
    htmlUrl: "https://github.com/MTaufikIqball00/callsight",
    homepageUrl: null,
    language: "Rust",
    languageColor: "#dea584",
    stars: 1,
    forks: 0,
    updatedAt: "2027-01-01T08:33:12Z",
    createdAt: "2026-12-31T07:37:58Z",
    topics: [
      "rust",
      "sqlite",
      "claude-code",
      "plugin",
      "code-intelligence",
      "developer-tools",
      "static-analysis",
    ],
    isArchived: false,
    isPinned: true,
    category: "High-Performance Systems",
    problemStatement:
      "Mengubah fungsi yang dipakai di banyak file berisiko merusak bagian lain, sementara asisten AI sering harus membaca ulang banyak file hanya untuk menemukan pemanggilnya.",
    solution:
      "Membangun engine Rust dengan SQLite tertanam yang mengindeks deklarasi, referensi, impor, dan test secara inkremental, lalu menyediakannya ke Claude Code lewat skill untuk pencarian, debugging, dan refactoring.",
    keyFeatures: [
      "Pencarian pemanggil, dependensi, dan dampak perubahan dari indeks lokal",
      "Indeks inkremental: file dibandingkan dengan hash BLAKE3, hanya yang berubah yang diurai",
      "Analisis AST parsial untuk Rust, Python, JavaScript, TypeScript, Go, Java, dan Solidity",
      "Skill codebase-index, debug, dan refactor yang dipilih otomatis oleh Claude Code",
      "Plugin quant-research: matematika kuantitatif dan pemeriksaan backtest",
      "Plugin research-first: rencana kerja berdasarkan makalah dengan DOI terverifikasi",
    ],
    architecture: {
      overview:
        "Engine Rust mandiri dengan SQLite tertanam, dihubungkan ke Claude Code melalui skill dan hook tanpa server maupun akses jaringan.",
      components: [
        {
          title: "1. Engine Indeks Rust",
          description:
            "Mengurai kode sumber dan mencatat deklarasi, referensi, impor, modul, serta test.",
        },
        {
          title: "2. Penyimpanan SQLite Lokal",
          description:
            "Menyimpan indeks di dalam repositori dan memperbarui hanya file yang berubah.",
        },
        {
          title: "3. Skill & Hook Claude Code",
          description:
            "Menjalankan kueri indeks saat dibutuhkan dan menyegarkannya di latar belakang pada awal sesi.",
        },
        {
          title: "4. Plugin Riset Terpisah",
          description:
            "quant-research dan research-first dapat dipakai tanpa engine indeks.",
        },
      ],
    },
    techStack: ["Rust", "SQLite", "Claude Code Plugin", "Python", "JavaScript", "PowerShell"],
    highlights: [
      "Berjalan lokal tanpa server, tanpa jaringan, dan tanpa dependensi Python/Node.js untuk engine indeks",
      "42% lebih sedikit input token pada pencarian pemanggil berskala luas; batasan manfaat ditulis terbuka",
      "Dibangun dan diuji di Windows 11 x64, berlisensi MIT",
    ],
  },
];

/** Jumlah proyek unggulan yang memiliki live demo di Vercel. */
export const LIVE_DEMO_COUNT = VERIFIED_FALLBACK_PROJECTS.filter((p) =>
  p.homepageUrl?.includes("vercel.app")
).length;

/** Proyek unggulan dengan repositori yang paling baru dibuat. */
export const LATEST_PROJECT = VERIFIED_FALLBACK_PROJECTS.reduce((latest, p) =>
  p.createdAt > latest.createdAt ? p : latest
);

export const VERIFIED_PINNED_SLUGS = VERIFIED_FALLBACK_PROJECTS.map((p) => p.slug);
