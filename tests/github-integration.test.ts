import assert from "node:assert";
import test from "node:test";
import { siteConfig } from "../src/config/site";
import { getPinnedProjects, getProjectBySlug } from "../src/lib/github/client";
import { LATEST_PROJECT, LIVE_DEMO_COUNT, VERIFIED_FALLBACK_PROJECTS } from "../src/lib/github/fallback-data";
import { constructMetadata, generatePersonJsonLd, generateProjectJsonLd } from "../src/lib/seo/metadata";

test("VERIFIED_FALLBACK_PROJECTS contains 15 verified repositories and top 4 are deployed to Vercel", () => {
  assert.strictEqual(VERIFIED_FALLBACK_PROJECTS.length, 15);
  assert.strictEqual(LIVE_DEMO_COUNT, 5);
  assert.strictEqual(LATEST_PROJECT.slug, "callsight");
  assert.deepStrictEqual(
    VERIFIED_FALLBACK_PROJECTS.map((p) => p.name),
    siteConfig.verifiedPinnedRepos
  );

  // Assert top 4 projects have active Vercel deployments
  for (let i = 0; i < 4; i++) {
    const p = VERIFIED_FALLBACK_PROJECTS[i];
    assert.ok(
      p.homepageUrl && p.homepageUrl.includes("vercel.app"),
      `Top 4 project ${p.name} must have a live Vercel deployment URL`
    );
  }

  const expectedNames = [
    "AutomatedGraph",
    "Enterprise-RAG",
    "OmniMed-Insight",
    "AI-Algorithmic-Trading-BESS-Arbitrage-Optimizer",
    "Autonomous-Billing-Integrity-Financial-Reconciliation-Engine",
    "Autonomous-Decision-Intelligence-Enterprise-Text-to-SQL-Action-Engine",
    "Harvest_Drone",
    "LMS",
    "Medchain",
    "LLMOps-Evaluasi-Model-End-To-End",
    "OmniToken",
    "Credit-Risk-Dynamics-Explainable-AI",
    "AeghisChain",
    "DroneStackBridge-iOS",
    "callsight",
  ];

  for (const name of expectedNames) {
    const exists = VERIFIED_FALLBACK_PROJECTS.some(
      (p) => p.name.toLowerCase() === name.toLowerCase()
    );
    assert.ok(exists, `Expected repository ${name} in verified fallback projects`);
  }
});

test("getPinnedProjects returns valid non-empty project list with real source", async () => {
  const { projects, source } = await getPinnedProjects();
  assert.ok(projects.length >= 10);
  assert.ok(["graphql", "rest", "verified-fallback"].includes(source));

  // Verify each project has required fields including friendly storytelling fields
  for (const project of projects) {
    assert.ok(project.slug.length > 0);
    assert.ok(project.displayName.length > 0);
    assert.ok(project.summary.length > 0);
    assert.ok(project.role.length > 0);
    assert.ok(project.impact.length > 0);
    assert.ok(project.htmlUrl.startsWith("https://github.com/"));
    assert.ok(typeof project.stars === "number");
    assert.ok(typeof project.forks === "number");
    assert.ok(project.techStack.length > 0);
    assert.ok(project.keyFeatures.length > 0);
    assert.ok(project.architecture.overview.length > 0);
  }
});

test("getProjectBySlug correctly resolves new and existing projects", async () => {
  const p1 = await getProjectBySlug("automatedgraph");
  assert.ok(p1);
  assert.strictEqual(p1.name, "AutomatedGraph");

  const p2 = await getProjectBySlug("MEDCHAIN");
  assert.ok(p2);
  assert.strictEqual(p2.name, "Medchain");

  const p3 = await getProjectBySlug("enterprise-rag");
  assert.ok(p3);
  assert.strictEqual(p3.name, "Enterprise-RAG");
  assert.strictEqual(p3.homepageUrl, "https://enterprise-rag-theta.vercel.app");

  const p4 = await getProjectBySlug("autonomous-billing-integrity-financial-reconciliation-engine");
  assert.ok(p4);
  assert.strictEqual(p4.language, "Rust");

  const p5 = await getProjectBySlug("autonomous-decision-intelligence-enterprise-text-to-sql-action-engine");
  assert.ok(p5);
  assert.strictEqual(p5.category, "AI & LLMOps");

  const p6 = await getProjectBySlug("omnitoken");
  assert.ok(p6);
  assert.strictEqual(p6.name, "OmniToken");
  assert.strictEqual(p6.language, "Rust");

  const p7 = await getProjectBySlug("credit-risk-dynamics-explainable-ai");
  assert.ok(p7);
  assert.strictEqual(p7.name, "Credit-Risk-Dynamics-Explainable-AI");
  assert.strictEqual(p7.category, "AI & LLMOps");

  const p8 = await getProjectBySlug("aeghischain");
  assert.ok(p8);
  assert.strictEqual(p8.name, "AeghisChain");
  assert.strictEqual(p8.language, "Rust");
  assert.strictEqual(p8.category, "High-Performance Systems");

  const p9 = await getProjectBySlug("dronestackbridge-ios");
  assert.ok(p9);
  assert.strictEqual(p9.name, "DroneStackBridge-iOS");
  assert.strictEqual(p9.language, "Swift");
  assert.strictEqual(p9.category, "Autonomous Systems & Robotics");

  const p10 = await getProjectBySlug("callsight");
  assert.ok(p10);
  assert.strictEqual(p10.name, "callsight");
  assert.strictEqual(p10.language, "Rust");
  assert.strictEqual(p10.category, "High-Performance Systems");

  const pNull = await getProjectBySlug("non-existent-slug");
  assert.strictEqual(pNull, null);
});

test("constructMetadata generates valid Next.js Metadata with canonical URL", () => {
  const meta = constructMetadata({
    title: "Projects",
    description: "Verified engineering projects.",
    path: "/projects",
  });

  assert.strictEqual(meta.title, "Projects | Taufik");
  assert.ok(String(meta.alternates?.canonical).includes("/projects"));
});

test("generatePersonJsonLd contains valid schema.org Person definition with education background", () => {
  const jsonLd = generatePersonJsonLd();
  assert.strictEqual(jsonLd["@context"], "https://schema.org");
  assert.strictEqual(jsonLd["@type"], "Person");
  assert.strictEqual(jsonLd.name, siteConfig.fullName);
  assert.strictEqual(jsonLd.url, siteConfig.url);
  assert.strictEqual(jsonLd.email, "taufikschll@gmail.com");
  assert.strictEqual(siteConfig.email, "taufikschll@gmail.com");
  assert.ok(jsonLd.sameAs.includes("https://www.linkedin.com/in/taufik-iqballl-55805336b"));
  assert.strictEqual(jsonLd.alumniOf?.name, "Universitas Komputer Indonesia");
  assert.strictEqual(jsonLd.worksFor?.name, "Kemendikbud Bandung");
});

test("siteConfig and Harvest_Drone contain verified education credentials", () => {
  assert.strictEqual(siteConfig.education.institution, "Universitas Komputer Indonesia");
  assert.strictEqual(siteConfig.education.gpa, "3.39");
  assert.strictEqual(
    siteConfig.education.thesis,
    "Autonomous Drone untuk Pemantauan Lahan Pertanian"
  );

  const droneProject = VERIFIED_FALLBACK_PROJECTS.find(
    (p) => p.slug === "harvest_drone"
  );
  assert.ok(droneProject);
  assert.ok(droneProject.tagline.includes("Universitas Komputer Indonesia"));
  assert.ok(droneProject.tagline.includes("3.39"));
  assert.ok(
    droneProject.highlights.some(
      (h) => h.includes("Universitas Komputer Indonesia") && h.includes("3.39")
    )
  );
});

test("siteConfig and LMS contain verified work experience credentials", () => {
  const exp = siteConfig.experience[0];
  assert.ok(exp);
  assert.strictEqual(exp.role, "Full Stack Developer");
  assert.strictEqual(exp.company, "Kemendikbud Bandung");
  assert.strictEqual(exp.period, "2 Bulan");
  assert.strictEqual(exp.projectSlug, "lms");

  const lmsProject = VERIFIED_FALLBACK_PROJECTS.find((p) => p.slug === "lms");
  assert.ok(lmsProject);
  assert.ok(lmsProject.tagline.includes("Kemendikbud Bandung"));
  assert.ok(lmsProject.tagline.includes("Full Stack Developer"));
  assert.ok(lmsProject.tagline.includes("2 Bulan"));
  assert.ok(
    lmsProject.highlights.some(
      (h) => h.includes("Kemendikbud Bandung") && h.includes("Full Stack Developer")
    )
  );
});

test("siteConfig contains verified professional certificates (BNSP, Google, NVIDIA, Cisco)", () => {
  assert.strictEqual(siteConfig.certificates.length, 8);

  // Assert BNSP certificate
  const bnsp = siteConfig.certificates.find((c) => c.issuerCategory === "BNSP");
  assert.ok(bnsp);
  assert.strictEqual(bnsp.title, "Ilmuwan Data Madya (Associate Data Scientist)");
  assert.strictEqual(bnsp.status, "KOMPETEN");
  assert.strictEqual(bnsp.credentialId, "10895/SKHA/LSP-INF/08/2026");

  // Assert Google certificate
  const google = siteConfig.certificates.find((c) => c.issuerCategory === "Google");
  assert.ok(google);
  assert.strictEqual(google.title, "Gemini Certified Student");
  assert.strictEqual(google.issuer, "Google for Education");

  // Assert NVIDIA certificates
  const nvidiaCerts = siteConfig.certificates.filter((c) => c.issuerCategory === "NVIDIA");
  assert.strictEqual(nvidiaCerts.length, 4);
  for (const nc of nvidiaCerts) {
    assert.ok(nc.title.includes("OpenUSD"));
    assert.ok(nc.verificationUrl?.startsWith("https://learn.nvidia.com/certificates?id="));
    assert.ok(nc.credentialId && nc.credentialId.length > 5);
  }

  // Assert Cisco certificates (2 certificates)
  const ciscoCerts = siteConfig.certificates.filter((c) => c.issuerCategory === "Cisco");
  assert.strictEqual(ciscoCerts.length, 2);
  const cyber = ciscoCerts.find((c) => c.id === "cisco-cybersecurity");
  assert.ok(cyber);
  assert.strictEqual(cyber.title, "Introduction to Cybersecurity");

  const ccna = ciscoCerts.find((c) => c.id === "cisco-ccna-networks");
  assert.ok(ccna);
  assert.strictEqual(ccna.title, "CCNAv7: Introduction to Networks");
  assert.strictEqual(ccna.credentialId, "a30321c6-8c3f-4a13-9f50-5a2a9be0a3c9");

  // Assert Person JSON-LD hasCredential & knowsAbout
  const jsonLd = generatePersonJsonLd();
  assert.ok(Array.isArray(jsonLd.hasCredential));
  assert.strictEqual(jsonLd.hasCredential.length, 8);
  assert.ok(Array.isArray(jsonLd.knowsAbout));
  assert.ok(jsonLd.knowsAbout.includes("Model Context Protocol (MCP)"));
  assert.ok(jsonLd.knowsAbout.includes("Smart Contract Security Auditing (Solidity & Anchor)"));
});

test("generateProjectJsonLd returns valid SoftwareSourceCode structured data", () => {
  const sample = VERIFIED_FALLBACK_PROJECTS[0];
  const schema = generateProjectJsonLd(sample);
  assert.strictEqual(schema["@context"], "https://schema.org");
  assert.strictEqual(schema["@type"], "SoftwareSourceCode");
  assert.strictEqual(schema.name, sample.displayName);
  assert.strictEqual(schema.codeRepository, sample.htmlUrl);
  assert.strictEqual(schema.programmingLanguage, sample.language);
});


