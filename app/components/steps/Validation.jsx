"use client";

import { useState } from "react";

export default function Validation({ onContinue }) {
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState(null);

  const validateToken = () => {
    setChecking(true);

    setTimeout(() => {
      setChecking(false);
      setResult("valid");
    }, 1800);
  };

  return (
    <div className="step-card">
      <div className="step-icon">
        {result === "valid" ? "✓" : "?"}
      </div>

      <div className="step-content">
        <h2>Token Validation</h2>

        <p>
          The system determines whether the micro-identity token is
          valid and authorized for the requested service.
        </p>

        <div className="security-box">
          <div className="security-icon">
            {result === "valid" ? "✓" : "?"}
          </div>

          <div>
            <strong>
              {result === "valid"
                ? "Token is Valid"
                : checking
                ? "Validating Token..."
                : "Ready to Validate"}
            </strong>

            <span>
              {result === "valid"
                ? "The token has been successfully validated."
                : checking
                ? "Checking authenticity, validity and authorization..."
                : "The system will verify the token before granting access."}
            </span>
          </div>
        </div>

        {!result && (
          <button
            className="primary-button"
            onClick={validateToken}
            disabled={checking}
          >
            {checking ? "Validating..." : "Validate Token"}
            {!checking && <span>→</span>}
          </button>
        )}

        {result === "valid" && (
          <>
            <div className="success-box">
              <strong>✓ VALID</strong>

              <span>
                Token authenticity: Verified
              </span>

              <span>
                Authorization: Confirmed
              </span>

              <span>
                Identity disclosure: Restricted
              </span>
            </div>

            <button
              className="primary-button"
              onClick={onContinue}
            >
              Continue to Service
              <span>→</span>
            </button>
          </>
        )}

        <p className="footer-text">
          Token Validation • Access Control • Privacy Preserved
        </p>
      </div>
    </div>
  );
}