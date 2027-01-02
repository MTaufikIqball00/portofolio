export interface SkillItem {
  name: string;
  verifiedIn: string[]; // repository names
  description?: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Kecerdasan Buatan, RAG & Analitik Data",
    description:
      "Membangun asisten AI yang jujur pada sumber dokumen, Text-to-SQL yang aman, serta sistem evaluasi dan machine learning.",
    skills: [
      {
        name: "Enterprise RAG & GraphRAG",
        verifiedIn: ["AutomatedGraph", "Enterprise-RAG"],
        description: "Pemetaan graf pengetahuan, pencarian hibrida BM25 + vektor, dan sitasi sumber terverifikasi",
      },
      {
        name: "Text-to-SQL & Validasi AST",
        verifiedIn: ["Autonomous-Decision-Intelligence-Enterprise-Text-to-SQL-Action-Engine"],
        description: "Penerjemahan pertanyaan alami ke PostgreSQL dengan validator AST sqlparser yang read-only",
      },
      {
        name: "Evaluasi AI (Ragas & TruLens)",
        verifiedIn: ["LLMOps-Evaluasi-Model-End-To-End", "Enterprise-RAG"],
        description: "Mengukur ketepatan fakta, relevansi jawaban, serta menahan rilis jika skor akurasi turun",
      },
      {
        name: "Document Intelligence & OCR",
        verifiedIn: [
          "Autonomous-Billing-Integrity-Financial-Reconciliation-Engine",
          "Enterprise-RAG",
        ],
        description: "Ekstraksi teks/tabel PDF, DOCX, XLSX, CSV serta OCR gambar scan via PyMuPDF & PaddleOCR",
      },
      {
        name: "Explainable AI (Grad-CAM & TreeSHAP)",
        verifiedIn: ["OmniMed-Insight", "Credit-Risk-Dynamics-Explainable-AI"],
        description: "Visualisasi peta panas citra medis Grad-CAM, atribusi fitur TreeSHAP, dan Split Conformal 90% CI",
      },
      {
        name: "Machine Learning & Reinforcement Learning",
        verifiedIn: [
          "AI-Algorithmic-Trading-BESS-Arbitrage-Optimizer",
          "Credit-Risk-Dynamics-Explainable-AI",
          "LMS",
          "Harvest_Drone",
        ],
        description: "Peramalan XGBoost/LightGBM, optimasi keputusan PPO, IFRS-9 ECL, dan clustering K-Means",
      },
      {
        name: "LLM Gateway, Token Optimization & MCP",
        verifiedIn: ["OmniToken"],
        description: "Proxy multi-provider (OpenAI/Anthropic/Gemini), SQLite usage ledger, Multi-SDK, dan server MCP generik",
      },
      {
        name: "Plugin Claude Code & Code Intelligence",
        verifiedIn: ["callsight"],
        description: "Indeks kode lokal Rust + SQLite, skill, hook, dan benchmark pemakaian token",
      },
    ],
  },
  {
    title: "Backend Kinerja Tinggi & Basis Data",
    description:
      "Merancang layanan server yang cepat, aman dari error memori, serta menjaga ketelitian perhitungan dan privasi data.",
    skills: [
      {
        name: "Rust (Axum, Tokio & SQLx)",
        verifiedIn: [
          "AeghisChain",
          "callsight",
          "OmniToken",
          "Enterprise-RAG",
          "OmniMed-Insight",
          "Credit-Risk-Dynamics-Explainable-AI",
          "Autonomous-Billing-Integrity-Financial-Reconciliation-Engine",
          "Autonomous-Decision-Intelligence-Enterprise-Text-to-SQL-Action-Engine",
          "LLMOps-Evaluasi-Model-End-To-End",
        ],
        description: "Backend API berlatensi sub-milidetik, auditor smart contract, gateway LLM, dan aritmetika uang rust_decimal",
      },
      {
        name: "PostgreSQL & Row-Level Security",
        verifiedIn: [
          "Autonomous-Decision-Intelligence-Enterprise-Text-to-SQL-Action-Engine",
          "Autonomous-Billing-Integrity-Financial-Reconciliation-Engine",
          "LMS",
          "Medchain",
        ],
        description: "Pemodelan data relasional, isolasi hak akses baris (RLS), serta antrean job bebas race condition",
      },
      {
        name: "Python (FastAPI & Data Pipeline)",
        verifiedIn: [
          "AutomatedGraph",
          "Harvest_Drone",
          "OmniMed-Insight",
          "AI-Algorithmic-Trading-BESS-Arbitrage-Optimizer",
        ],
        description: "Microservice inferensi AI, ekstraksi dokumen, dan pemrosesan visi komputer OpenCV",
      },
      {
        name: "SQLite (ACID Embedded)",
        verifiedIn: ["Enterprise-RAG", "AutomatedGraph", "OmniMed-Insight", "callsight"],
        description: "Penyimpanan lokal tangguh tanpa dependensi berat dengan jaminan transaksi ACID",
      },
    ],
  },
  {
    title: "Aplikasi Web Modern & Sistem Medis",
    description:
      "Membuat antarmuka web yang bersih, responsif di semua layar, dan nyaman dipakai oleh pengguna non-teknis.",
    skills: [
      {
        name: "Next.js (App Router) & React",
        verifiedIn: [
          "Autonomous-Decision-Intelligence-Enterprise-Text-to-SQL-Action-Engine",
          "Autonomous-Billing-Integrity-Financial-Reconciliation-Engine",
          "LMS",
          "Harvest_Drone",
          "OmniMed-Insight",
        ],
        description: "Server Components, dashboard interaktif, peta luring, serta pengalaman pengguna yang mulus",
      },
      {
        name: "TypeScript & Tailwind CSS",
        verifiedIn: ["LMS", "Medchain", "Enterprise-RAG", "AI-Algorithmic-Trading-BESS-Arbitrage-Optimizer"],
        description: "Keamanan tipe data end-to-end serta antarmuka responsif di desktop, tablet, dan ponsel",
      },
      {
        name: "Arsitektur Multi-Tenant & RBAC",
        verifiedIn: ["Enterprise-RAG", "LMS", "AutomatedGraph"],
        description: "Pengaturan hak akses per peran dan dokumen agar data tiap pengguna tetap terisolasi",
      },
      {
        name: "Standar Kesehatan (HL7 FHIR R4 / SATUSEHAT)",
        verifiedIn: ["OmniMed-Insight", "Medchain"],
        description: "Pertukaran data diagnostik klinis terstandarisasi dan rekam medis terenkripsi AES-256-GCM",
      },
    ],
  },
  {
    title: "Robotika Otonom, Keamanan & Observabilitas",
    description:
      "Dari sistem penerbangan drone otonom di Tugas Akhir UNIKOM hingga pengamanan sistem dan pemantauan produksi.",
    skills: [
      {
        name: "ROS 2 Jazzy, PX4 & Gazebo Harmonic",
        verifiedIn: ["Harvest_Drone"],
        description: "Navigasi wahana drone otonom, jembatan micro-XRCE-DDS, dan simulasi fisika 3D",
      },
      {
        name: "Perencanaan Jalur & LiDAR 2D",
        verifiedIn: ["Harvest_Drone"],
        description: "Penghindaran rintangan dinamis <50ms, rute A*, dan pola survei lahan Boustrophedon",
      },
      {
        name: "Keamanan Aplikasi & Audit Trail",
        verifiedIn: [
          "AeghisChain",
          "Enterprise-RAG",
          "Autonomous-Billing-Integrity-Financial-Reconciliation-Engine",
          "Autonomous-Decision-Intelligence-Enterprise-Text-to-SQL-Action-Engine",
          "Medchain",
        ],
        description: "Argon2id, JWT HS256, cookie HttpOnly, proteksi CSV CWE-1236, guardrails, dan jejak audit teredaksi",
      },
      {
        name: "Smart Contract Security & Auditing (Solidity, Anchor & SARIF 2.1.0)",
        verifiedIn: ["AeghisChain"],
        description: "Audit statis/semantik EVM & Rust Anchor, inspeksi proxy EIP-1967, Chainlink oracle, dan Foundry Invariant Harness",
      },
      {
        name: "Mobile Telemetry & DJI SDK Bridge (Swift / iOS)",
        verifiedIn: ["DroneStackBridge-iOS", "Harvest_Drone"],
        description: "Jembatan kendali WebSocket rosbridge (:9090), DJI Mobile SDK, dan transfer batch foto ke backend AI",
      },
      {
        name: "Prometheus, Tracing & Docker",
        verifiedIn: [
          "LLMOps-Evaluasi-Model-End-To-End",
          "Autonomous-Billing-Integrity-Financial-Reconciliation-Engine",
          "Harvest_Drone",
        ],
        description: "Pemantauan latensi OpenMetrics, kontainerisasi Docker Compose, dan skrip backup SHA-256",
      },
    ],
  },
];
