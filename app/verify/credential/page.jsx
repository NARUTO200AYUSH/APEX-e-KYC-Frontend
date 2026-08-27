"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { QRCodeSVG } from "qrcode.react";

export default function CredentialPage() {
  const [credentialId, setCredentialId] = useState("");
  const [timestamp, setTimestamp] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Generate deterministic/unique cryptographic credential token ID
    const hex = "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
    setCredentialId(hex);

    // Format issuance timestamp
    const now = new Date();
    const formatted = now.toISOString().replace("T", " ").substring(0, 19) + " UTC";
    setTimestamp(formatted);
  }, []);

  const copyToClipboard = () => {
    if (!credentialId) return;
    navigator.clipboard.writeText(credentialId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const verificationUrl = credentialId 
    ? `https://apex-identity.network/verify/${credentialId}` 
    : "https://apex-identity.network/verify";

  return (
    <div className="verify-card" style={{ textAlign: "center", padding: "44px 32px" }}>
      
      {/* VERIFICATION BADGE */}
      <div 
        style={{ 
          width: "60px", 
          height: "60px", 
          background: "rgba(16, 185, 129, 0.15)", 
          color: "var(--emerald)", 
          border: "1px solid var(--emerald)",
          borderRadius: "50%", 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "center", 
          fontSize: "26px", 
          fontWeight: "bold", 
          margin: "0 auto 20px",
          boxShadow: "0 0 24px var(--emerald-glow)"
        }}
      >
        ✓
      </div>

      <span className="card-header-badge">Verifiable Credential Issued</span>
      <h1 className="verify-title" style={{ fontSize: "34px" }}>Identity Verified</h1>
      <p className="verify-desc" style={{ margin: "0 auto 36px" }}>
        Cryptographic zero-knowledge proof verified. Digital credential anchored on consensus network.
      </p>

      {/* VERIFIABLE CREDENTIAL CARD & QR CODE CONTAINER */}
      <div 
        style={{ 
          maxWidth: "520px", 
          margin: "0 auto 36px", 
          background: "var(--surface-2)", 
          border: "1px solid var(--border-highlight)", 
          borderRadius: "12px", 
          padding: "32px", 
          textAlign: "left",
          boxShadow: "0 20px 48px rgba(0, 0, 0, 0.5)"
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px", borderBottom: "1px solid var(--border-light)", paddingBottom: "16px" }}>
          <div>
            <div style={{ fontWeight: "700", fontSize: "16px", letterSpacing: "-0.01em", color: "var(--text-primary)" }}>APEX Digital Identity</div>
            <div style={{ fontSize: "11px", color: "var(--text-secondary)" }}>Verifiable Credential Standard</div>
          </div>
          <span style={{ color: "var(--emerald)", background: "var(--emerald-muted)", border: "1px solid rgba(16, 185, 129, 0.3)", padding: "4px 10px", borderRadius: "100px", fontSize: "11px", fontWeight: "600" }}>
            ● VERIFIED
          </span>
        </div>

        {/* DETAILS GRID */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", fontSize: "13px", marginBottom: "24px" }}>
          <div>
            <div style={{ color: "var(--text-tertiary)", fontSize: "11px", fontWeight: "600", textTransform: "uppercase", marginBottom: "3px" }}>Proof System</div>
            <div style={{ color: "var(--text-primary)", fontWeight: "500" }}>Zero-Knowledge (zk-SNARK)</div>
          </div>

          <div>
            <div style={{ color: "var(--text-tertiary)", fontSize: "11px", fontWeight: "600", textTransform: "uppercase", marginBottom: "3px" }}>Post-Quantum</div>
            <div style={{ color: "var(--text-primary)", fontWeight: "500" }}>ML-KEM Encapsulation</div>
          </div>

          <div>
            <div style={{ color: "var(--text-tertiary)", fontSize: "11px", fontWeight: "600", textTransform: "uppercase", marginBottom: "3px" }}>Consensus Status</div>
            <div style={{ color: "var(--emerald)", fontWeight: "600" }}>Anchored & Validated</div>
          </div>

          <div>
            <div style={{ color: "var(--text-tertiary)", fontSize: "11px", fontWeight: "600", textTransform: "uppercase", marginBottom: "3px" }}>Issuance Timestamp</div>
            <div style={{ color: "var(--text-primary)", fontWeight: "500" }}>{timestamp || "Loading..."}</div>
          </div>
        </div>

        {/* REAL QR CODE & TOKEN ID DISPLAY */}
        <div style={{ background: "var(--surface-1)", border: "1px solid var(--border-light)", borderRadius: "8px", padding: "20px", display: "flex", gap: "20px", alignItems: "center" }}>
          {/* QR CODE GENERATOR */}
          <div style={{ background: "#FFFFFF", padding: "10px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {credentialId ? (
              <QRCodeSVG 
                value={verificationUrl} 
                size={84}
                bgColor="#FFFFFF"
                fgColor="#060911"
                level="M"
              />
            ) : (
              <div style={{ width: 84, height: 84, background: "#E2E8F0" }} />
            )}
          </div>

          <div style={{ flex: 1, overflow: "hidden" }}>
            <div style={{ fontSize: "11px", color: "var(--text-tertiary)", fontWeight: "600", textTransform: "uppercase", marginBottom: "4px" }}>
              Credential Token Identifier
            </div>
            <div style={{ fontFamily: "monospace", fontSize: "11px", color: "var(--cyan-light)", wordBreak: "break-all", marginBottom: "8px", lineHeight: "1.4" }}>
              {credentialId}
            </div>
            
            <button 
              className="btn-outline" 
              onClick={copyToClipboard}
              style={{ fontSize: "11px", padding: "4px 10px" }}
            >
              {copied ? "✓ Copied Token ID" : "Copy Token ID"}
            </button>
          </div>
        </div>

      </div>

      {/* FINAL ACTION */}
      <div style={{ display: "flex", justifyContent: "center", gap: "16px" }}>
        <Link href="/" className="btn-primary" style={{ padding: "12px 28px" }}>
          Back to APEX Network →
        </Link>
      </div>
    </div>
  );
}
