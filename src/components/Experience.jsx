import { Briefcase, GraduationCap, Calendar, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  const { experience, education } = portfolioData;

  return (
    <section id="experience" className="py-20 md:py-28 bg-slate-950/60 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
            Career Journey
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 mb-4 tracking-tight">
            Work Experience & Education
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Track record of building engineering teams, delivering mission-critical applications, and driving technical excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Work Experience Timeline */}
          <div className="lg:col-span-8 text-left space-y-8">
            <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-6">
              <Briefcase className="w-5 h-5 text-indigo-400" />
              Professional Experience
            </h3>

            <div className="relative border-l border-slate-800 ml-3 sm:ml-4 pl-6 sm:pl-8 space-y-10">
              {experience.map((job, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline dot */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-indigo-500 group-hover:scale-125 group-hover:bg-indigo-500 transition-all" />

                  {/* Job Card */}
                  <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 group-hover:border-slate-700 transition-all">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h4 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">
                        {job.role}
                      </h4>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-300 bg-indigo-500/10 px-2.5 py-1 rounded-md border border-indigo-500/20">
                        <Calendar className="w-3.5 h-3.5" />
                        {job.period}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-400 mb-4">
                      <span className="font-semibold text-slate-200">{job.company}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" />
                        {job.location}
                      </span>
                    </div>

                    <p className="text-sm text-slate-300 mb-4 leading-relaxed">
                      {job.description}
                    </p>

                    <div className="space-y-2">
                      {job.achievements.map((item, aIdx) => (
                        <div key={aIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Credentials */}
          <div className="lg:col-span-4 text-left space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-6">
              <GraduationCap className="w-5 h-5 text-purple-400" />
              Education & Honors
            </h3>

            {education.map((edu, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-slate-700 transition-all space-y-3"
              >
                <span className="text-xs font-mono text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-md border border-purple-500/20">
                  {edu.period}
                </span>
                <h4 className="text-lg font-bold text-white pt-1">
                  {edu.degree}
                </h4>
                <p className="text-sm font-medium text-slate-300">
                  {edu.institution}
                </p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {edu.details}
                </p>
              </div>
            ))}

            {/* Quick Summary Pill Box */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-950/40 to-slate-900 border border-slate-800 text-slate-300 space-y-3">
              <h4 className="text-sm font-bold text-white">
                Continuous Learning
              </h4>
              <p className="text-xs leading-relaxed text-slate-400">
                Regular participant in open-source discussions, technical conferences, and modern web architecture design sprints.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
