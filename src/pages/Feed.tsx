import React, { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import { storyService, DailyStory } from '../services/storyService';
import { supabase } from '../supabaseClient';

/* ── Icons ──────────────────────────────────────────────── */
const LogOutIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
    <polyline points="16 17 21 12 16 7"/>
    <line x1="21" y1="12" x2="9" y2="12"/>
  </svg>
);

const RefreshIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10"/>
    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
  </svg>
);

const BookOpenIcon = () => (
  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--primary)' }}>
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
  </svg>
);

const CameraOffIcon = () => (
  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--text-muted)' }}>
    <line x1="1" y1="1" x2="23" y2="23"/>
    <path d="M21 21H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3m3-3h6l2 3h4a2 2 0 0 1 2 2v9.34"/>
    <circle cx="12" cy="13" r="3"/>
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);

/* ── Helpers ─────────────────────────────────────────────── */
const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

/* ── Component ───────────────────────────────────────────── */
const Feed: React.FC = () => {
  const [latestStory, setLatestStory] = useState<DailyStory | null>(null);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState<string | null>(null);
  const [userEmail, setUserEmail]     = useState('');
  const history = useHistory();

  const fetchStory = async () => {
    setLoading(true);
    setError(null);
    try {
      const story = await storyService.getLatestStory();
      setLatestStory(story);
    } catch (err: any) {
      setError('Could not reach the server. Make sure the backend is running at http://localhost:9001');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStory();
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUserEmail(session?.user?.email ?? '');
    });
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    history.replace('/login');
  };

  /* initials avatar */
  const initials = userEmail
    ? userEmail.split('@')[0].slice(0, 2).toUpperCase()
    : '?';

  return (
    <div className="page" style={{ background: 'var(--bg-deep)' }}>
      {/* ── Background ── */}
      <div className="bg-orbs" style={{ opacity: 0.6 }}>
        <div className="orb orb-1" />
        <div className="orb orb-2" />
      </div>

      {/* ── Header ── */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          {/* Brand */}
          <div style={styles.brand}>
            <div style={styles.brandIcon}>
              <svg width="20" height="20" viewBox="0 0 48 48" fill="none">
                <rect x="6" y="6" width="36" height="36" rx="8" fill="rgba(139,124,246,0.2)" stroke="rgba(139,124,246,0.5)" strokeWidth="1.5"/>
                <path d="M24 6V42" stroke="rgba(139,124,246,0.5)" strokeWidth="1.5"/>
                <path d="M12 16h8M12 22h8M12 28h6" stroke="rgba(200,190,255,0.7)" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M28 16h8M28 22h8M28 26h6" stroke="rgba(200,190,255,0.7)" strokeWidth="1.5" strokeLinecap="round"/>
                <circle cx="24" cy="24" r="2.5" fill="rgba(245,158,11,0.8)"/>
              </svg>
            </div>
            <span style={styles.brandName}>Lifelog</span>
          </div>

          {/* Right side */}
          <div style={styles.headerRight}>
            <button
              className="btn-icon"
              onClick={fetchStory}
              title="Refresh"
              disabled={loading}
              style={{ opacity: loading ? 0.5 : 1 }}
            >
              <RefreshIcon />
            </button>

            {/* Avatar */}
            <div style={styles.avatar} title={userEmail}>
              {initials}
            </div>

            <button className="btn-icon" onClick={handleLogout} title="Sign out">
              <LogOutIcon />
            </button>
          </div>
        </div>
      </header>

      {/* ── Main content ── */}
      <main className="page-scroll" style={{ flex: 1, position: 'relative', zIndex: 1 }}>
        <div style={styles.mainInner}>

          {/* Page title */}
          <div style={styles.pageTitle}>
            <span style={styles.dateTag}>
              {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
            </span>
            <h1 style={styles.headline}>Your Daily Narrative</h1>
            <p style={styles.headlineSub}>
              AI-crafted stories from your visual memories
            </p>
          </div>

          {/* ── States ── */}
          {loading && <LoadingState />}

          {!loading && error && (
            <ErrorState error={error} onRetry={fetchStory} />
          )}

          {!loading && !error && !latestStory && (
            <EmptyState onRefresh={fetchStory} />
          )}

          {!loading && !error && latestStory && (
            <StoryCard story={latestStory} onRead={() => history.push('/story/current')} />
          )}
        </div>
      </main>
    </div>
  );
};

/* ── Sub-components ─────────────────────────────────────── */
const LoadingState = () => (
  <div style={loadStyles.wrap} className="animate-fade-in">
    <div style={loadStyles.card} className="glass-card">
      <div style={loadStyles.iconRow}>
        <div style={loadStyles.pulseRing} />
        <div style={loadStyles.pulseRing2} />
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" style={{ position: 'relative', zIndex: 1, color: 'var(--primary)' }}>
          <path d="M12 2a10 10 0 1 0 10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" style={{ animation: 'spin 1.5s linear infinite' }}/>
          <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </div>
      <h3 style={loadStyles.title}>Weaving your narrative…</h3>
      <p style={loadStyles.sub}>
        Analyzing your photos and crafting today's story.<br />
        <span style={{ fontSize: '12px', opacity: 0.6 }}>This may take up to 60 seconds</span>
      </p>
      {/* Skeleton lines */}
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '8px' }}>
        {[80, 95, 65, 88, 55].map((w, i) => (
          <div key={i} className="skeleton" style={{ height: '14px', width: `${w}%` }} />
        ))}
      </div>
    </div>
  </div>
);

const ErrorState = ({ error, onRetry }: { error: string; onRetry: () => void }) => (
  <div style={loadStyles.wrap} className="animate-fade-in">
    <div style={{ ...loadStyles.card, borderColor: 'rgba(248,113,113,0.2)' }} className="glass-card">
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" strokeWidth="1.5" strokeLinecap="round">
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" y1="8" x2="12" y2="12"/>
        <line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
      <h3 style={{ ...loadStyles.title, color: 'var(--danger)' }}>Connection Error</h3>
      <p style={loadStyles.sub}>{error}</p>
      <button className="btn btn-ghost btn-sm" onClick={onRetry} style={{ marginTop: '8px' }}>
        <RefreshIcon /> Try again
      </button>
    </div>
  </div>
);

const EmptyState = ({ onRefresh }: { onRefresh: () => void }) => (
  <div style={loadStyles.wrap} className="animate-fade-in">
    <div style={loadStyles.card} className="glass-card">
      <div style={{ color: 'var(--text-muted)', animation: 'float 4s ease-in-out infinite' }}>
        <CameraOffIcon />
      </div>
      <h3 style={loadStyles.title}>No story yet today</h3>
      <p style={loadStyles.sub}>
        Upload some photos to let AI weave the narrative of your day.
      </p>
      <button className="btn btn-ghost btn-sm" onClick={onRefresh} style={{ marginTop: '8px' }}>
        <RefreshIcon /> Check again
      </button>
    </div>
  </div>
);

const StoryCard = ({ story, onRead }: { story: DailyStory; onRead: () => void }) => (
  <div style={cardStyles.wrap} className="animate-fade-in">
    {/* Decorative header strip */}
    <div style={cardStyles.strip} />

    <div style={cardStyles.card} className="glass-card">
      {/* Date row */}
      <div style={cardStyles.dateRow}>
        <span className="chip chip-gold">Today</span>
        <span style={cardStyles.dateText}>{formatDate(story.date)}</span>
      </div>

      {/* Book icon + title */}
      <div style={cardStyles.titleRow}>
        <div style={cardStyles.bookIcon}>
          <BookOpenIcon />
        </div>
        <div>
          <h2 style={cardStyles.title}>Today's Story</h2>
          <p style={cardStyles.titleSub}>Your AI-generated daily narrative</p>
        </div>
      </div>

      {/* Snippet */}
      <div style={cardStyles.snippetBox}>
        <p style={cardStyles.snippet}>{story.summarySnippet}</p>
      </div>

      {/* Photo count badge */}
      {story.sourcePhotos && story.sourcePhotos.length > 0 && (
        <div style={cardStyles.photoBadge}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
            <polyline points="21 15 16 10 5 21"/>
          </svg>
          {story.sourcePhotos.length} photo{story.sourcePhotos.length !== 1 ? 's' : ''} captured
        </div>
      )}

      {/* CTA */}
      <button className="btn btn-primary btn-block" onClick={onRead} style={{ marginTop: '8px' }}>
        Read Full Narrative <ArrowRightIcon />
      </button>
    </div>
  </div>
);

/* ── Styles ──────────────────────────────────────────────── */
const styles: Record<string, React.CSSProperties> = {
  header: {
    position: 'relative',
    zIndex: 10,
    borderBottom: '1px solid var(--border)',
    background: 'rgba(7,7,15,0.8)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
  },
  headerInner: {
    maxWidth: '720px',
    margin: '0 auto',
    padding: '14px 20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  brandIcon: {
    padding: '6px',
    background: 'rgba(139,124,246,0.1)',
    borderRadius: '10px',
    border: '1px solid rgba(139,124,246,0.2)',
    display: 'flex',
  },
  brandName: {
    fontSize: '17px',
    fontWeight: 700,
    color: 'var(--text)',
    letterSpacing: '-0.01em',
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  avatar: {
    width: '34px',
    height: '34px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
    fontWeight: 700,
    color: '#fff',
    letterSpacing: '0.03em',
    cursor: 'default',
    flexShrink: 0,
  },
  mainInner: {
    maxWidth: '720px',
    margin: '0 auto',
    padding: '40px 20px 60px',
    display: 'flex',
    flexDirection: 'column',
    gap: '32px',
    minHeight: '100%',
  },
  pageTitle: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  dateTag: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '12px',
    fontWeight: 600,
    color: 'var(--primary)',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
  },
  headline: {
    fontSize: '32px',
    fontWeight: 700,
    letterSpacing: '-0.02em',
    color: 'var(--text)',
    lineHeight: 1.2,
  },
  headlineSub: {
    fontSize: '15px',
    color: 'var(--text-secondary)',
  },
};

const loadStyles: Record<string, React.CSSProperties> = {
  wrap: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '20px 0',
  },
  card: {
    width: '100%',
    maxWidth: '500px',
    padding: '40px 32px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '14px',
    textAlign: 'center',
  },
  iconRow: {
    position: 'relative',
    width: '72px',
    height: '72px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseRing: {
    position: 'absolute',
    inset: 0,
    borderRadius: '50%',
    border: '2px solid rgba(139,124,246,0.3)',
    animation: 'pulse 2s ease-in-out infinite',
  },
  pulseRing2: {
    position: 'absolute',
    inset: '8px',
    borderRadius: '50%',
    border: '2px solid rgba(139,124,246,0.2)',
    animation: 'pulse 2s ease-in-out infinite 0.5s',
  },
  title: {
    fontSize: '18px',
    fontWeight: 600,
    color: 'var(--text)',
    letterSpacing: '-0.01em',
  },
  sub: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    lineHeight: 1.7,
  },
};

const cardStyles: Record<string, React.CSSProperties> = {
  wrap: {
    position: 'relative',
  },
  strip: {
    height: '4px',
    borderRadius: '4px 4px 0 0',
    background: 'linear-gradient(90deg, var(--primary), var(--gold), var(--primary))',
    backgroundSize: '200% 100%',
    animation: 'shimmer 3s ease infinite',
  },
  card: {
    padding: '32px',
    borderRadius: '0 0 var(--r-xl) var(--r-xl)',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  dateRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  dateText: {
    fontSize: '13px',
    color: 'var(--text-muted)',
    fontWeight: 500,
  },
  titleRow: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '16px',
  },
  bookIcon: {
    padding: '10px',
    background: 'rgba(139,124,246,0.08)',
    borderRadius: '14px',
    border: '1px solid rgba(139,124,246,0.15)',
    flexShrink: 0,
  },
  title: {
    fontSize: '22px',
    fontWeight: 700,
    color: 'var(--text)',
    letterSpacing: '-0.01em',
    lineHeight: 1.2,
    marginBottom: '4px',
  },
  titleSub: {
    fontSize: '13px',
    color: 'var(--text-secondary)',
  },
  snippetBox: {
    padding: '20px',
    background: 'rgba(139,124,246,0.05)',
    borderRadius: 'var(--r-md)',
    borderLeft: '3px solid rgba(139,124,246,0.4)',
  },
  snippet: {
    fontFamily: 'var(--font-narrative)',
    fontSize: '16px',
    lineHeight: 1.8,
    color: 'var(--text)',
    fontStyle: 'italic',
  },
  photoBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '13px',
    color: 'var(--text-secondary)',
    background: 'rgba(255,255,255,0.04)',
    padding: '6px 12px',
    borderRadius: '100px',
    border: '1px solid var(--border)',
    alignSelf: 'flex-start',
  },
};

export default Feed;
