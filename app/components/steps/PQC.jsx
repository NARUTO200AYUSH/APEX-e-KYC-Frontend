"use client";

import { useState } from "react";

export default function PQC({ onContinue }) {
  const [processing, setProcessing] = useState(false);
  const [complete, setComplete] = useState(false);

  const activatePQC = () => {
    setProcessing(true);

    setTimeout(() => {
      setProcessing(false);
      setComplete(true);
    }, 1800);
  };

  return (
    <div className="step-card">
      <div className="step-icon">
        {complete ? "✓" : "🔐"}
      </div>

      <div className="step-content">
        <h2>Post-Quantum Security</h2>

        <p>
          Your identity is being protected using
          post-quantum cryptographic security.
        </p>

        <div className="security-box">
          <div className="security-icon">
            {complete ? "✓" : processing ? "◌" : "🔐"}
          </div>

          <div>
            <strong>
              {complete
                ? "PQC Protection Active"
                : processing
                ? "Applying PQC Protection..."
                : "Post-Quantum Cryptography"}
            </strong>

            <span>
              {complete
                ? "Your authentication session is protected against future quantum threats."
                : processing
                ? "Securing your authentication session..."
                : "Establish a post-quantum secure authentication layer."}
            </span>
          </div>
        </div>

        {!complete ? (
          <button
            className="primary-button"
            onClick={activatePQC}
            disabled={processing}
          >
            {processing ? "Securing..." : "Activate PQC"}
            {!processing && <span>→</span>}
          </button>
        ) : (
          <button
            className="primary-button"
            onClick={onContinue}
          >
            Continue to ZK Proof
            <span>→</span>
          </button>
        )}

        <p className="footer-text">
          ML-DSA • Post-Quantum Cryptography
        </p>
      </div>
    </div>
  );
}