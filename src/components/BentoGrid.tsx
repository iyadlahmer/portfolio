import { useState } from 'react';
import { ArrowUpRight, ChevronUp } from 'lucide-react';
import { BENTO_ITEMS } from '../data/projects';

export function BentoGrid() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="bento" className="section-band" aria-labelledby="bento-heading">
      <div className="page-shell">
        <div
          style={{
            display: 'grid',
            gap: 'var(--space-3)',
            marginBottom: 'var(--space-8)',
            maxWidth: '44rem',
          }}
        >
          <span className="eyebrow">02 / Creative Engineering &amp; Lab</span>
          <h2 id="bento-heading" style={{ fontSize: 'var(--text-h2)' }}>
            Programmatic storytelling, engineering ethos &amp; upcoming systems.
          </h2>
          <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: 'var(--text-sm)' }}>
            Hover a card on desktop or tap Reveal on touch devices to pull the spec sheet from the pocket.
          </p>
        </div>

        <div className="bento-grid">
          {BENTO_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <article
                key={item.id}
                className={`pocket-card ${item.span}`}
                data-open={isOpen ? 'true' : 'false'}
              >
                <div className="pocket-backdrop">
                  <span className="eyebrow">{item.badge}</span>
                  <p
                    style={{
                      margin: 0,
                      color: 'var(--ink-secondary)',
                      fontSize: 'var(--text-sm)',
                      maxWidth: '46ch',
                    }}
                  >
                    {item.teaser}
                  </p>
                </div>

                <div className="pocket-spec-sheet">
                  <ul
                    style={{
                      margin: '0 0 var(--space-4) 0',
                      paddingLeft: '1.1rem',
                      display: 'grid',
                      gap: 'var(--space-2)',
                      fontSize: 'var(--text-xs)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 'var(--space-2)',
                      marginBottom: 'var(--space-3)',
                    }}
                  >
                    {item.tags.map((tag) => (
                      <span key={tag} className="tag-chip tag-chip-accent">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {item.repoUrl && (
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 'var(--space-1)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: 'var(--text-xs)',
                        color: 'var(--accent-primary)',
                        textDecoration: 'none',
                        minHeight: '44px',
                      }}
                    >
                      <span>{item.ctaLabel ?? 'View Repo'}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>

                <div className="pocket-front">
                  <div style={{ display: 'grid', gap: 'var(--space-1)' }}>
                    <h3 style={{ fontSize: 'var(--text-h3)', margin: 0 }}>{item.title}</h3>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 'var(--text-xs)',
                        color: 'var(--ink-muted)',
                      }}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="icon-btn"
                    aria-expanded={isOpen}
                    aria-label={isOpen ? `Hide details for ${item.title}` : `Reveal details for ${item.title}`}
                    onClick={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
                  >
                    <span>{isOpen ? 'Close' : 'Reveal'}</span>
                    <ChevronUp
                      size={15}
                      aria-hidden="true"
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform var(--duration-fast) var(--ease-out-expo)',
                      }}
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
