import { useEffect, useState } from "react";

// Landing page for Supabase's "Reset password" email link
// (redirectTo: 'https://impulsegrowth.online/reset-password' in
// impulse-app's App.js — see handleForgotPassword there). Unlike
// EmailConfirmed.jsx, nothing has actually happened yet by the time
// someone lands here — the recovery token is still sitting unused in
// this URL (either `?code=` or `#access_token=&refresh_token=`,
// depending on Supabase's configured auth flow). This page doesn't touch
// it at all; it only forwards the same query/hash straight into the
// app's own deep link so impulse-app's App.js can exchange it for a
// session and show the "set a new password" screen there — exactly the
// same division of labor as EmailConfirmed.jsx, just with the token
// passed through instead of nothing.
export default function ResetPassword() {
  const [deepLinkTried, setDeepLinkTried] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const suffix = window.location.hash || window.location.search || "";
      window.location.href = `impulse://reset-password${suffix}`;
      setDeepLinkTried(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="reset-wrap">
        <div className="reset-card reveal visible">
          <div className="reset-icon">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zM8 11V7a4 4 0 118 0v4"
                stroke="var(--orange)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="reset-logo">
            <span style={{ color: "var(--white)" }}>Im</span>
            <span style={{ color: "var(--orange)" }}>pulse</span>
          </div>

          <h1>Taking you to Impulse</h1>
          <p>Opening the app to finish resetting your password.</p>

          {deepLinkTried && (
            <p className="reset-hint">
              If the app didn't open automatically, open it yourself and the
              reset should pick up right where this left off. This link only
              works once and expires shortly, so if it's stopped working,
              request a new one from the app.
            </p>
          )}
        </div>
      </div>

      <style>{`
        .reset-wrap {
          min-height: 100vh;
          width: 100%;
          background: var(--black);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          box-sizing: border-box;
        }
        .reset-card {
          max-width: 420px;
          width: 100%;
          background: var(--near-black);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 2.5rem 2rem;
          text-align: center;
        }
        .reset-icon {
          width: 64px;
          height: 64px;
          margin: 0 auto 1.5rem;
          border-radius: 50%;
          background: rgba(255, 107, 53, 0.1);
          border: 1px solid rgba(255, 107, 53, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .reset-icon svg { width: 28px; height: 28px; }
        .reset-logo {
          font-family: "Syne", sans-serif;
          font-weight: 800;
          font-size: 1.1rem;
          letter-spacing: -0.03em;
          margin-bottom: 1.5rem;
        }
        .reset-card h1 {
          font-family: "Syne", sans-serif;
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--white);
          margin: 0 0 0.75rem;
        }
        .reset-card p {
          font-family: "DM Sans", sans-serif;
          font-size: 0.95rem;
          color: rgba(255,255,255,0.65);
          line-height: 1.6;
          margin: 0;
        }
        .reset-hint {
          margin-top: 1rem !important;
          font-size: 0.85rem !important;
          color: var(--muted) !important;
        }
      `}</style>
    </>
  );
}
