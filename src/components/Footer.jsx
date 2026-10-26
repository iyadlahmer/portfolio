import { ArrowUp, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-10 border-t border-slate-200 dark:border-[#21262d] bg-white dark:bg-[#0d1117] transition-colors text-xs font-mono text-slate-500">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Terminal className="w-3 h-3" />
            </div>
            <span className="font-semibold text-slate-900 dark:text-slate-200">{personal.name}</span>
            <span>·</span>
            <span>{personal.role}</span>
          </div>

          <div className="text-center sm:text-right flex items-center gap-4">
            <span>Built with clean code, React, Vite & Tailwind CSS</span>
            <button
              onClick={scrollToTop}
              className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-[#161b22] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              title="Back to top"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}
