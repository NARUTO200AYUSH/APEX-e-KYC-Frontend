"use client";

import { useState } from "react";

export default function HSM({ onComplete }) {
  const [securing, setSecuring] = useState(false);
  const [secured, setSecured] = useState(false);

  const secureData = () => {
    setSecuring(true);

    setTimeout(() => {
      setSecuring(false);
      setSecured(true);
    }, 2000);
  };

  return (
    <div className="step-card">
      <div className="step-icon">
        {secured ? "✓" : "🔐"}
      </div>

      <div className="step-content">
        <h2>Hardware Security Module</h2>

        <p>
          The verified identity attribute is protected using a
          Hardware Security Module before the e-KYC process is completed.
        </p>

        <div className="security-box">
          <div className="security-icon">
            {secured ? "✓" : "HSM"}
          </div>

          <div>
            <strong>
              {secured
                ? "Identity Attribute Secured"
                : securing
                ? "Securing Attribute..."
                : "HSM Ready"}
            </strong>

            <span>
              {secured
                ? "The required attribute has been securely processed and protected."
                : securing
                ? "Applying hardware-backed security..."
                : "Hardware-backed protection is ready for the verified attribute."}
            </span>
          </div>
        </div>

        {!secured ? (
          <button
            className="primary-button"
            onClick={secureData}
            disabled={securing}
          >
            {securing ? "Securing..." : "Secure with HSM"}
            {!securing && <span>→</span>}
          </button>
        ) : (
          <>
            <div className="success-box">
              <strong>✓ HSM Security Complete</strong>

              <span>
                Attribute Protection: Active
              </span>

              <span>
                Hardware Security: Enabled
              </span>

              <span>
                Sensitive Identity Data: Protected
              </span>
            </div>

            <button
              className="primary-button"
              onClick={onComplete}
            >
              Complete e-KYC
              <span>✓</span>
            </button>
          </>
        )}

        <p className="footer-text">
          Hardware Security • Protected Processing • Privacy Preserved
        </p>
      </div>
    </div>
  );
}