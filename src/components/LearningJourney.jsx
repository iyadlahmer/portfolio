import { CheckCircle2, CircleDot, ArrowRight, BookOpen, GitCommit } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import FadeIn from './FadeIn';

export default function LearningJourney() {
  const { learningJourney } = portfolioData;

  return (
    <section id="journey" className="py-20 md:py-28 border-b border-slate-200 dark:border-[#21262d] bg-slate-50/50 dark:bg-[#0d1117] transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <FadeIn>
          {/* Section Header */}
          <div className="max-w-2xl mb-14 text-left">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <h2 className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                04 // Engineering Roadmap
              </h2>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              {learningJourney.title}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-2">
              {learningJourney.subtitle}
            </p>
          </div>

          {/* Timeline Path */}
          <div className="relative border-l border-slate-300 dark:border-[#30363d] ml-4 sm:ml-6 pl-6 sm:pl-8 space-y-10 text-left">
            {learningJourney.steps.map((step, idx) => {
              const isCurrent = step.status.includes('Active') || step.status.includes('Current');
              return (
                <div key={idx} className="relative group">
                  
                  {/* Node Indicator */}
                  <div className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                    isCurrent
                      ? 'bg-emerald-500 border-white dark:border-[#0d1117] ring-4 ring-emerald-500/20'
                      : 'bg-white dark:bg-[#161b22] border-slate-400 dark:border-[#484f58] group-hover:border-emerald-500'
                  }`} />

                  {/* Card Container */}
                  <div className={`p-6 rounded-xl border transition-all duration-200 hover:-translate-y-0.5 ${
                    isCurrent
                      ? 'bg-white dark:bg-[#161b22] border-emerald-500/50 shadow-sm'
                      : 'bg-white/80 dark:bg-[#161b22]/70 border-slate-200 dark:border-[#30363d] hover:border-slate-300 dark:hover:border-slate-600'
                  }`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800/60">
                          STAGE {step.step}
                        </span>
                        <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                          {step.phase}
                        </h4>
                      </div>

                      <span className={`text-xs font-mono font-medium px-2.5 py-0.5 rounded-full ${
                        isCurrent
                          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                          : 'bg-slate-100 dark:bg-[#21262d] text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-[#30363d]'
                      }`}>
                        {step.status}
                      </span>
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                      {step.description}
                    </p>

                    {/* Topic Tags */}
                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-[#21262d]">
                      <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Focus:</span>
                      {step.topics.map((topic, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded text-xs font-mono bg-slate-50 dark:bg-[#0d1117] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#30363d]"
                        >
                          {topic}
                        </span>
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
