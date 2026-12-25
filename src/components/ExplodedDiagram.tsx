import { Layers } from 'lucide-react';
import type { ArchitectureLayer } from '../data/projects';

interface ExplodedDiagramProps {
  readonly projectName: string;
  readonly layers: readonly [
    ArchitectureLayer,
    ArchitectureLayer,
    ArchitectureLayer,
    ArchitectureLayer,
  ];
  readonly exploded: boolean;
  readonly onToggle: () => void;
}

export function ExplodedDiagram({
  projectName,
  layers,
  exploded,
  onToggle,
}: ExplodedDiagramProps) {
  return (
    <div className="exploded-wrapper" style={{ display: 'grid', gap: 'var(--space-4)' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 'var(--space-3)',
          flexWrap: 'wrap',
        }}
      >
        <span className="eyebrow">
          <Layers size={14} aria-hidden="true" />
          <span>4-Layer Architecture</span>
        </span>
        <button
          type="button"
          onClick={onToggle}
          className="btn-secondary"
          aria-pressed={exploded}
          style={{ minHeight: '44px', padding: 'var(--space-2) var(--space-4)' }}
        >
          {exploded ? 'Collapse Stack' : 'Inspect Stack'}
        </button>
      </div>

      <div
        className="exploded-stage"
        data-exploded={exploded ? 'true' : 'false'}
        aria-label={`${projectName} layered architecture diagram`}
      >
        <div className="exploded-stack">
          {[...layers].reverse().map((layer, idx) => (
            <div
              key={layer.id}
              className="exploded-layer"
              style={
                {
                  '--layer-index': idx,
                  zIndex: idx + 1,
                } as React.CSSProperties
              }
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 'var(--space-2)',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--text-xs)',
                    color: 'var(--accent-primary)',
                    fontWeight: 600,
                  }}
                >
                  {layer.index}
                </span>
                <span
                  style={{
                    width: '0.45rem',
                    height: '0.45rem',
                    borderRadius: 'var(--radius-pill)',
                    background: 'var(--accent-primary)',
                    opacity: 0.45 + idx * 0.18,
                  }}
                  aria-hidden="true"
                />
              </div>

              <div style={{ display: 'grid', gap: 'var(--space-1)' }}>
                <p
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 600,
                    fontSize: 'var(--text-sm)',
                    color: 'var(--ink-primary)',
                  }}
                >
                  {layer.label}
                </p>
                <p
                  style={{
                    margin: 0,
                    fontSize: 'var(--text-xs)',
                    color: 'var(--ink-muted)',
                    lineHeight: 1.4,
                  }}
                >
                  {layer.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ol
        className="exploded-legend"
        style={{ listStyle: 'none', padding: 0, margin: 0 }}
        aria-label={`${projectName} layer summary`}
      >
        {layers.map((layer) => (
          <li key={layer.id} className="exploded-legend-item">
            <span style={{ color: 'var(--ink-primary)', fontWeight: 500 }}>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--accent-primary)',
                  marginRight: 'var(--space-2)',
                }}
              >
                {layer.index}
              </span>
              {layer.label}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
