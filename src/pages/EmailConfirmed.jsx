import { useEffect, useState } from "react";

// Landing page for Supabase's "Confirm signup" email link
// (emailRedirectTo in impulse-app's src/lib/supabase.js / App.js). By the
// time someone lands here, Supabase has already verified their email
// server-side — this page is purely informational, telling them to go
// back to the app and log in.
export default function EmailConfirmed() {
  const [deepLinkTried, setDeepLinkTried] = useState(false);

  useEffect(() => {
    // Best-effort: if they're on the phone that has the app installed,
    // this silently opens it. If nothing's registered to handle it (no
    // app installed, or viewing on a desktop), nothing visible happens —
    // the page below is the real fallback either way.
    const timer = setTimeout(() => {
      window.location.href = "impulse://auth-confirm";
      setDeepLinkTried(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="confirmed-wrap">
        <div className="confirmed-card reveal visible">
          <div className="confirmed-icon">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M5 13l4 4L19 7"
                stroke="var(--success)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="confirmed-logo">
            <span style={{ color: "var(--white)" }}>Im</span>
            <span style={{ color: "var(--orange)" }}>pulse</span>
          </div>

          <h1>Your email is confirmed</h1>
          <p>
            You're all set — head back to the Impulse app and log in with
            the email and password you signed up with.
          </p>

          {deepLinkTried && (
            <p className="confirmed-hint">
              If the app didn't open automatically, just open it yourself
              from your home screen.
            </p>
          )}
        </div>
      </div>

      <style>{`
        .confirmed-wrap {
          min-height: 100vh;
          width: 100%;
          background: var(--black);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          box-sizing: border-box;
        }
        .confirmed-card {
          max-width: 420px;
          width: 100%;
          background: var(--near-black);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 2.5rem 2rem;
          text-align: center;
        }
        .confirmed-icon {
          width: 64px;
          height: 64px;
          margin: 0 auto 1.5rem;
          border-radius: 50%;
          background: rgba(34, 197, 94, 0.1);
          border: 1px solid rgba(34, 197, 94, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .confirmed-icon svg { width: 28px; height: 28px; }
        .confirmed-logo {
          font-family: "Syne", sans-serif;
          font-weight: 800;
          font-size: 1.1rem;
          letter-spacing: -0.03em;
          margin-bottom: 1.5rem;
        }
        .confirmed-card h1 {
          font-family: "Syne", sans-serif;
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--white);
          margin: 0 0 0.75rem;
        }
        .confirmed-card p {
          font-family: "DM Sans", sans-serif;
          font-size: 0.95rem;
          color: rgba(255,255,255,0.65);
          line-height: 1.6;
          margin: 0;
        }
        .confirmed-hint {
          margin-top: 1rem !important;
          font-size: 0.85rem !important;
          color: var(--muted) !important;
        }
      `}</style>
    </>
  );
}
