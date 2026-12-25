import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { ThemeToggle } from './ThemeToggle';

const NAV_LINKS = [
  { href: '#work', label: '01 Work' },
  { href: '#bento', label: '02 Lab' },
  { href: '#capabilities', label: '03 Stack' },
  { href: '#contact', label: '04 Contact' },
] as const;

export function Header() {
  return (
    <header className="site-header">
      <div className="page-shell header-inner">
        <a href="#top" className="brand-mark">
          <span className="brand-dot" aria-hidden="true" />
          <span>{PROFILE.name}</span>
        </a>

        <nav aria-label="Primary" className="primary-nav nav-links-desktop">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn"
            aria-label="Visit Iyad Lahmer on GitHub (opens in new tab)"
          >
            <span>GitHub</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
