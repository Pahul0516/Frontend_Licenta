import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { useHistory } from 'react-router-dom';

/* ── Inline SVG icons ────────────────────────────────────── */
const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <path d="M17.64 9.2a10.3 10.3 0 0 0-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.71-1.57 2.68-3.88 2.68-6.62Z" fill="#4285F4"/>
    <path d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26a5.4 5.4 0 0 1-8.05-2.84H.96v2.33A9 9 0 0 0 9 18Z" fill="#34A853"/>
    <path d="M3.99 10.72A5.4 5.4 0 0 1 3.71 9c0-.6.1-1.18.28-1.72V4.95H.96A9 9 0 0 0 0 9c0 1.45.35 2.82.96 4.05l3.03-2.33Z" fill="#FBBC05"/>
    <path d="M9 3.58a4.86 4.86 0 0 1 3.44 1.35l2.58-2.58A8.63 8.63 0 0 0 9 0a9 9 0 0 0-8.04 4.95l3.03 2.33A5.4 5.4 0 0 1 9 3.58Z" fill="#EA4335"/>
  </svg>
);

const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
);

const LockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);

const EyeIcon = ({ show }: { show: boolean }) =>
  show ? (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  ) : (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    </svg>
  );

/* ── Component ───────────────────────────────────────────── */
const Login: React.FC = () => {
  const [email, setEmail]           = useState('');
  const [password, setPassword]     = useState('');
  const [showPw, setShowPw]         = useState(false);
  const [loading, setLoading]       = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError]           = useState<string | null>(null);
  const [success, setSuccess]       = useState<string | null>(null);
  const [isRegistering, setIsRegistering] = useState(false);
  const history = useHistory();

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { setError('Please fill in all fields.'); return; }
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      if (isRegistering) {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        setSuccess('Account created! Check your email to confirm your address.');
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        history.replace('/home');
      }
    } catch (e: any) {
      setError(e.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    setError(null);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: window.location.origin + '/home' },
      });
      if (error) throw error;
    } catch (e: any) {
      setError(e.message);
      setGoogleLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      {/* ── Decorative background ── */}
      <div className="bg-orbs">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      {/* ── Grid overlay ── */}
      <div style={styles.grid} />

      {/* ── Content ── */}
      <div style={styles.wrapper}>
        {/* Logo */}
        <div style={styles.logoWrap}>
          <div style={styles.logoIcon}>
            <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
              <rect x="6" y="6" width="36" height="36" rx="8" fill="rgba(139,124,246,0.2)" stroke="rgba(139,124,246,0.6)" strokeWidth="1.5"/>
              <path d="M24 6V42" stroke="rgba(139,124,246,0.5)" strokeWidth="1.5"/>
              <path d="M12 14h8M12 20h8M12 26h6M12 32h4" stroke="rgba(200,190,255,0.7)" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M28 14h8M28 20h8M28 26h6M28 32h4" stroke="rgba(200,190,255,0.7)" strokeWidth="1.5" strokeLinecap="round"/>
              <circle cx="24" cy="24" r="2.5" fill="rgba(245,158,11,0.8)"/>
            </svg>
          </div>
          <div>
            <h1 style={styles.logoTitle}>
              Lifelog <span style={styles.logoAccent}>Narrative</span>
            </h1>
            <p style={styles.logoSub}>Your memories, beautifully narrated</p>
          </div>
        </div>

        {/* Card */}
        <div className="glass-card" style={styles.card}>
          {/* Card header */}
          <div style={styles.cardHeader}>
            <div style={styles.dot} />
            <div style={{ ...styles.dot, background: 'rgba(245,158,11,0.6)' }} />
            <div style={{ ...styles.dot, background: 'rgba(16,185,129,0.6)' }} />
          </div>

          <h2 style={styles.cardTitle}>
            {isRegistering ? 'Create account' : 'Welcome back'}
          </h2>
          <p style={styles.cardSub}>
            {isRegistering
              ? 'Start journaling your life story'
              : 'Sign in to continue your narrative'}
          </p>

          {/* Google button */}
          <button
            className="btn btn-social btn-block"
            onClick={handleGoogleLogin}
            disabled={googleLoading || loading}
            style={{ marginBottom: '20px', fontSize: '14px' }}
          >
            {googleLoading ? <div className="spinner" /> : <GoogleIcon />}
            Continue with Google
          </button>

          <div className="divider" style={{ marginBottom: '20px' }}>or</div>

          {/* Email / Password form */}
          <form onSubmit={handleEmailAuth} style={styles.form}>
            <div className="input-group">
              <label className="input-label">Email address</label>
              <div className="input-field">
                <input
                  className="input input-with-icon"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                />
                <span className="input-field-icon">
                  <MailIcon />
                </span>
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Password</label>
              <div className="input-field" style={{ position: 'relative' }}>
                <input
                  className="input input-with-icon"
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete={isRegistering ? 'new-password' : 'current-password'}
                  style={{ paddingRight: '44px' }}
                />
                <span className="input-field-icon">
                  <LockIcon />
                </span>
                <button
                  type="button"
                  onClick={() => setShowPw(v => !v)}
                  style={styles.eyeBtn}
                  tabIndex={-1}
                >
                  <EyeIcon show={showPw} />
                </button>
              </div>
            </div>

            {/* Status messages */}
            {error && (
              <div className="alert alert-danger" style={{ animation: 'fadeUp 0.3s ease' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ flexShrink: 0, marginTop: '1px' }}>
                  <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                {error}
              </div>
            )}
            {success && (
              <div className="alert alert-success" style={{ animation: 'fadeUp 0.3s ease' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ flexShrink: 0, marginTop: '1px' }}>
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                {success}
              </div>
            )}

            <button
              className="btn btn-primary btn-block"
              type="submit"
              disabled={loading || googleLoading}
              style={{ marginTop: '4px' }}
            >
              {loading ? <div className="spinner" /> : (
                isRegistering ? 'Create account' : 'Sign in'
              )}
            </button>
          </form>

          {/* Toggle register / login */}
          <div style={styles.toggleRow}>
            <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
              {isRegistering ? 'Already have an account?' : "Don't have an account?"}
            </span>
            <button
              className="btn btn-sm"
              style={styles.toggleBtn}
              onClick={() => { setIsRegistering(v => !v); setError(null); setSuccess(null); }}
            >
              {isRegistering ? 'Sign in' : 'Register'}
            </button>
          </div>
        </div>

        {/* Footer note */}
        <p style={styles.footer}>
          🔒 Secured by Supabase Auth
        </p>
      </div>
    </div>
  );
};

/* ── Styles ──────────────────────────────────────────────── */
const styles: Record<string, React.CSSProperties> = {
  page: {
    position: 'relative',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--bg-deep)',
    overflow: 'hidden',
  },
  grid: {
    position: 'absolute',
    inset: 0,
    backgroundImage: `
      linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)
    `,
    backgroundSize: '48px 48px',
    maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent)',
    pointerEvents: 'none',
  },
  wrapper: {
    position: 'relative',
    zIndex: 1,
    width: '100%',
    maxWidth: '440px',
    padding: '24px 16px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '24px',
    animation: 'fadeUp 0.6s ease both',
  },
  logoWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
  },
  logoIcon: {
    padding: '10px',
    background: 'rgba(139,124,246,0.1)',
    borderRadius: '16px',
    border: '1px solid rgba(139,124,246,0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoTitle: {
    fontSize: '26px',
    fontWeight: 700,
    letterSpacing: '-0.02em',
    color: 'var(--text)',
    lineHeight: 1.1,
  },
  logoAccent: {
    color: 'var(--primary)',
  },
  logoSub: {
    fontSize: '13px',
    color: 'var(--text-muted)',
    marginTop: '2px',
  },
  card: {
    width: '100%',
    padding: '28px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  cardHeader: {
    display: 'flex',
    gap: '6px',
    marginBottom: '4px',
  },
  dot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    background: 'rgba(139,124,246,0.6)',
  },
  cardTitle: {
    fontSize: '22px',
    fontWeight: 700,
    letterSpacing: '-0.01em',
    color: 'var(--text)',
  },
  cardSub: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    marginTop: '-8px',
    marginBottom: '4px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  eyeBtn: {
    position: 'absolute',
    right: '14px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    padding: '4px',
    display: 'flex',
    alignItems: 'center',
    transition: 'color 0.2s',
  },
  toggleRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    marginTop: '4px',
  },
  toggleBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--primary)',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 600,
    padding: '4px 8px',
    borderRadius: 'var(--r-sm)',
    transition: 'background 0.2s',
  },
  footer: {
    fontSize: '12px',
    color: 'var(--text-muted)',
    letterSpacing: '0.01em',
  },
};

export default Login;
