import { useState } from 'react';
import { CAPABILITY_TABS } from '../data/capabilities';

export function CapabilitiesFolders() {
  const [activeId, setActiveId] = useState<string>(CAPABILITY_TABS[0]?.id ?? 'fullstack');

  const activeTab =
    CAPABILITY_TABS.find((tab) => tab.id === activeId) ?? CAPABILITY_TABS[0];

  if (!activeTab) {
    return null;
  }

  return (
    <section
      id="capabilities"
      className="section-band"
      aria-labelledby="capabilities-heading"
    >
      <div className="page-shell">
        <div
          style={{
            display: 'grid',
            gap: 'var(--space-3)',
            marginBottom: 'var(--space-8)',
            maxWidth: '44rem',
          }}
        >
          <span className="eyebrow">03 / Capabilities Index</span>
          <h2 id="capabilities-heading" style={{ fontSize: 'var(--text-h2)' }}>
            Engineering toolkit organized by architectural layer.
          </h2>
        </div>

        <div className="folder-deck">
          <div
            role="tablist"
            aria-label="Capability categories"
            className="folder-tablist"
          >
            {CAPABILITY_TABS.map((tab, idx) => {
              const selected = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`cap-tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`cap-panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  className="folder-tab"
                  onClick={() => setActiveId(tab.id)}
                  onKeyDown={(e) => {
                    let nextIdx: number | null = null;
                    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % CAPABILITY_TABS.length;
                    if (e.key === 'ArrowLeft')
                      nextIdx = (idx - 1 + CAPABILITY_TABS.length) % CAPABILITY_TABS.length;
                    if (e.key === 'Home') nextIdx = 0;
                    if (e.key === 'End') nextIdx = CAPABILITY_TABS.length - 1;
                    if (nextIdx !== null) {
                      e.preventDefault();
                      const target = CAPABILITY_TABS[nextIdx];
                      if (target) {
                        setActiveId(target.id);
                        document.getElementById(`cap-tab-${target.id}`)?.focus();
                      }
                    }
                  }}
                >
                  <span style={{ color: 'var(--accent-primary)' }}>{tab.code}</span>
                  <span>/</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`cap-panel-${activeTab.id}`}
            aria-labelledby={`cap-tab-${activeTab.id}`}
            className="folder-panel"
          >
            <div style={{ display: 'grid', gap: 'var(--space-6)' }}>
              <div style={{ display: 'grid', gap: 'var(--space-2)', maxWidth: '46rem' }}>
                <span className="eyebrow">
                  Folder {activeTab.code} · {activeTab.label}
                </span>
                <h3 style={{ fontSize: 'var(--text-h3)', margin: 0 }}>
                  {activeTab.headline}
                </h3>
                <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: 'var(--text-sm)' }}>
                  {activeTab.description}
                </p>
              </div>

              <div className="capability-grid">
                {activeTab.groups.map((group) => (
                  <div key={group.title} className="capability-item">
                    <h4 style={{ fontSize: 'var(--text-body)', margin: 0 }}>{group.title}</h4>
                    <p style={{ margin: 0, fontSize: 'var(--text-xs)', color: 'var(--ink-muted)' }}>
                      {group.summary}
                    </p>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 'var(--space-2)',
                        marginTop: 'var(--space-2)',
                      }}
                    >
                      {group.tools.map((tool) => (
                        <span key={tool} className="tag-chip">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
