"use client";

import { useState } from "react";

export default function ZKProof({ onContinue }) {
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const generateProof = () => {
    setGenerating(true);

    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
    }, 1800);
  };

  return (
    <div className="step-card">
      <div className="step-icon">
        {generated ? "✓" : "🛡️"}
      </div>

      <div className="step-content">
        <h2>Zero-Knowledge Proof</h2>

        <p>
          A zero-knowledge proof is generated to verify the user's
          authentication without exposing sensitive identity information.
        </p>

        <div className="security-box">
          <div className="security-icon">
            {generated ? "✓" : generating ? "◌" : "ZK"}
          </div>

          <div>
            <strong>
              {generated
                ? "ZK Proof Generated"
                : generating
                ? "Generating Proof..."
                : "Proof Generator Ready"}
            </strong>

            <span>
              {generated
                ? "The proof has been generated without exposing the underlying identity data."
                : generating
                ? "Creating a privacy-preserving cryptographic proof..."
                : "Generate a proof that verifies the required claim without revealing the user's identity."}
            </span>
          </div>
        </div>

        {!generated ? (
          <button
            className="primary-button"
            onClick={generateProof}
            disabled={generating}
          >
            {generating ? "Generating..." : "Generate ZK Proof"}
            {!generating && <span>→</span>}
          </button>
        ) : (
          <button
            className="primary-button"
            onClick={onContinue}
          >
            Continue to Micro-Identity Token
            <span>→</span>
          </button>
        )}

        <p className="footer-text">
          Zero-Knowledge • No Identity Disclosure
        </p>
      </div>
    </div>
  );
}