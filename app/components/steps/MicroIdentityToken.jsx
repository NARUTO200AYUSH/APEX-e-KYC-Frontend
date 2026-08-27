"use client";

import { useState } from "react";

export default function MicroIdentityToken({ onContinue }) {
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const generateToken = () => {
    setGenerating(true);

    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
    }, 1600);
  };

  return (
    <div className="step-card">
      <div className="step-icon">
        {generated ? "✓" : "🎫"}
      </div>

      <div className="step-content">
        <h2>Micro-Identity Token</h2>

        <p>
          A temporary micro-identity token is created from the verified
          authentication data without exposing the user's full identity.
        </p>

        <div className="security-box">
          <div className="security-icon">
            {generated ? "✓" : generating ? "◌" : "T"}
          </div>

          <div>
            <strong>
              {generated
                ? "Micro-Identity Token Generated"
                : generating
                ? "Generating Token..."
                : "Token Generator Ready"}
            </strong>

            <span>
              {generated
                ? "A temporary privacy-preserving identity token has been created."
                : generating
                ? "Creating a secure micro-identity representation..."
                : "The token will contain only the information required for verification."}
            </span>
          </div>
        </div>

        {!generated ? (
          <button
            className="primary-button"
            onClick={generateToken}
            disabled={generating}
          >
            {generating ? "Generating..." : "Generate Micro-Identity Token"}
            {!generating && <span>→</span>}
          </button>
        ) : (
          <>
            <div className="success-box">
              <strong>✓ Token Created</strong>

              <span>
                Token ID: MI-TKN-••••••••
              </span>

              <span>
                Status: Active
              </span>

              <span>
                Full Identity: Not Exposed
              </span>
            </div>

            <button
              className="primary-button"
              onClick={onContinue}
            >
              Continue to QR Sharing
              <span>→</span>
            </button>
          </>
        )}

        <p className="footer-text">
          Minimal Identity • Temporary Token • Privacy Preserved
        </p>
      </div>
    </div>
  );
}