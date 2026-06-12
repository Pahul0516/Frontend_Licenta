import React, { useEffect, useState, useRef } from 'react';
import { useHistory } from 'react-router-dom';
import { storyService, PhotoLog } from '../services/storyService';

/* ── Icons ──────────────────────────────────────────────── */
const ArrowLeftIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"/>
    <polyline points="12 19 5 12 12 5"/>
  </svg>
);

const RefreshIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10"/>
    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
  </svg>
);

const ChevronLeftIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);

/* ── Component ───────────────────────────────────────────── */
const StoryDetail: React.FC = () => {
  const [narrative, setNarrative]         = useState('');
  const [photos, setPhotos]               = useState<PhotoLog[]>([]);
  const [loading, setLoading]             = useState(true);
  const [error, setError]                 = useState<string | null>(null);
  const [activePhoto, setActivePhoto]     = useState(0);
  const [imageErrors, setImageErrors]     = useState<Set<number>>(new Set());
  const galleryRef                        = useRef<HTMLDivElement>(null);
  const history = useHistory();

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [narrativeData, photosData] = await Promise.all([
        storyService.getStoryNarrative(),
        storyService.getStoryPhotos(),
      ]);
      setNarrative(narrativeData || 'No narrative was generated for today.');
      setPhotos(Array.isArray(photosData) ? photosData : []);
    } catch (err: any) {
      setError(err.message || 'Failed to load story. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const scrollGallery = (dir: 'left' | 'right') => {
    if (!galleryRef.current) return;
    const card = 296; // card width + gap
    galleryRef.current.scrollBy({ left: dir === 'left' ? -card : card, behavior: 'smooth' });
  };

  const handleImageError = (idx: number) => {
    setImageErrors(prev => new Set(prev).add(idx));
  };

  /* Split narrative into paragraphs */
  const paragraphs = narrative
    .split(/\n+/)
    .map(p => p.trim())
    .filter(Boolean);

  const today = new Date().toLocaleDateString(undefined, {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
  });

  return (
    <div className="page" style={{ background: 'var(--bg-deep)' }}>
      {/* ── Background ── */}
      <div className="bg-orbs" style={{ opacity: 0.5 }}>
        <div className="orb orb-1" style={{ top: '-300px', left: '-300px' }} />
        <div className="orb orb-2" />
      </div>

      {/* ── Header ── */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <button
            className="btn-icon"
            onClick={() => history.replace('/home')}
            title="Back to feed"
          >
            <ArrowLeftIcon />
          </button>

          <div style={styles.headerTitle}>
            <span style={styles.headerLabel}>Today's Story</span>
            <span style={styles.headerDate}>{today}</span>
          </div>

          <button
            className="btn-icon"
            onClick={loadData}
            title="Reload"
            disabled={loading}
            style={{ opacity: loading ? 0.4 : 1 }}
          >
            <RefreshIcon />
          </button>
        </div>
      </header>

      {/* ── Content ── */}
      <main className="page-scroll" style={{ flex: 1, position: 'relative', zIndex: 1 }}>
        {loading && <LoadingState />}

        {!loading && error && (
          <ErrorState message={error} onRetry={loadData} />
        )}

        {!loading && !error && (
          <div style={styles.content}>

            {/* ── Narrative section ── */}
            <section style={styles.narrativeSection} className="animate-fade-in">
              {/* Section label */}
              <div style={styles.sectionLabel}>
                <div style={styles.labelLine} />
                <span style={styles.labelText}>Narrative</span>
                <div style={styles.labelLine} />
              </div>

              {/* Quote icon */}
              <div style={styles.quoteIcon}>
                <svg width="40" height="28" viewBox="0 0 40 28" fill="none">
                  <path d="M0 28V18.667C0 8.444 5.333 2.444 16 0l2.667 4C13.111 5.333 10 8.444 10 13.333h6.667V28H0ZM22.667 28V18.667C22.667 8.444 28 2.444 38.667 0L41.333 4C35.778 5.333 32.667 8.444 32.667 13.333H39.333V28H22.667Z"
                    fill="rgba(139,124,246,0.18)"/>
                </svg>
              </div>

              {/* Paragraphs */}
              <div style={styles.narrativeBody}>
                {paragraphs.length === 0 ? (
                  <p style={styles.narrativePara}>No narrative generated for today.</p>
                ) : (
                  paragraphs.map((para, i) => (
                    <p
                      key={i}
                      style={{
                        ...styles.narrativePara,
                        animationDelay: `${i * 0.06}s`,
                        animation: 'fadeUp 0.5s ease both',
                      }}
                    >
                      {para}
                    </p>
                  ))
                )}
              </div>
            </section>

            {/* ── Timeline section ── */}
            {photos.length > 0 && (
              <section style={styles.timelineSection} className="animate-fade-in">
                {/* Section label */}
                <div style={styles.sectionLabel}>
                  <div style={styles.labelLine} />
                  <span style={styles.labelText}>Visual Timeline</span>
                  <div style={styles.labelLine} />
                </div>

                <p style={styles.timelineSub}>
                  {photos.length} moment{photos.length !== 1 ? 's' : ''} captured today
                </p>

                {/* Gallery */}
                <div style={styles.galleryWrapper}>
                  {/* Scroll buttons */}
                  {photos.length > 1 && (
                    <>
                      <button
                        className="btn-icon"
                        style={styles.galleryBtn}
                        onClick={() => scrollGallery('left')}
                      >
                        <ChevronLeftIcon />
                      </button>
                      <button
                        className="btn-icon"
                        style={{ ...styles.galleryBtn, right: 0, left: 'auto' }}
                        onClick={() => scrollGallery('right')}
                      >
                        <ChevronRightIcon />
                      </button>
                    </>
                  )}

                  {/* Scroll track */}
                  <div
                    ref={galleryRef}
                    style={styles.gallery}
                    onScroll={e => {
                      const el = e.currentTarget;
                      const idx = Math.round(el.scrollLeft / 280);
                      setActivePhoto(idx);
                    }}
                  >
                    {photos.map((photo, idx) => (
                      <PhotoCard
                        key={photo.id || idx}
                        photo={photo}
                        index={idx}
                        hasError={imageErrors.has(idx)}
                        onError={() => handleImageError(idx)}
                      />
                    ))}
                  </div>
                </div>

                {/* Dot indicators */}
                {photos.length > 1 && (
                  <div style={styles.dots}>
                    {photos.map((_, i) => (
                      <div
                        key={i}
                        style={{
                          ...styles.dot,
                          background: i === activePhoto ? 'var(--primary)' : 'rgba(255,255,255,0.15)',
                          width: i === activePhoto ? '20px' : '6px',
                        }}
                      />
                    ))}
                  </div>
                )}
              </section>
            )}

            {photos.length === 0 && !loading && (
              <div style={styles.noPhotos}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <polyline points="21 15 16 10 5 21"/>
                </svg>
                <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>No photos for this story.</p>
              </div>
            )}

          </div>
        )}
      </main>
    </div>
  );
};

/* ── Photo Card ─────────────────────────────────────────── */
const PhotoCard = ({
  photo,
  index,
  hasError,
  onError,
}: {
  photo: PhotoLog;
  index: number;
  hasError: boolean;
  onError: () => void;
}) => {
  const time = photo.timestamp
    ? new Date(photo.timestamp).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
    : null;

  return (
    <div style={photoStyles.card}>
      {/* Image */}
      <div style={photoStyles.imageWrap}>
        {hasError ? (
          <div style={photoStyles.imgPlaceholder}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2"/>
              <circle cx="8.5" cy="8.5" r="1.5"/>
              <polyline points="21 15 16 10 5 21"/>
            </svg>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Image unavailable</span>
          </div>
        ) : (
          <img
            src={photo.url}
            alt={`Photo ${index + 1}`}
            style={photoStyles.img}
            onError={onError}
            loading="lazy"
          />
        )}

        {/* Overlay gradient */}
        <div style={photoStyles.overlay} />

        {/* Time badge */}
        {time && (
          <div style={photoStyles.timeBadge}>{time}</div>
        )}

        {/* Detection chips */}
        {photo.detections && photo.detections.length > 0 && (
          <div style={photoStyles.chips}>
            {photo.detections.slice(0, 3).map((det, i) => (
              <span key={i} className="chip chip-primary" style={{ fontSize: '10px', padding: '2px 8px' }}>
                {det.label}
                {det.confidence != null && (
                  <span style={{ opacity: 0.7 }}> {Math.round(det.confidence * 100)}%</span>
                )}
              </span>
            ))}
            {photo.detections.length > 3 && (
              <span className="chip chip-primary" style={{ fontSize: '10px', padding: '2px 8px' }}>
                +{photo.detections.length - 3}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

/* ── Loading / Error states ─────────────────────────────── */
const LoadingState = () => (
  <div style={stateStyles.wrap}>
    <div style={stateStyles.card} className="glass-card">
      <div style={{ position: 'relative', width: '64px', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '2px solid rgba(139,124,246,0.2)', animation: 'pulse 2s ease-in-out infinite' }} />
        <div className="spinner spinner-lg" />
      </div>
      <h3 style={stateStyles.title}>Crafting your story…</h3>
      <p style={stateStyles.sub}>
        GPT is analyzing your photos and writing<br/>
        a narrative of your day.
        <br/>
        <span style={{ fontSize: '12px', opacity: 0.6 }}>(This can take up to 60 seconds)</span>
      </p>
      {/* Skeleton narrative lines */}
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '16px' }}>
        {[100, 90, 96, 82, 88, 70, 60].map((w, i) => (
          <div key={i} className="skeleton" style={{ height: '14px', width: `${w}%` }} />
        ))}
      </div>
    </div>
  </div>
);

const ErrorState = ({ message, onRetry }: { message: string; onRetry: () => void }) => (
  <div style={stateStyles.wrap}>
    <div style={{ ...stateStyles.card, borderColor: 'rgba(248,113,113,0.2)' }} className="glass-card">
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" strokeWidth="1.5" strokeLinecap="round">
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" y1="8" x2="12" y2="12"/>
        <line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
      <h3 style={{ ...stateStyles.title, color: 'var(--danger)' }}>Something went wrong</h3>
      <p style={stateStyles.sub}>{message}</p>
      <button className="btn btn-ghost btn-sm" onClick={onRetry}>
        <RefreshIcon /> Retry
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
    background: 'rgba(7,7,15,0.85)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
  },
  headerInner: {
    maxWidth: '720px',
    margin: '0 auto',
    padding: '12px 20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '16px',
  },
  headerTitle: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    flex: 1,
  },
  headerLabel: {
    fontSize: '15px',
    fontWeight: 700,
    color: 'var(--text)',
    letterSpacing: '-0.01em',
  },
  headerDate: {
    fontSize: '11px',
    color: 'var(--text-muted)',
    marginTop: '1px',
  },
  content: {
    maxWidth: '720px',
    margin: '0 auto',
    padding: '40px 20px 80px',
    display: 'flex',
    flexDirection: 'column',
    gap: '52px',
  },
  narrativeSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  sectionLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  labelLine: {
    flex: 1,
    height: '1px',
    background: 'linear-gradient(90deg, transparent, var(--border), transparent)',
  },
  labelText: {
    fontSize: '11px',
    fontWeight: 600,
    color: 'var(--text-muted)',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    whiteSpace: 'nowrap',
  },
  quoteIcon: {
    paddingLeft: '4px',
  },
  narrativeBody: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    paddingLeft: '20px',
    borderLeft: '3px solid rgba(139,124,246,0.3)',
  },
  narrativePara: {
    fontFamily: 'var(--font-narrative)',
    fontSize: '18px',
    lineHeight: 1.85,
    color: 'var(--text)',
    fontStyle: 'italic',
    fontWeight: 400,
  },
  timelineSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  timelineSub: {
    fontSize: '13px',
    color: 'var(--text-secondary)',
    textAlign: 'center',
  },
  galleryWrapper: {
    position: 'relative',
    marginLeft: '-20px',
    marginRight: '-20px',
  },
  galleryBtn: {
    position: 'absolute',
    left: 0,
    top: '50%',
    transform: 'translateY(-50%)',
    zIndex: 5,
    margin: '0 8px',
    background: 'rgba(7,7,15,0.85)',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
  } as React.CSSProperties,
  gallery: {
    display: 'flex',
    gap: '16px',
    overflowX: 'auto',
    padding: '8px 20px 20px',
    scrollSnapType: 'x mandatory',
    WebkitOverflowScrolling: 'touch',
    scrollbarWidth: 'none',
    msOverflowStyle: 'none',
  } as React.CSSProperties,
  dots: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
  },
  dot: {
    height: '6px',
    borderRadius: '3px',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  },
  noPhotos: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10px',
    padding: '40px',
    opacity: 0.6,
  },
};

const photoStyles: Record<string, React.CSSProperties> = {
  card: {
    minWidth: '264px',
    maxWidth: '264px',
    scrollSnapAlign: 'start',
    borderRadius: 'var(--r-lg)',
    overflow: 'hidden',
    flexShrink: 0,
    background: 'var(--card)',
    border: '1px solid var(--border)',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    cursor: 'default',
  },
  imageWrap: {
    position: 'relative',
    width: '100%',
    height: '200px',
    overflow: 'hidden',
  },
  img: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    transition: 'transform 0.4s ease',
  },
  imgPlaceholder: {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    background: 'var(--surface)',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '60%',
    background: 'linear-gradient(to top, rgba(7,7,15,0.85), transparent)',
    pointerEvents: 'none',
  },
  timeBadge: {
    position: 'absolute',
    top: '10px',
    right: '10px',
    background: 'rgba(7,7,15,0.75)',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    color: 'var(--text)',
    fontSize: '11px',
    fontWeight: 600,
    padding: '3px 8px',
    borderRadius: '100px',
    border: '1px solid rgba(255,255,255,0.1)',
  } as React.CSSProperties,
  chips: {
    position: 'absolute',
    bottom: '10px',
    left: '10px',
    right: '10px',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '4px',
  },
};

const stateStyles: Record<string, React.CSSProperties> = {
  wrap: {
    display: 'flex',
    justifyContent: 'center',
    padding: '60px 20px',
  },
  card: {
    width: '100%',
    maxWidth: '460px',
    padding: '48px 32px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '16px',
    textAlign: 'center',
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

export default StoryDetail;
