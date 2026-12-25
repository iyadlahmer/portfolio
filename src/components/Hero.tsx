import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Terminal } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function Hero() {
  const [settled, setSettled] = useState<boolean>(() => {
    if (typeof window === 'undefined') {
      return true;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (settled) {
      return;
    }

    const frameId = window.requestAnimationFrame(() => {
      setSettled(true);
    });

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        setSettled(true);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.cancelAnimationFrame(frameId);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [settled]);

  return (
    <section
      id="top"
      className="hero-section"
      data-settled={settled ? 'true' : 'false'}
      aria-labelledby="hero-heading"
    >
      <div className="page-shell">
        <div className="hero-grid">
          <div style={{ display: 'grid', gap: 'var(--space-6)' }}>
            <p className="eyebrow hero-stream hero-stream-1">
              <Terminal size={14} aria-hidden="true" />
              <span>{PROFILE.roleLine}</span>
            </p>

            {/* Primary H1 renders immediately visible for fast LCP */}
            <h1 id="hero-heading" className="hero-title">
              Engineering <span className="hero-accent">resilient</span> systems &amp; tactile web craft.
            </h1>

            <div className="hero-hairline" aria-hidden="true" />

            <p
              className="hero-stream hero-stream-2"
              style={{
                maxWidth: '42rem',
                fontSize: 'var(--text-lead)',
                color: 'var(--ink-secondary)',
                margin: 0,
              }}
            >
              {PROFILE.bio}
            </p>

            <div
              className="hero-stream hero-stream-3"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 'var(--space-3)',
                paddingTop: 'var(--space-2)',
              }}
            >
              <a href="#work" className="btn-primary">
                <span>Explore Work</span>
                <ArrowDownRight size={16} aria-hidden="true" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <span>GitHub</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <aside
            className="spec-panel fluted-glass hero-stream hero-stream-4"
            aria-label="System specification and build status"
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 'var(--space-3)',
              }}
            >
              <span className="eyebrow">System Spec</span>
              <span className="tag-chip tag-chip-accent">Build Ready</span>
            </div>

            <div>
              {PROFILE.specs.map((spec) => (
                <div key={spec.key} className="spec-row">
                  <span className="spec-key">{spec.key}</span>
                  <span className="spec-val">{spec.value}</span>
                </div>
              ))}
            </div>

            <p
              style={{
                margin: 0,
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-xs)',
                color: 'var(--ink-muted)',
              }}
            >
              Status: {PROFILE.availability}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
