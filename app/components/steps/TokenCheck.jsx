"use client";

import { useState } from "react";

export default function TokenCheck() {
  const [checking, setChecking] = useState(false);
  const [valid, setValid] = useState(false);

  const checkToken = () => {
    setChecking(true);

    setTimeout(() => {
      setChecking(false);
      setValid(true);
    }, 1600);
  };

  return (
    <div className="step-card">
      <div className="step-icon">
        {valid ? "✓" : "🎫"}
      </div>

      <div className="step-content">
        <h2>Check Micro-Identity Token</h2>

        <p>
          The authentication service checks whether the micro-identity
          token is valid, active, and authorized for the requested service.
        </p>

        <div className="security-box">
          <div className="security-icon">
            {valid ? "✓" : "T"}
          </div>

          <div>
            <strong>
              {valid
                ? "Token Valid"
                : checking
                ? "Checking Token..."
                : "Token Ready for Validation"}
            </strong>

            <span>
              {valid
                ? "The token is valid and can be used for the requested service."
                : checking
                ? "Checking token authenticity and authorization..."
                : "The token received from the Hyperledger verification is ready to be checked."}
            </span>
          </div>
        </div>

        {!valid ? (
          <button
            onClick={checkToken}
            className="primary-button"
            disabled={checking}
          >
            {checking ? "Checking Token..." : "Check Token"}
            {!checking && <span>→</span>}
          </button>
        ) : (
          <div className="success-box">
            <strong>✓ Token Check Successful</strong>
            <span>Token Status: Valid</span>
            <span>Authorization: Confirmed</span>
            <span>Identity Data: Protected</span>
          </div>
        )}

        <p className="footer-text">
          Token Validation • Authorization • Privacy Preserved
        </p>
      </div>
    </div>
  );
}