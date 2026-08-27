"use client";

import { useState } from "react";

export default function ServiceAttribute({ onContinue }) {
  const [released, setReleased] = useState(false);

  const releaseAttribute = () => {
    setReleased(true);
  };

  return (
    <div className="step-card">
      <div className="step-icon">
        {released ? "✓" : "📄"}
      </div>

      <div className="step-content">
        <h2>Required Attribute Only</h2>

        <p>
          The requesting service receives only the identity attribute
          required for the transaction. No unnecessary personal data
          is disclosed.
        </p>

        <div className="security-box">
          <div className="security-icon">
            {released ? "✓" : "🔒"}
          </div>

          <div>
            <strong>
              {released
                ? "Attribute Released Securely"
                : "Selective Disclosure"}
            </strong>

            <span>
              {released
                ? "Only the required attribute has been shared with the service."
                : "The system prepares the minimum required identity attribute."}
            </span>
          </div>
        </div>

        {!released ? (
          <button
            className="primary-button"
            onClick={releaseAttribute}
          >
            Release Required Attribute
            <span>→</span>
          </button>
        ) : (
          <>
            <div className="success-box">
              <strong>✓ Attribute Successfully Shared</strong>

              <span>
                Attribute: Verification Status
              </span>

              <span>
                Value: Verified
              </span>

              <span>
                Additional Identity Data: Not Shared
              </span>
            </div>

            <button
              className="primary-button"
              onClick={onContinue}
            >
              Continue to HSM
              <span>→</span>
            </button>
          </>
        )}

        <p className="footer-text">
          Minimum Disclosure • Privacy Preserved • User Controlled
        </p>
      </div>
    </div>
  );
}