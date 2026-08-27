"use client";

import Link from "next/link";

export default function ValidationPage() {
  return (
    <div className="verify-card">
      <span className="card-header-badge">Stage 05 / Validator Audit</span>
      <h1 className="verify-title">Proof Validation</h1>
      <p className="verify-desc">
        Verification nodes validate cryptographic proof integrity against compliance constraints without accessing underlying personal records.
      </p>

      <div style={{ background: "var(--surface-2)", border: "1px solid var(--border-medium)", borderRadius: "10px", padding: "28px", margin: "28px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", paddingBottom: "14px", borderBottom: "1px solid var(--border-light)" }}>
          <span style={{ fontSize: "11px", color: "var(--text-tertiary)", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.05em" }}>
            CONSENSUS AUDIT CONSOLE
          </span>
          <span style={{ color: "var(--emerald)", fontSize: "12px", fontWeight: "600", display: "flex", alignItems: "center", gap: "6px" }}>
            <span className="status-dot"></span> VERIFICATION READY
          </span>
        </div>

        <div style={{ display: "grid", gap: "12px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", background: "var(--surface-1)", borderRadius: "8px", border: "1px solid var(--border-light)" }}>
            <span style={{ color: "var(--text-secondary)", fontSize: "13px" }}>Cryptographic ZK Proof</span>
            <span style={{ color: "var(--emerald)", fontSize: "13px", fontWeight: "600" }}>✓ VALIDATED</span>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", background: "var(--surface-1)", borderRadius: "8px", border: "1px solid var(--border-light)" }}>
            <span style={{ color: "var(--text-secondary)", fontSize: "13px" }}>ML-KEM Post-Quantum Layer</span>
            <span style={{ color: "var(--cyan-light)", fontSize: "13px", fontWeight: "600" }}>✓ ACTIVE</span>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", background: "var(--surface-1)", borderRadius: "8px", border: "1px solid var(--border-light)" }}>
            <span style={{ color: "var(--text-secondary)", fontSize: "13px" }}>Required Identity Attributes</span>
            <span style={{ color: "var(--emerald)", fontSize: "13px", fontWeight: "600" }}>✓ SATISFIED</span>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", background: "var(--surface-1)", borderRadius: "8px", border: "1px solid var(--border-light)" }}>
            <span style={{ color: "var(--text-secondary)", fontSize: "13px" }}>Data Exposure Index</span>
            <span style={{ color: "var(--emerald)", fontSize: "13px", fontWeight: "600" }}>ZERO EXPOSURE</span>
          </div>
        </div>
      </div>

      <div className="step-actions">
        <Link href="/verify/zk-proof" className="btn-secondary">
          ← Back
        </Link>
        <Link href="/verify/credential" className="btn-primary">
          Verify Identity & Issue Credential →
        </Link>
      </div>
    </div>
  );
}
