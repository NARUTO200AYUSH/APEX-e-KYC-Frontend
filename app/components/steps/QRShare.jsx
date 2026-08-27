"use client";

import { useState } from "react";

export default function QRShare({ onContinue }) {
  const [sharing, setSharing] = useState(false);
  const [shared, setShared] = useState(false);

  const shareQR = () => {
    setSharing(true);

    setTimeout(() => {
      setSharing(false);
      setShared(true);
    }, 1400);
  };

  return (
    <div className="step-card">
      <div className="step-icon">
        {shared ? "✓" : "📱"}
      </div>

      <div className="step-content">
        <h2>Share Secure QR</h2>

        <p>
          Share the micro-identity token securely through a QR code
          with the authentication gateway.
        </p>

        <div className="security-box">
          <div className="security-icon">
            {shared ? "✓" : "QR"}
          </div>

          <div>
            <strong>
              {shared
                ? "QR Code Shared Securely"
                : sharing
                ? "Sharing QR Code..."
                : "Secure QR Ready"}
            </strong>

            <span>
              {shared
                ? "The micro-identity token has been securely transmitted."
                : sharing
                ? "Establishing a secure transmission..."
                : "The QR contains the temporary micro-identity token."}
            </span>
          </div>
        </div>

        {!shared ? (
          <button
            className="primary-button"
            onClick={shareQR}
            disabled={sharing}
          >
            {sharing ? "Sharing..." : "Share QR Code"}
            {!sharing && <span>→</span>}
          </button>
        ) : (
          <>
            <div className="success-box">
              <strong>✓ QR Transmission Complete</strong>

              <span>
                Token: MI-TKN-••••••••
              </span>

              <span>
                Recipient: Authentication Gateway
              </span>

              <span>
                Transmission: Secure
              </span>
            </div>

            <button
              className="primary-button"
              onClick={onContinue}
            >
              Continue to Gateway
              <span>→</span>
            </button>
          </>
        )}

        <p className="footer-text">
          Secure QR • Encrypted Transmission • Privacy Preserved
        </p>
      </div>
    </div>
  );
}