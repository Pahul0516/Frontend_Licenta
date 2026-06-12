import React, { useEffect, useState } from 'react';
import { Redirect } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { Session } from '@supabase/supabase-js';

interface AuthGuardProps {
  children: React.ReactNode;
}

const AuthGuard: React.FC<AuthGuardProps> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div
        style={{
          width: '100%',
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '16px',
          background: 'var(--bg)',
        }}
      >
        {/* Animated book icon */}
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" style={{ animation: 'pulse 2s ease-in-out infinite' }}>
          <rect x="6" y="8" width="36" height="32" rx="4" fill="rgba(139,124,246,0.15)" stroke="rgba(139,124,246,0.4)" strokeWidth="1.5"/>
          <path d="M24 8V40" stroke="rgba(139,124,246,0.5)" strokeWidth="1.5"/>
          <path d="M12 16h8M12 22h8M12 28h6" stroke="rgba(139,124,246,0.6)" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M28 16h8M28 22h8M28 28h6" stroke="rgba(139,124,246,0.6)" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <div className="spinner" />
        <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Checking session…</p>
      </div>
    );
  }

  if (!session) {
    return <Redirect to="/login" />;
  }

  return <>{children}</>;
};

export default AuthGuard;
