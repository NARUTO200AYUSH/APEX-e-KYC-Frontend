"use client";

import Link from "next/link";

export default function Home() {
  const stepsList = [
    { num: "01", title: "Consent", desc: "User authorizes zero-knowledge attribute verification session.", route: "/verify/consent" },
    { num: "02", title: "Identity", desc: "Local identity payload prepared in isolated enclave memory.", route: "/verify/identity" },
    { num: "03", title: "PQC Protection", desc: "Post-quantum key encapsulation secures session payload.", route: "/verify/pqc" },
    { num: "04", title: "Zero-Knowledge", desc: "Cryptographic proof verifies claims without revealing raw data.", route: "/verify/zk-proof" },
    { num: "05", title: "Validation", desc: "Verification nodes validate proof against compliance rules.", route: "/verify/validation" },
    { num: "06", title: "Credential", desc: "Tamper-evident verifiable digital credential issued.", route: "/verify/credential" },
  ];

  return (
    <div className="apex-page">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-left">
          <div className="brand-mark">A</div>
          <span className="brand-text-main">APEX Identity Network</span>
        </div>

        <div className="nav-right">
          <div className="nav-status">
            <span className="status-dot"></span>
            Isolated Security Enclave
          </div>
          <Link href="/verify" className="btn-primary">
            Start Verification →
          </Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <main style={{ width: "100%", maxWidth: "1080px", margin: "0 auto", padding: "140px 4vw 80px", flex: 1 }}>
        
        {/* RESTRAINED SECURITY METADATA STRIP */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "var(--surface-1)", border: "1px solid var(--border-medium)", padding: "5px 14px", borderRadius: "100px", fontSize: "12px", color: "var(--text-secondary)", marginBottom: "32px" }}>
          <span style={{ color: "var(--emerald)", fontWeight: "500" }}>Privacy-first</span>
          <span style={{ opacity: 0.3 }}>•</span>
          <span style={{ color: "var(--cyan-light)", fontWeight: "500" }}>Zero-knowledge proof</span>
          <span style={{ opacity: 0.3 }}>•</span>
          <span style={{ color: "var(--emerald)", fontWeight: "500" }}>PQC protected</span>
        </div>

        <h1 style={{ fontSize: "clamp(42px, 6vw, 64px)", fontWeight: "800", letterSpacing: "-0.03em", lineHeight: "1.1", marginBottom: "20px", background: "linear-gradient(180deg, #FFFFFF 0%, #CBD5E1 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          Verification, reimagined.
        </h1>

        <p style={{ fontSize: "clamp(16px, 2vw, 19px)", color: "var(--text-secondary)", maxWidth: "580px", lineHeight: "1.6", marginBottom: "36px", fontWeight: "400" }}>
          A privacy-first identity verification platform engineered to prove identity attributes without revealing underlying personal data.
        </p>

        <div style={{ display: "flex", gap: "16px", marginBottom: "90px" }}>
          <Link href="/verify" className="btn-primary" style={{ padding: "14px 32px", fontSize: "15px" }}>
            Start Verification →
          </Link>
        </div>

        {/* VERIFICATION PROCESS JOURNEY */}
        <section style={{ borderTop: "1px solid var(--border-light)", paddingTop: "64px" }}>
          <div style={{ marginBottom: "40px" }}>
            <h2 style={{ fontSize: "22px", fontWeight: "700", color: "var(--text-primary)", marginBottom: "6px" }}>
              Verification Journey
            </h2>
            <p style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
              Six-stage cryptographic pipeline from consent to verifiable credential issuance.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px" }}>
            {stepsList.map((step) => (
              <Link href={step.route} key={step.num} style={{ textDecoration: "none" }}>
                <div 
                  style={{ 
                    background: "var(--surface-1)", 
                    border: "1px solid var(--border-medium)", 
                    borderRadius: "10px", 
                    padding: "22px", 
                    height: "100%",
                    transition: "all 0.2s ease" 
                  }}
                  className="journey-card"
                >
                  <div style={{ color: "var(--emerald)", fontSize: "12px", fontWeight: "700", marginBottom: "6px" }}>
                    {step.num}
                  </div>
                  <h3 style={{ fontSize: "16px", fontWeight: "600", color: "var(--text-primary)", marginBottom: "6px" }}>
                    {step.title}
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: "1.5" }}>
                    {step.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid var(--border-light)", padding: "28px 4vw", fontSize: "12px", color: "var(--text-tertiary)", display: "flex", justifyContent: "space-between", maxWidth: "1080px", margin: "0 auto", width: "100%" }}>
        <span>APEX Digital Identity Protocol</span>
        <span>Cryptographic Verification System</span>
      </footer>
    </div>
  );
}