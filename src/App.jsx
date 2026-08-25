import { useState } from "react";
import "./App.css";

function App() {
  const [step, setStep] = useState(1);

  const startVerification = () => {
    setStep(2);

    setTimeout(() => {
      setStep(3);
    }, 1500);

    setTimeout(() => {
      setStep(4);
    }, 3000);
  };

  return (
    <div className="app">

      <header className="header">
        <div className="logo">
          APEX <span>e-KYC</span>
        </div>

        <div className="header-subtitle">
          Aadhaar • Secure Digital Identity
        </div>
      </header>

      <main className="container">

        <section className="hero">
          <h1>APEX e-KYC</h1>

          <p>
            Post-Quantum Secure Aadhaar Verification
          </p>

          <span className="security-badge">
            🔐 Post-Quantum Encrypted
          </span>
        </section>


        <section className="card">

          <h2>Start e-KYC Verification</h2>

          <div className="input-group">

            <label>Aadhaar Number</label>

            <input
              type="text"
              placeholder="Enter 12-digit Aadhaar number"
              maxLength="12"
            />

          </div>

          <button
            className="primary-btn"
            onClick={startVerification}
          >
            Start Verification
          </button>

        </section>


        <section className="card">

          <h2>Verification Process</h2>

          <div className="steps">

            <div className={`step ${step >= 1 ? "completed" : ""}`}>
              <div className="step-number">
                {step >= 1 ? "✓" : "1"}
              </div>

              <div>
                <strong>Aadhaar Submitted</strong>
                <div>Identity information received</div>
              </div>
            </div>


            <div className={`step ${step >= 2 ? "completed" : ""}`}>
              <div className="step-number">
                {step >= 2 ? "✓" : "2"}
              </div>

              <div>
                <strong>Identity Verification</strong>
                <div>
                  {step >= 2
                    ? "Identity verified"
                    : "Waiting for verification..."}
                </div>
              </div>
            </div>


            <div className={`step ${step >= 3 ? "completed" : ""}`}>
              <div className="step-number">
                {step >= 3 ? "✓" : "3"}
              </div>

              <div>
                <strong>Post-Quantum Encryption</strong>
                <div>
                  {step >= 3
                    ? "Data securely encrypted"
                    : "Waiting for encryption..."}
                </div>
              </div>
            </div>


            <div className={`step ${step >= 4 ? "completed" : ""}`}>
              <div className="step-number">
                {step >= 4 ? "✓" : "4"}
              </div>

              <div>
                <strong>e-KYC Completed</strong>

                <div>
                  {step >= 4
                    ? "Verification successful"
                    : "Waiting for completion..."}
                </div>
              </div>
            </div>

          </div>

        </section>


        {step >= 4 && (
          <div className="status success">
            ✅ e-KYC verification completed successfully.
          </div>
        )}

      </main>


      <footer className="footer">
        APEX e-KYC • Dummy Prototype • Backend integration pending
      </footer>

    </div>
  );
}

export default App;