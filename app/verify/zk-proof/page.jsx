"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const processingSteps = [
  "Preparing private inputs",
  "Computing cryptographic proof",
  "Verifying proof integrity",
  "Proof generated successfully"
];

export default function ZkProofPage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);
  const [proofGenerated, setProofGenerated] = useState(false);
  const [proofHash, setProofHash] = useState("");

  const handleGenerateProof = () => {
    setIsGenerating(true);
    setCurrentStepIndex(0);
  };

  useEffect(() => {
    if (!isGenerating) return;

    if (currentStepIndex < processingSteps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStepIndex((prev) => prev + 1);
      }, 700);
      return () => clearTimeout(timer);
    } else {
      setIsGenerating(false);
      setProofGenerated(true);
      const generated = "0x" + Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
      setProofHash(generated);
    }
  }, [isGenerating, currentStepIndex]);

  return (
    <div className="verify-card">
      <span className="card-header-badge">Stage 04 / Zero-Knowledge Protocol</span>
      <h1 className="verify-title">Zero-Knowledge Proof Generation</h1>
      <p className="verify-desc">
        Generate a cryptographic proof verifying required identity attributes without exposing underlying identity data to verifiers.
      </p>

      {/* WORKSPACE & VISUAL FLOW */}
      <div 
        style={{ 
          background: "var(--surface-2)", 
          border: "1px solid var(--border-medium)", 
          borderRadius: "10px", 
          padding: "32px", 
          margin: "28px 0" 
        }}
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr auto 1fr", alignItems: "center", gap: "16px", textAlign: "center" }}>
          
          {/* STEP 1: IDENTITY DATA */}
          <div style={{ background: "var(--surface-1)", padding: "18px", borderRadius: "8px", border: "1px solid var(--border-light)" }}>
            <div style={{ fontSize: "11px", color: "var(--text-tertiary)", marginBottom: "6px", fontWeight: "600", textTransform: "uppercase" }}>
              Identity Data
            </div>
            <div style={{ fontFamily: "monospace", color: "var(--cyan-light)", fontSize: "13px", fontWeight: "600" }}>
              0x7f8a...9b3c
            </div>
            <div style={{ fontSize: "11px", color: "var(--text-secondary)", marginTop: "4px" }}>
              Enclave Isolated
            </div>
          </div>

          <div style={{ color: proofGenerated ? "var(--emerald)" : "var(--cyan-light)", fontSize: "18px", fontWeight: "bold" }}>→</div>

          {/* STEP 2: ZK CIRCUIT */}
          <div 
            style={{ 
              background: "var(--surface-1)", 
              padding: "18px", 
              borderRadius: "8px", 
              border: isGenerating ? "1px solid var(--cyan)" : proofGenerated ? "1px solid var(--emerald)" : "1px solid var(--border-light)",
              boxShadow: isGenerating ? "0 0 16px var(--cyan-glow)" : proofGenerated ? "0 0 16px var(--emerald-glow)" : "none",
              transition: "all 0.3s ease"
            }}
          >
            <div style={{ fontSize: "11px", color: "var(--text-tertiary)", marginBottom: "6px", fontWeight: "600", textTransform: "uppercase" }}>
              zk-SNARK Circuit
            </div>
            <div style={{ fontSize: "13px", fontWeight: "600", color: isGenerating ? "var(--cyan-light)" : proofGenerated ? "var(--emerald-light)" : "var(--text-primary)" }}>
              {isGenerating ? "Computing..." : proofGenerated ? "Proof Compiled" : "Ready"}
            </div>
            <div style={{ fontSize: "11px", color: "var(--text-secondary)", marginTop: "4px" }}>
              Attribute Prover
            </div>
          </div>

          <div style={{ color: proofGenerated ? "var(--emerald)" : "var(--cyan-light)", fontSize: "18px", fontWeight: "bold" }}>→</div>

          {/* STEP 3: VERIFICATION CLAIM */}
          <div style={{ background: "var(--surface-1)", padding: "18px", borderRadius: "8px", border: proofGenerated ? "1px solid var(--emerald)" : "1px solid var(--border-light)" }}>
            <div style={{ fontSize: "11px", color: "var(--text-tertiary)", marginBottom: "6px", fontWeight: "600", textTransform: "uppercase" }}>
              Verification Claim
            </div>
            <div style={{ fontSize: "13px", fontWeight: "600", color: proofGenerated ? "var(--emerald)" : "var(--text-secondary)" }}>
              {proofGenerated ? "✓ Verified Claim" : "Pending Proof"}
            </div>
            <div style={{ fontSize: "11px", color: "var(--text-secondary)", marginTop: "4px" }}>
              {proofGenerated ? "Zero Exposure" : "Awaiting Output"}
            </div>
          </div>

        </div>

        {/* PROGRESS STATUS FEEDBACK */}
        {isGenerating && (
          <div style={{ marginTop: "24px", paddingTop: "20px", borderTop: "1px solid var(--border-light)", textAlign: "center" }}>
            <div style={{ color: "var(--cyan-light)", fontSize: "13px", fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
              <span className="status-dot"></span>
              {processingSteps[currentStepIndex]}
            </div>
          </div>
        )}

        {/* PROOF SUCCESS DISPLAY */}
        {proofGenerated && (
          <div style={{ marginTop: "24px", paddingTop: "20px", borderTop: "1px solid var(--border-medium)" }}>
            <div style={{ color: "var(--emerald)", fontSize: "13px", fontWeight: "600", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
              <span>✓</span> Proof Generated & Verified Successfully
            </div>
            <div style={{ background: "var(--surface-1)", padding: "12px 16px", borderRadius: "6px", border: "1px solid var(--border-light)", fontFamily: "monospace", fontSize: "12px", color: "var(--cyan-light)", wordBreak: "break-all" }}>
              Output Hash: {proofHash}
            </div>
          </div>
        )}
      </div>

      {/* ACTION BUTTON */}
      <div style={{ marginBottom: "28px" }}>
        {!proofGenerated ? (
          <button 
            className="btn-primary" 
            onClick={handleGenerateProof} 
            disabled={isGenerating}
            style={{ padding: "12px 24px" }}
          >
            {isGenerating ? "Computing Cryptographic Proof..." : "Generate Proof →"}
          </button>
        ) : (
          <span style={{ fontSize: "13px", color: "var(--emerald)", fontWeight: "500" }}>
            Cryptographic proof ready for validator consensus.
          </span>
        )}
      </div>

      <div className="step-actions">
        <Link href="/verify/pqc" className="btn-secondary">
          ← Back
        </Link>
        <Link 
          href="/verify/validation" 
          className="btn-primary" 
          style={{ 
            opacity: proofGenerated ? 1 : 0.4, 
            pointerEvents: proofGenerated ? "auto" : "none",
            transition: "all 0.3s ease"
          }}
        >
          Continue to Validation →
        </Link>
      </div>
    </div>
  );
}
