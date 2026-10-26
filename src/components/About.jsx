import { BookOpen, CheckCircle, Code, ShieldCheck, Terminal, Compass } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import FadeIn from './FadeIn';

export default function About() {
  const { about, personal } = portfolioData;

  const principleIcons = [
    Compass,
    Code,
    ShieldCheck,
    BookOpen,
  ];

  return (
    <section id="about" className="py-20 md:py-28 border-b border-slate-200 dark:border-[#21262d] transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <FadeIn>
          {/* Section Header */}
          <div className="max-w-2xl mb-12 text-left">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <h2 className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                01 // {about.title}
              </h2>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              {about.subtitle}
            </h3>
          </div>

          {/* Narrative & Principles Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Narrative Text */}
            <div className="lg:col-span-7 space-y-4 text-left">
              <div className="p-6 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] space-y-4 shadow-sm hover:border-slate-300 dark:hover:border-slate-600 transition-colors">
                {about.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                    {p}
                  </p>
                ))}

                <div className="pt-4 border-t border-slate-100 dark:border-[#21262d] flex flex-wrap items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-2 font-mono">
                  <span>📍 Location: {personal.location}</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                    Seeking: Internship / Junior Opportunities
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Engineering Principles */}
            <div className="lg:col-span-5 space-y-3.5 text-left">
              <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                Engineering Mindset
              </h4>

              {about.principles.map((item, idx) => {
                const Icon = principleIcons[idx] || CheckCircle;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-[#161b22]/70 border border-slate-200 dark:border-[#30363d] hover:border-slate-300 dark:hover:border-slate-600 transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h5 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
                          {item.title}
                        </h5>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </FadeIn>

      </div>
    </section>
  );
}
