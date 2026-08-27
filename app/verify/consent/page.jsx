"use client";

import Link from "next/link";

export default function ConsentPage() {
  return (
    <div className="verify-card">
      <span className="card-header-badge">Stage 01 / User Authorization</span>
      <h1 className="verify-title">Identity Verification Consent</h1>
      <p className="verify-desc">
        Authorize the zero-knowledge verification protocol session. Raw identity records remain under your local control in isolated hardware memory.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px", margin: "32px 0" }}>
        <div style={{ background: "var(--surface-2)", border: "1px solid var(--border-medium)", padding: "20px", borderRadius: "8px" }}>
          <div style={{ color: "var(--cyan-light)", fontSize: "12px", fontWeight: "600", marginBottom: "6px" }}>Data Minimization</div>
          <p style={{ color: "var(--text-secondary)", fontSize: "13px", lineHeight: "1.5" }}>
            Only necessary identity attributes are evaluated; raw document images are never transmitted.
          </p>
        </div>

        <div style={{ background: "var(--surface-2)", border: "1px solid var(--border-medium)", padding: "20px", borderRadius: "8px" }}>
          <div style={{ color: "var(--emerald)", fontSize: "12px", fontWeight: "600", marginBottom: "6px" }}>Zero-Knowledge Privacy</div>
          <p style={{ color: "var(--text-secondary)", fontSize: "13px", lineHeight: "1.5" }}>
            Cryptographic proofs verify attribute validity without exposing underlying personal data.
          </p>
        </div>

        <div style={{ background: "var(--surface-2)", border: "1px solid var(--border-medium)", padding: "20px", borderRadius: "8px" }}>
          <div style={{ color: "var(--cyan-light)", fontSize: "12px", fontWeight: "600", marginBottom: "6px" }}>Enclave Protection</div>
          <p style={{ color: "var(--text-secondary)", fontSize: "13px", lineHeight: "1.5" }}>
            Verification sessions require explicit session token signatures before proof computation begins.
          </p>
        </div>
      </div>

      <div className="step-actions">
        <Link href="/verify" className="btn-secondary">
          ← Back
        </Link>
        <Link href="/verify/identity" className="btn-primary">
          I Agree & Continue →
        </Link>
      </div>
    </div>
  );
}
