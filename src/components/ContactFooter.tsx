import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';

type FormStatus = 'idle' | 'loading' | 'error' | 'success';

const CURRENT_YEAR = new Date().getFullYear();

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<FormStatus>('idle');
  const [attempted, setAttempted] = useState(false);
  const formRef = useRef<HTMLFormElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const submitTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      if (submitTimerRef.current !== null) {
        window.clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttempted(true);

    const form = formRef.current;
    if (!form || !form.checkValidity()) {
      setStatus('error');
      return;
    }

    setStatus('loading');
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (submitTimerRef.current !== null) {
      window.clearTimeout(submitTimerRef.current);
    }
    submitTimerRef.current = window.setTimeout(() => {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      setStatus('success');
      setAttempted(false);
      form.reset();
    }, 350);
  };

  return (
    <footer
      id="contact"
      className="section-band"
      style={{ borderTop: '1px solid var(--border-subtle)' }}
    >
      <div className="page-shell">
        <div className="contact-grid">
          <div style={{ display: 'grid', gap: 'var(--space-6)' }}>
            <div style={{ display: 'grid', gap: 'var(--space-3)' }}>
              <span className="eyebrow">04 / Contact</span>
              <h2 style={{ fontSize: 'var(--text-h2)' }}>
                Let&apos;s build something reliable.
              </h2>
              <p style={{ margin: 0, color: 'var(--ink-secondary)', maxWidth: '38ch' }}>
                {PROFILE.availability}. Reach out directly by email or connect on GitHub and LinkedIn.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)', alignItems: 'center' }}>
              <button
                type="button"
                className="btn-primary"
                onClick={handleCopyEmail}
              >
                {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                <span>{copied ? 'Email Copied' : PROFILE.email}</span>
              </button>

              <a href={`mailto:${PROFILE.email}`} className="btn-secondary">
                <Mail size={16} aria-hidden="true" />
                <span>Open Mail</span>
              </a>
            </div>

            <div
              role="status"
              aria-live="polite"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-xs)',
                color: 'var(--status-success)',
                minHeight: '1.2em',
              }}
            >
              {copied ? `Copied ${PROFILE.email} to clipboard.` : ''}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
              {PROFILE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-btn"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <form
            ref={formRef}
            noValidate
            data-attempted={attempted ? 'true' : 'false'}
            onSubmit={handleSubmit}
            className="fluted-glass"
            style={{
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--space-6)',
              display: 'grid',
              gap: 'var(--space-4)',
            }}
            aria-label="Send a message to Iyad Lahmer"
          >
            <div className="field-group">
              <label htmlFor="contact-name" className="field-label">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                minLength={2}
                placeholder="Your name"
                className="field-input"
              />
              <span className="field-error">Please enter at least 2 characters.</span>
            </div>

            <div className="field-group">
              <label htmlFor="contact-email" className="field-label">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className="field-input"
              />
              <span className="field-error">Please enter a valid email address.</span>
            </div>

            <div className="field-group">
              <label htmlFor="contact-message" className="field-label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                minLength={10}
                placeholder="Tell me about the role, project, or collaboration..."
                className="field-input"
                style={{ resize: 'vertical', minHeight: '7rem' }}
              />
              <span className="field-error">Please include a brief message (10+ characters).</span>
            </div>

            <button
              type="submit"
              className="btn-primary"
              disabled={status === 'loading'}
            >
              <Send size={15} aria-hidden="true" />
              <span>{status === 'loading' ? 'Preparing Email...' : 'Send Message'}</span>
            </button>

            <div
              role="status"
              aria-live="polite"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-xs)',
                minHeight: '1.2em',
                color:
                  status === 'error'
                    ? 'var(--status-error)'
                    : status === 'success'
                      ? 'var(--status-success)'
                      : 'var(--ink-muted)',
              }}
            >
              {status === 'error' && 'Please fix the highlighted fields above.'}
              {status === 'success' && 'Mail client opened with your message. Thanks for reaching out!'}
            </div>
          </form>
        </div>

        <div
          style={{
            marginTop: 'var(--space-12)',
            paddingTop: 'var(--space-6)',
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: 'var(--space-3)',
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)',
            color: 'var(--ink-muted)',
          }}
        >
          <span>© {CURRENT_YEAR} {PROFILE.name}</span>
          <span>React 19 · TypeScript · Tailwind CSS v4 · {PROFILE.location}</span>
        </div>
      </div>
    </footer>
  );
}
