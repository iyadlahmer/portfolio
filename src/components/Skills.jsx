import { useState } from 'react';
import { Server, Database, ShieldCheck, Code2, GitBranch } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import FadeIn from './FadeIn';

export default function Skills() {
  const { skills } = portfolioData;
  const [filter, setFilter] = useState('all');

  const categoryIcons = {
    backend: Server,
    databases: Database,
    'auth-quality': ShieldCheck,
    languages: Code2,
    practices: GitBranch,
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Actively Learning':
        return (
          <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
            Actively Learning
          </span>
        );
      case 'Hands-on':
        return (
          <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/30">
            Hands-on
          </span>
        );
      case 'Academic Study':
        return (
          <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-600 dark:text-purple-400 border border-purple-500/30">
            Academic Study
          </span>
        );
      case 'Core Foundation':
      case 'Academic Focus':
        return (
          <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30">
            {status}
          </span>
        );
      default:
        return (
          <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700">
            {status}
          </span>
        );
    }
  };

  const displayedCategories = filter === 'all'
    ? skills.categories
    : skills.categories.filter((cat) => cat.id === filter);

  return (
    <section id="skills" className="py-20 md:py-28 border-b border-slate-200 dark:border-[#21262d] bg-slate-50/50 dark:bg-[#0d1117] transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <FadeIn>
          {/* Section Header */}
          <div className="max-w-2xl mb-12 text-left">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <h2 className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                02 // Technical Skills & Foundations
              </h2>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              Sensibly structured technologies, without arbitrary percentages.
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-2">
              Distinguishing clearly between what I study academically and what I am actively implementing in code.
            </p>

            {/* Filter Bar */}
            <div className="flex flex-wrap items-center gap-1.5 mt-6">
              <button
                onClick={() => setFilter('all')}
                className={`px-3 py-1 rounded-md text-xs font-mono transition-all duration-200 ${
                  filter === 'all'
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-semibold shadow-xs'
                    : 'bg-white dark:bg-[#161b22] text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-[#30363d] hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                All Categories
              </button>
              {skills.categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setFilter(c.id)}
                  className={`px-3 py-1 rounded-md text-xs font-mono transition-all duration-200 ${
                    filter === c.id
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-semibold shadow-xs'
                      : 'bg-white dark:bg-[#161b22] text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-[#30363d] hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Skills Categories Grid */}
          <div key={filter} className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left animate-fade-in">
            {displayedCategories.map((category) => {
              const Icon = categoryIcons[category.id] || Server;
              return (
                <div
                  key={category.id}
                  className="p-6 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] shadow-sm hover:border-slate-300 dark:hover:border-slate-600 transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    {/* Category Header */}
                    <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 dark:border-[#21262d] mb-4">
                      <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-slate-900 dark:text-white">
                          {category.name}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {category.description}
                        </p>
                      </div>
                    </div>

                    {/* Skills List */}
                    <div className="space-y-3">
                      {category.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-lg bg-slate-50 dark:bg-[#0d1117] border border-slate-100 dark:border-[#21262d] hover:border-slate-300 dark:hover:border-slate-700 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                        >
                          <div className="space-y-0.5">
                            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 font-mono">
                              {item.name}
                            </span>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {item.note}
                            </p>
                          </div>
                          <div className="shrink-0">
                            {getStatusBadge(item.status)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
