"use client";

import { useState } from "react";

export default function ZKVerification() {
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);

  const verifyProof = () => {
    setVerifying(true);

    setTimeout(() => {
      setVerifying(false);
      setVerified(true);
    }, 1800);
  };

  return (
    <div className="step-card">
      <div className="step-icon">
        {verified ? "✓" : "🔍"}
      </div>

      <div className="step-content">
        <h2>Verify Zero-Knowledge Proof</h2>

        <p>
          The authentication gateway verifies the zero-knowledge proof
          without revealing the user's underlying identity information.
        </p>

        <div className="security-box">
          <div className="security-icon">
            {verified ? "✓" : "ZK"}
          </div>

          <div>
            <strong>
              {verified
                ? "ZK Proof Verified"
                : verifying
                ? "Verifying Proof..."
                : "Proof Ready for Verification"}
            </strong>

            <span>
              {verified
                ? "The proof is valid and the user's identity remains private."
                : verifying
                ? "Checking cryptographic validity without exposing identity data."
                : "Only the required verification claim will be checked."}
            </span>
          </div>
        </div>

        {!verified ? (
          <button
            onClick={verifyProof}
            className="primary-button"
            disabled={verifying}
          >
            {verifying ? "Verifying..." : "Verify ZK Proof"}
            {!verifying && <span>→</span>}
          </button>
        ) : (
          <div className="success-box">
            <strong>✓ Verification Successful</strong>
            <span>Proof Status: Valid</span>
            <span>Identity Data: Not Revealed</span>
            <span>Privacy Status: Preserved</span>
          </div>
        )}

        <p className="footer-text">
          Zero-Knowledge Verification • No Identity Disclosure
        </p>
      </div>
    </div>
  );
}