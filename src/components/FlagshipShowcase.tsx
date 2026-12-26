import { useState } from 'react';
import { ArrowUpRight, FileCode2 } from 'lucide-react';
import { FLAGSHIP_PROJECTS, type FlagshipProject } from '../data/projects';
import { ExplodedDiagram } from './ExplodedDiagram';
import { ArchitectureModal } from './ArchitectureModal';

export function FlagshipShowcase() {
  const [activeId, setActiveId] = useState<string>(FLAGSHIP_PROJECTS[0]?.id ?? 'orbit-infinity');
  const [explodedId, setExplodedId] = useState<string | null>(null);
  const [modalProject, setModalProject] = useState<FlagshipProject | null>(null);

  const activeProject =
    FLAGSHIP_PROJECTS.find((p) => p.id === activeId) ?? FLAGSHIP_PROJECTS[0];

  if (!activeProject) {
    return null;
  }

  const isExploded = explodedId === activeProject.id;

  return (
    <section
      id="work"
      className="section-band"
      aria-labelledby="flagship-heading"
    >
      <div className="page-shell">
        <div
          style={{
            display: 'grid',
            gap: 'var(--space-3)',
            marginBottom: 'var(--space-8)',
            maxWidth: '46rem',
          }}
        >
          <span className="eyebrow">01 / Flagship Engineering</span>
          <h2 id="flagship-heading" style={{ fontSize: 'var(--text-h2)' }}>
            Four systems across frontend craft, multilingual commerce, full-stack monorepos, and transactional backends.
          </h2>
        </div>

        <div
          className="flagship-switcher"
          role="tablist"
          aria-label="Select flagship project"
        >
          {FLAGSHIP_PROJECTS.map((project, idx) => {
            const selected = project.id === activeProject.id;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                id={`flagship-tab-${project.id}`}
                aria-selected={selected}
                aria-controls={`flagship-panel-${project.id}`}
                tabIndex={selected ? 0 : -1}
                className="flagship-tab"
                onClick={() => setActiveId(project.id)}
                onKeyDown={(e) => {
                  let nextIdx: number | null = null;
                  if (e.key === 'ArrowRight') nextIdx = (idx + 1) % FLAGSHIP_PROJECTS.length;
                  if (e.key === 'ArrowLeft')
                    nextIdx = (idx - 1 + FLAGSHIP_PROJECTS.length) % FLAGSHIP_PROJECTS.length;
                  if (e.key === 'Home') nextIdx = 0;
                  if (e.key === 'End') nextIdx = FLAGSHIP_PROJECTS.length - 1;
                  if (nextIdx !== null) {
                    e.preventDefault();
                    const target = FLAGSHIP_PROJECTS[nextIdx];
                    if (target) {
                      setActiveId(target.id);
                      document.getElementById(`flagship-tab-${target.id}`)?.focus();
                    }
                  }
                }}
              >
                <span style={{ color: 'var(--accent-primary)' }}>{project.index}</span>
                <span>{project.name}</span>
              </button>
            );
          })}
        </div>

        <article
          id={`flagship-panel-${activeProject.id}`}
          role="tabpanel"
          aria-labelledby={`flagship-tab-${activeProject.id}`}
          className="flagship-card fluted-glass"
        >
          <div className="flagship-layout">
            <div style={{ display: 'grid', gap: 'var(--space-6)' }}>
              <div style={{ display: 'grid', gap: 'var(--space-3)' }}>
                <span className="eyebrow">
                  {activeProject.index} · {activeProject.category}
                </span>
                <h3 style={{ fontSize: 'var(--text-h2)', margin: 0 }}>
                  {activeProject.name}
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--text-xs)',
                    color: 'var(--ink-muted)',
                  }}
                >
                  {activeProject.role}
                </p>
              </div>

              <p
                style={{
                  margin: 0,
                  color: 'var(--ink-secondary)',
                  fontSize: 'var(--text-body)',
                }}
              >
                {activeProject.summary}
              </p>

              <ul
                style={{
                  margin: 0,
                  paddingLeft: '1.15rem',
                  display: 'grid',
                  gap: 'var(--space-2)',
                  color: 'var(--ink-secondary)',
                  fontSize: 'var(--text-sm)',
                }}
              >
                {activeProject.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 'var(--space-2)',
                }}
              >
                {activeProject.stack.map((tech) => (
                  <span key={tech} className="tag-chip">
                    {tech}
                  </span>
                ))}
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 'var(--space-3)',
                  paddingTop: 'var(--space-2)',
                }}
              >
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => setModalProject(activeProject)}
                >
                  <FileCode2 size={16} aria-hidden="true" />
                  <span>Architecture Notes</span>
                </button>

                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}

                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <span>{activeProject.githubLabel}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>

              {activeProject.repoNote && (
                <p
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--text-xs)',
                    color: 'var(--ink-muted)',
                  }}
                >
                  {activeProject.repoNote}
                </p>
              )}
            </div>

            <div style={{ display: 'grid', gap: 'var(--space-5)' }}>
              <ExplodedDiagram
                projectName={activeProject.name}
                layers={activeProject.layers}
                exploded={isExploded}
                onToggle={() =>
                  setExplodedId((prev) => (prev === activeProject.id ? null : activeProject.id))
                }
              />

              {activeProject.preview && (
                <figure style={{ margin: 0, display: 'grid', gap: 'var(--space-2)' }}>
                  <div className="flagship-media">
                    <img
                      src={activeProject.preview.src}
                      alt={activeProject.preview.alt}
                      width={activeProject.preview.width}
                      height={activeProject.preview.height}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <figcaption
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 'var(--text-xs)',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    Preview · {activeProject.preview.domain}
                  </figcaption>
                </figure>
              )}
            </div>
          </div>
        </article>
      </div>

      <ArchitectureModal
        project={modalProject}
        onClose={() => setModalProject(null)}
      />
    </section>
  );
}
