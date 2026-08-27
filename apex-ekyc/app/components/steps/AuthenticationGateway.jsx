"use client";

import { useState } from "react";

export default function AuthenticationGateway() {
  const [authenticated, setAuthenticated] = useState(false);

  const authenticate = () => {
    setAuthenticated(true);
  };

  return (
    <div className="step-card">
      <div className="step-icon">🛡️</div>

      <div className="step-content">
        <h2>Secure Authentication Gateway</h2>

        <p>
          The gateway receives the shared token and establishes a secure
          channel for privacy-preserving identity verification.
        </p>

        <div className="security-box">
          <div className="security-icon">
            {authenticated ? "✓" : "🔒"}
          </div>

          <div>
            <strong>
              {authenticated
                ? "Secure Channel Established"
                : "Gateway Ready"}
            </strong>

            <span>
              {authenticated
                ? "The authentication request has been securely received."
                : "Waiting for the user's shared identity token."}
            </span>
          </div>
        </div>

        {!authenticated ? (
          <button
            onClick={authenticate}
            className="primary-button"
          >
            Authenticate Request
            <span>→</span>
          </button>
        ) : (
          <div className="success-box">
            <strong>✓ Authentication Gateway Active</strong>
            <span>Token received securely</span>
            <span>Session: Encrypted</span>
            <span>Identity data: Protected</span>
          </div>
        )}

        <p className="footer-text">
          Secure Gateway • Encrypted Session • Privacy Preserved
        </p>
      </div>
    </div>
  );
}