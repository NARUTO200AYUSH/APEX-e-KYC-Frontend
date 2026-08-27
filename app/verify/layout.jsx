"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const steps = [
  { path: "/verify/consent", label: "Consent", num: "01" },
  { path: "/verify/identity", label: "Identity", num: "02" },
  { path: "/verify/pqc", label: "PQC", num: "03" },
  { path: "/verify/zk-proof", label: "ZK Proof", num: "04" },
  { path: "/verify/validation", label: "Validation", num: "05" },
  { path: "/verify/credential", label: "Credential", num: "06" },
];

export default function VerifyLayout({ children }) {
  const pathname = usePathname();
  const currentStepIndex = steps.findIndex((s) => s.path === pathname);

  return (
    <div className="verify-layout-wrapper">
      {/* VERIFY NAVBAR */}
      <header className="verify-nav">
        <Link href="/" className="nav-left">
          <div className="brand-mark">A</div>
          <span className="brand-text-main">APEX Verification Network</span>
        </Link>

        <div className="nav-right">
          <div className="nav-status">
            <span className="status-dot"></span>
            Isolated Security Enclave
          </div>
          <Link href="/" className="btn-outline">
            ← Exit Flow
          </Link>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="verify-container">
        {/* STEP PROGRESS TRACKER */}
        {pathname !== "/verify" && (
          <div className="progress-bar-container">
            <div className="progress-track-row">
              {steps.map((s, idx) => {
                const isCompleted = currentStepIndex > idx;
                const isActive = currentStepIndex === idx;

                return (
                  <div key={s.path} style={{ display: "flex", alignItems: "center", flex: idx < steps.length - 1 ? 1 : "initial" }}>
                    <div
                      className={`progress-step-item ${
                        isActive ? "active" : isCompleted ? "completed" : ""
                      }`}
                    >
                      <div className="step-circle">
                        {isCompleted ? "✓" : s.num}
                      </div>
                      <span>{s.label}</span>
                    </div>

                    {idx < steps.length - 1 && (
                      <div
                        className={`progress-divider ${
                          isCompleted ? "completed" : ""
                        }`}
                        style={{ margin: "0 12px" }}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {children}
      </main>
    </div>
  );
}
