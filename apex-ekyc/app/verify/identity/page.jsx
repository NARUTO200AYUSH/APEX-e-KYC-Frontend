"use client";

import Link from "next/link";
import { useState } from "react";

export default function IdentityPage() {
  const [name, setName] = useState("Alexander Vance");
  const [idType, setIdType] = useState("National Digital Identity (e-ID)");
  const [refId, setRefId] = useState("APEX-ID-8849-01");

  return (
    <div className="verify-card">
      <span className="card-header-badge">Stage 02 / Attribute Binding</span>
      <h1 className="verify-title">Identity Input</h1>
      <p className="verify-desc">
        Select identity parameters for the verification protocol session. All inputs are hashed inside your local secure enclave.
      </p>

      <div style={{ maxWidth: "540px", margin: "24px 0" }}>
        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Identity Document Type</label>
          <select value={idType} onChange={(e) => setIdType(e.target.value)}>
            <option value="National Digital Identity (e-ID)">National Digital Identity (e-ID)</option>
            <option value="Biometric Passport Attribute">Biometric Passport Attribute</option>
            <option value="Verifiable Credential Identifier">Verifiable Credential Identifier</option>
          </select>
        </div>

        <div className="form-group">
          <label>Reference Identifier</label>
          <input
            type="text"
            value={refId}
            onChange={(e) => setRefId(e.target.value)}
          />
        </div>

        <div style={{ background: "var(--surface-2)", padding: "14px 16px", borderRadius: "8px", border: "1px solid var(--border-medium)", fontSize: "12px", color: "var(--text-secondary)", marginTop: "20px", display: "flex", alignItems: "center", gap: "8px" }}>
          <span className="status-dot"></span>
          Isolated Enclave Active — Attribute hashes processed locally in isolated hardware memory.
        </div>
      </div>

      <div className="step-actions">
        <Link href="/verify/consent" className="btn-secondary">
          ← Back
        </Link>
        <Link href="/verify/pqc" className="btn-primary">
          Continue to Protection →
        </Link>
      </div>
    </div>
  );
}
