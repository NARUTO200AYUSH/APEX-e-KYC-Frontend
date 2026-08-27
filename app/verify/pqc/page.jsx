"use client";

import Link from "next/link";

export default function PqcPage() {
  return (
    <div className="verify-card">
      <span className="card-header-badge">Stage 03 / Post-Quantum Layer</span>
      <h1 className="verify-title">Post-Quantum Encapsulation</h1>
      <p className="verify-desc">
        Identity payload is wrapped using post-quantum key encapsulation (ML-KEM-768), protecting session data against future quantum decryption threats.
      </p>

      <div style={{ background: "var(--surface-2)", border: "1px solid var(--border-medium)", borderRadius: "10px", padding: "28px", margin: "28px 0" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "24px" }}>
          <div>
            <div style={{ color: "var(--text-tertiary)", fontSize: "11px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "6px" }}>
              PROTOCOL
            </div>
            <div style={{ fontSize: "18px", fontWeight: "700", color: "var(--text-primary)" }}>
              ML-KEM (Kyber-768)
            </div>
          </div>

          <div>
            <div style={{ color: "var(--text-tertiary)", fontSize: "11px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "6px" }}>
              STATUS
            </div>
            <div style={{ fontSize: "18px", fontWeight: "700", color: "var(--emerald)", display: "flex", alignItems: "center", gap: "6px" }}>
              <span className="status-dot"></span> ENCRYPTED
            </div>
          </div>

          <div>
            <div style={{ color: "var(--text-tertiary)", fontSize: "11px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "6px" }}>
              PAYLOAD PROTECTION
            </div>
            <div style={{ fontSize: "18px", fontWeight: "700", color: "var(--cyan-light)" }}>
              QUANTUM-RESISTANT
            </div>
          </div>
        </div>

        {/* KEY EXCHANGE TERMINAL */}
        <div style={{ marginTop: "24px", paddingTop: "20px", borderTop: "1px solid var(--border-light)", fontFamily: "monospace", fontSize: "12px", color: "var(--text-secondary)", lineHeight: "1.8" }}>
          <div style={{ color: "var(--cyan-light)" }}>&gt; ML-KEM-768 key encapsulation active</div>
          <div>&gt; Public key hash: 0x7fa2b9c3e410a88b89e7f...</div>
          <div style={{ color: "var(--emerald)" }}>&gt; Quantum-resistant session secret established.</div>
        </div>
      </div>

      <div className="step-actions">
        <Link href="/verify/identity" className="btn-secondary">
          ← Back
        </Link>
        <Link href="/verify/zk-proof" className="btn-primary">
          Continue to Zero-Knowledge →
        </Link>
      </div>
    </div>
  );
}
