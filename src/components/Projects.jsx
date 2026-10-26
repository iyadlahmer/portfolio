import { useState } from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  Code2, 
  Shield, 
  TestTube2, 
  FileText, 
  Database, 
  CheckCircle2, 
  Clock, 
  Terminal,
  Copy,
  Check,
  Layers,
  ArrowRight
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';
import FadeIn from './FadeIn';

export default function Projects() {
  const { projects, roadmap } = portfolioData;
  const vidly = projects[0];

  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'code' | 'routes'
  const [selectedSnippetIdx, setSelectedSnippetIdx] = useState(0);
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const handleCopyCode = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2000);
  };

  const routeDirectory = [
    { method: 'GET', path: '/api/genres', desc: 'Fetch all available movie genres', access: 'Public' },
    { method: 'POST', path: '/api/genres', desc: 'Create a new movie genre (Joi validated)', access: 'Auth (Admin)' },
    { method: 'GET', path: '/api/movies', desc: 'Retrieve paginated movie listings', access: 'Public' },
    { method: 'POST', path: '/api/customers', desc: 'Register a new customer profile', access: 'Auth' },
    { method: 'POST', path: '/api/rentals', desc: 'Record a rental and decrement movie stock', access: 'Auth' },
    { method: 'POST', path: '/api/users', desc: 'Register user with bcrypt hashed password', access: 'Public' },
    { method: 'POST', path: '/api/auth', desc: 'Authenticate credentials and return JWT token', access: 'Public' },
  ];

  return (
    <section id="projects" className="py-20 md:py-28 border-b border-slate-200 dark:border-[#21262d] transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <FadeIn>
          {/* Section Header */}
          <div className="max-w-2xl mb-12 text-left">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <h2 className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                03 // Featured Learning Project
              </h2>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              Practical Backend Engineering in Progress
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-2">
              Honest, detailed documentation of real code and backend systems I am building and testing.
            </p>
          </div>

          {/* Featured Project: Vidly */}
          <div className="rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] shadow-sm overflow-hidden text-left mb-16 hover:border-slate-300 dark:hover:border-slate-600 transition-colors">
            
            {/* Project Header Bar */}
            <div className="p-6 sm:p-8 border-b border-slate-200 dark:border-[#21262d] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    {vidly.status}
                  </span>
                  <span className="text-xs text-slate-500 font-mono hidden sm:inline">Node.js & Express REST API</span>
                </div>

                {/* GitHub Link Button */}
                <a
                  href={vidly.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-[#0d1117] border border-slate-300 dark:border-[#30363d] transition-all hover:-translate-y-0.5 duration-200"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>Source Repository</span>
                </a>
              </div>

              <div>
                <h4 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  {vidly.title}
                </h4>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1">
                  {vidly.subtitle}
                </p>
              </div>

              {/* Context Note */}
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#21262d] text-xs text-slate-600 dark:text-slate-400 flex items-start gap-2">
                <span className="text-emerald-600 dark:text-emerald-400 font-mono font-bold shrink-0">CONTEXT:</span>
                <span>{vidly.context}</span>
              </div>

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {vidly.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-100 dark:bg-[#21262d] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#30363d]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Sub-Navigation Tabs */}
            <div className="flex border-b border-slate-200 dark:border-[#21262d] bg-slate-50 dark:bg-[#0d1117]/60 px-6 sm:px-8 gap-4 text-xs font-mono overflow-x-auto">
              <button
                onClick={() => setActiveTab('overview')}
                className={`py-3 font-semibold border-b-2 transition-all duration-200 whitespace-nowrap ${
                  activeTab === 'overview'
                    ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400'
                    : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                Architectural Breakdown
              </button>
              <button
                onClick={() => setActiveTab('code')}
                className={`py-3 font-semibold border-b-2 transition-all duration-200 whitespace-nowrap ${
                  activeTab === 'code'
                    ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400'
                    : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                Code Snippets & Tests
              </button>
              <button
                onClick={() => setActiveTab('routes')}
                className={`py-3 font-semibold border-b-2 transition-all duration-200 whitespace-nowrap ${
                  activeTab === 'routes'
                    ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400'
                    : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                REST Endpoints Table
              </button>
            </div>

            {/* Tab 1: Architectural Overview */}
            {activeTab === 'overview' && (
              <div className="p-6 sm:p-8 space-y-6 animate-fade-in">
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                  {vidly.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                  {vidly.keyFeatures.map((feat, fIdx) => (
                    <div
                      key={fIdx}
                      className="p-4 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#21262d] space-y-1.5 hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        <h5 className="text-sm font-bold text-slate-900 dark:text-white font-mono">
                          {feat.name}
                        </h5>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {feat.details}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-lg bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 text-xs text-emerald-800 dark:text-emerald-300">
                  <span className="font-bold">Honest Status:</span> This is a learning API project. Testing and implementation evolve as I learn new backend techniques. It is not currently deployed to a public cloud environment and is tested locally through automated Jest/Supertest suites.
                </div>
              </div>
            )}

            {/* Tab 2: Code Snippets & Automated Tests */}
            {activeTab === 'code' && (
              <div className="p-6 sm:p-8 space-y-4 animate-fade-in">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {vidly.codeSnippets.map((snippet, sIdx) => (
                      <button
                        key={sIdx}
                        onClick={() => setSelectedSnippetIdx(sIdx)}
                        className={`px-3 py-1.5 rounded text-xs font-mono transition-all duration-200 ${
                          selectedSnippetIdx === sIdx
                            ? 'bg-slate-900 text-white dark:bg-[#21262d] dark:text-emerald-400 font-semibold'
                            : 'bg-slate-100 dark:bg-[#0d1117] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        {snippet.label}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => handleCopyCode(vidly.codeSnippets[selectedSnippetIdx].code)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
                  >
                    {copiedSnippet ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedSnippet ? 'Copied' : 'Copy Code'}</span>
                  </button>
                </div>

                <div className="rounded-lg bg-[#0d1117] border border-[#30363d] overflow-hidden text-xs font-mono">
                  <div className="px-4 py-2 bg-[#161b22] border-b border-[#21262d] text-slate-400 flex items-center justify-between">
                    <span>{vidly.codeSnippets[selectedSnippetIdx].filename}</span>
                    <span className="text-[11px] text-slate-500">Node.js CommonJS</span>
                  </div>
                  <div className="p-4 overflow-x-auto text-slate-300 leading-relaxed">
                    <pre>{vidly.codeSnippets[selectedSnippetIdx].code}</pre>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: Route Table */}
            {activeTab === 'routes' && (
              <div className="p-6 sm:p-8 overflow-x-auto animate-fade-in">
                <table className="w-full text-left text-xs font-mono border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-[#21262d] text-slate-400 uppercase text-[11px]">
                      <th className="py-2.5 pr-4">Method</th>
                      <th className="py-2.5 pr-4">Route Path</th>
                      <th className="py-2.5 pr-4">Description</th>
                      <th className="py-2.5">Access Level</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-[#21262d]">
                    {routeDirectory.map((r, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-50 dark:hover:bg-[#0d1117]/50 transition-colors">
                        <td className="py-3 pr-4 font-bold">
                          <span className={`px-2 py-0.5 rounded text-[11px] ${
                            r.method === 'GET'
                              ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
                              : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                          }`}>
                            {r.method}
                          </span>
                        </td>
                        <td className="py-3 pr-4 font-semibold text-slate-900 dark:text-slate-200">
                          {r.path}
                        </td>
                        <td className="py-3 pr-4 text-slate-600 dark:text-slate-400 font-sans">
                          {r.desc}
                        </td>
                        <td className="py-3 text-slate-500 dark:text-slate-400">
                          <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-[#21262d] text-[11px]">
                            {r.access}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

          </div>

          {/* Space for Future Projects / Technical Roadmap */}
          <div className="text-left space-y-6">
            <div className="border-t border-slate-200 dark:border-[#21262d] pt-12">
              <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                Future Projects in Development
              </h4>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                Upcoming Project Roadmap
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
                Projects currently in design or planning phases. Displayed transparently as future work rather than finished claims.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {roadmap.map((proj, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-xl bg-slate-50/60 dark:bg-[#161b22]/50 border border-dashed border-slate-300 dark:border-[#30363d] hover:border-slate-400 dark:hover:border-slate-500 transition-all duration-200 hover:-translate-y-0.5 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-mono font-medium bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
                      <Clock className="w-3 h-3" />
                      {proj.badge}
                    </span>
                  </div>

                  <h5 className="text-base font-bold text-slate-900 dark:text-white">
                    {proj.title}
                  </h5>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {proj.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {proj.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-white dark:bg-[#0d1117] text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-[#30363d]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
