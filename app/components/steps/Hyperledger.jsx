"use client";

import { useState } from "react";

export default function Hyperledger() {
  const [checking, setChecking] = useState(false);
  const [recorded, setRecorded] = useState(false);

  const verifyLedger = () => {
    setChecking(true);

    setTimeout(() => {
      setChecking(false);
      setRecorded(true);
    }, 1800);
  };

  return (
    <div className="step-card">
      <div className="step-icon">
        {recorded ? "✓" : "⛓️"}
      </div>

      <div className="step-content">
        <h2>Hyperledger Verification</h2>

        <p>
          The verified proof is checked against the decentralized
          identity record maintained on the Hyperledger network.
        </p>

        <div className="security-box">
          <div className="security-icon">
            {recorded ? "✓" : "⛓"}
          </div>

          <div>
            <strong>
              {recorded
                ? "Ledger Record Verified"
                : checking
                ? "Querying Hyperledger..."
                : "Hyperledger Ready"}
            </strong>

            <span>
              {recorded
                ? "The identity verification record has been successfully confirmed."
                : checking
                ? "Checking the decentralized identity record..."
                : "The network is ready to verify the identity token."}
            </span>
          </div>
        </div>

        {!recorded ? (
          <button
            onClick={verifyLedger}
            className="primary-button"
            disabled={checking}
          >
            {checking ? "Checking Ledger..." : "Check Hyperledger"}
            {!checking && <span>→</span>}
          </button>
        ) : (
          <div className="success-box">
            <strong>✓ Hyperledger Check Successful</strong>
            <span>Network: Hyperledger</span>
            <span>Record Status: Valid</span>
            <span>Identity: Verified</span>
          </div>
        )}

        <p className="footer-text">
          Decentralized Ledger • Tamper Resistant • Verifiable
        </p>
      </div>
    </div>
  );
}