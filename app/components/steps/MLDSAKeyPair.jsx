"use client";

import { useState } from "react";

export default function MLDSAKeyPair() {
  const [generated, setGenerated] = useState(false);

  const generateKeyPair = () => {
    setGenerated(true);
  };

  return (
    <div className="step-card">
      <div className="step-icon">🔐</div>

      <div className="step-content">
        <h2>ML-DSA Key Pair</h2>

        <p>
          The device generates a post-quantum ML-DSA public and private
          key pair for secure authentication.
        </p>

        {!generated ? (
          <button onClick={generateKeyPair} className="primary-button">
            Generate Key Pair
          </button>
        ) : (
          <div className="success-box">
            <strong>✓ ML-DSA Key Pair Generated</strong>
            <span>Public Key: ML-DSA-Public-Key-••••••</span>
            <span>Private Key: Securely stored on device</span>
          </div>
        )}
      </div>
    </div>
  );
}
