"use client";

import Link from "next/link";

export default function VerifyOverview() {
  const stepsList = [
    { num: "01", name: "Consent", desc: "Authorize zero-knowledge attribute verification session.", route: "/verify/consent" },
    { num: "02", name: "Identity", desc: "Bind identity parameters in local enclave memory.", route: "/verify/identity" },
    { num: "03", name: "PQC Protection", desc: "Post-quantum key encapsulation protects session data.", route: "/verify/pqc" },
    { num: "04", name: "Zero-Knowledge", desc: "Generate cryptographic proof without data exposure.", route: "/verify/zk-proof" },
    { num: "05", name: "Validation", desc: "Verification nodes validate proof integrity against constraints.", route: "/verify/validation" },
    { num: "06", name: "Credential", desc: "Verifiable digital credential issued on consensus network.", route: "/verify/credential" },
  ];

  return (
    <div className="verify-card">
      <span className="card-header-badge">Protocol Overview</span>
      <h1 className="verify-title">Verification Journey</h1>
      <p className="verify-desc">
        Complete the six-stage privacy-first identity verification journey. 
        Engineered with zero-knowledge proofs and post-quantum security.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "14px", margin: "28px 0" }}>
        {stepsList.map((step) => (
          <Link key={step.num} href={step.route} style={{ textDecoration: "none" }}>
            <div 
              style={{ 
                background: "var(--surface-2)", 
                border: "1px solid var(--border-medium)", 
                borderRadius: "8px", 
                padding: "20px", 
                height: "100%",
                transition: "all 0.2s ease" 
              }}
            >
              <div style={{ color: "var(--emerald)", fontSize: "12px", fontWeight: "600", marginBottom: "6px" }}>
                {step.num}
              </div>
              <h3 style={{ fontSize: "16px", color: "var(--text-primary)", marginBottom: "6px", fontWeight: "600" }}>
                {step.name}
              </h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "13px", lineHeight: "1.5" }}>
                {step.desc}
              </p>
            </div>
          </Link>
        ))}
      </div>

      <div className="step-actions">
        <Link href="/" className="btn-secondary">
          ← Return to Network
        </Link>
        <Link href="/verify/consent" className="btn-primary">
          Begin Verification →
        </Link>
      </div>
    </div>
  );
}