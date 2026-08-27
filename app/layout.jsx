import "./globals.css";

export const metadata = {
  title: "APEX e-KYC — Secure Digital Identity Infrastructure",
  description: "Privacy-first identity verification architecture combining post-quantum cryptography, zero-knowledge proofs, and verifiable credentials.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}