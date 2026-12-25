import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { FlagshipProject } from '../data/projects';

interface ArchitectureModalProps {
  readonly project: FlagshipProject | null;
  readonly onClose: () => void;
}

export function ArchitectureModal({ project, onClose }: ArchitectureModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const mainEl = document.getElementById('main-content');
    if (!dialog) {
      return;
    }

    if (project) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      if (mainEl) {
        mainEl.setAttribute('inert', '');
      }
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }

    return () => {
      if (mainEl) {
        mainEl.removeAttribute('inert');
      }
    };
  }, [project]);

  const handleClose = () => {
    const mainEl = document.getElementById('main-content');
    if (mainEl) {
      mainEl.removeAttribute('inert');
    }
    onClose();
    previousFocusRef.current?.focus();
  };

  const handleBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) {
      dialogRef.current.close();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="arch-dialog"
      aria-labelledby="arch-dialog-title"
      onClose={handleClose}
      onClick={handleBackdropClick}
    >
      {project && (
        <div className="dialog-shell">
          <div className="dialog-header">
            <div style={{ display: 'grid', gap: 'var(--space-2)' }}>
              <span className="eyebrow">
                Flagship {project.index} · Architecture Notes
              </span>
              <h2
                id="arch-dialog-title"
                style={{ fontSize: 'var(--text-h3)', margin: 0 }}
              >
                {project.name}
              </h2>
              <p
                style={{
                  margin: 0,
                  fontSize: 'var(--text-sm)',
                  color: 'var(--ink-secondary)',
                }}
              >
                {project.role}
              </p>
            </div>

            <button
              type="button"
              className="icon-btn"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close architecture notes dialog"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="dialog-body">
            <section aria-label="Engineering decisions" style={{ display: 'grid', gap: 'var(--space-4)' }}>
              {project.architectureNotes.map((note) => (
                <article
                  key={note.title}
                  style={{
                    padding: 'var(--space-4)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-subtle)',
                    backgroundColor: 'var(--surface-base)',
                    display: 'grid',
                    gap: 'var(--space-2)',
                  }}
                >
                  <h3 style={{ fontSize: 'var(--text-body)', margin: 0 }}>{note.title}</h3>
                  <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--ink-secondary)' }}>
                    {note.body}
                  </p>
                </article>
              ))}
            </section>

            {project.routes && project.routes.length > 0 && (
              <section aria-label="API endpoints" style={{ display: 'grid', gap: 'var(--space-3)' }}>
                <h3 style={{ fontSize: 'var(--text-body)', margin: 0 }}>Key API Endpoints</h3>
                <div style={{ overflowX: 'auto' }}>
                  <table
                    style={{
                      width: '100%',
                      borderCollapse: 'collapse',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 'var(--text-xs)',
                    }}
                  >
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border-default)', textAlign: 'left' }}>
                        <th style={{ padding: 'var(--space-2) var(--space-3)', color: 'var(--ink-muted)' }}>Method</th>
                        <th style={{ padding: 'var(--space-2) var(--space-3)', color: 'var(--ink-muted)' }}>Route</th>
                        <th style={{ padding: 'var(--space-2) var(--space-3)', color: 'var(--ink-muted)' }}>Behavior</th>
                        <th style={{ padding: 'var(--space-2) var(--space-3)', color: 'var(--ink-muted)' }}>Access</th>
                      </tr>
                    </thead>
                    <tbody>
                      {project.routes.map((route) => (
                        <tr key={`${route.method}-${route.path}`} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                          <td style={{ padding: 'var(--space-2) var(--space-3)', color: 'var(--accent-primary)', fontWeight: 600 }}>
                            {route.method}
                          </td>
                          <td style={{ padding: 'var(--space-2) var(--space-3)', color: 'var(--ink-primary)' }}>
                            {route.path}
                          </td>
                          <td style={{ padding: 'var(--space-2) var(--space-3)', color: 'var(--ink-secondary)' }}>
                            {route.description}
                          </td>
                          <td style={{ padding: 'var(--space-2) var(--space-3)', color: 'var(--ink-muted)' }}>
                            {route.access}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {project.snippets.map((snippet) => (
              <section key={snippet.filename} style={{ display: 'grid', gap: 'var(--space-2)' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 'var(--space-2)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--text-xs)',
                  }}
                >
                  <span style={{ color: 'var(--ink-primary)', fontWeight: 600 }}>{snippet.label}</span>
                  <span style={{ color: 'var(--ink-muted)' }}>
                    {snippet.filename} · {snippet.runtime}
                  </span>
                </div>
                <pre className="code-block">
                  <code>{snippet.code}</code>
                </pre>
              </section>
            ))}
          </div>
        </div>
      )}
    </dialog>
  );
}
