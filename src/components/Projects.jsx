import { useState } from 'react';
import {
  ExternalLink,
  Clock,
  Copy,
  Check,
  Lock,
  Server,
  Layout,
  ShieldCheck,
  Database,
  Layers,
  Workflow,
  GitBranch,
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';
import FadeIn from './FadeIn';

const BACKEND_PILLAR_ICONS = [ShieldCheck, Database, Layers, Workflow];

function getMethodBadgeClasses(method) {
  switch (method) {
    case 'GET':
      return 'bg-blue-500/10 text-blue-600 dark:text-blue-400';
    case 'PATCH':
      return 'bg-amber-500/10 text-amber-700 dark:text-amber-400';
    case 'DELETE':
      return 'bg-rose-500/10 text-rose-600 dark:text-rose-400';
    default:
      return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400';
  }
}

function ProjectCard({ project }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedSnippetIdx, setSelectedSnippetIdx] = useState(0);
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const hasDeepDive = Boolean(project.backendDeepDive && project.backendDeepDive.length > 0);
  const currentSnippet = project.codeSnippets[selectedSnippetIdx] ?? project.codeSnippets[0];

  const handleCopyCode = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2000);
  };

  return (
    <article className="rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] shadow-sm overflow-hidden text-left hover:border-slate-300 dark:hover:border-slate-600 transition-colors">
      {/* Project Header Bar */}
      <div className="p-6 sm:p-8 border-b border-slate-200 dark:border-[#21262d] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {project.status}
            </span>
            {project.stackLabel && (
              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono hidden sm:inline">
                {project.stackLabel}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold text-white bg-emerald-600 hover:bg-emerald-500 transition-all hover:-translate-y-0.5 duration-200 shadow-xs"
              >
                <span>{project.liveLabel || 'Live Storefront'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-[#0d1117] border border-slate-300 dark:border-[#30363d] transition-all hover:-translate-y-0.5 duration-200"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>{project.githubLabel || 'Source Repository'}</span>
            </a>
          </div>
        </div>

        <div className="space-y-1.5">
          <h4 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {project.title}
          </h4>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            {project.subtitle}
          </p>
          {project.repoVisibilityNote && (
            <p className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-500 dark:text-slate-400 pt-0.5">
              <Lock className="w-3 h-3 shrink-0" />
              <span>{project.repoVisibilityNote}</span>
            </p>
          )}
        </div>

        {/* Context & How It Works */}
        <div className="space-y-2.5">
          <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#21262d] text-xs text-slate-600 dark:text-slate-400 flex items-start gap-2">
            <span className="text-emerald-600 dark:text-emerald-400 font-mono font-bold shrink-0">
              CONTEXT:
            </span>
            <span>{project.context}</span>
          </div>

          {project.howItWorks && (
            <div className="p-3.5 rounded-lg bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-900/50 text-xs sm:text-[13px] leading-relaxed text-slate-700 dark:text-slate-300 flex items-start gap-2">
              <GitBranch className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-emerald-700 dark:text-emerald-400 font-mono font-bold mr-1.5">
                  HOW IT WORKS:
                </span>
                <span>{project.howItWorks}</span>
              </div>
            </div>
          )}
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-100 dark:bg-[#21262d] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#30363d]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Visual Storefront Preview Strip (for deployed full-stack showcases) */}
      {project.preview && (
        <div className="p-6 sm:p-8 border-b border-slate-200 dark:border-[#21262d] bg-slate-50/60 dark:bg-[#0d1117]/40">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Browser Mockup Frame */}
            <div className="lg:col-span-7 flex flex-col rounded-xl bg-[#0d1117] border border-slate-300 dark:border-[#30363d] shadow-md overflow-hidden">
              <div className="flex items-center justify-between px-3.5 py-2 bg-[#161b22] border-b border-[#21262d]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f85149]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#e3b341]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#2ea043]" />
                </div>
                <span className="text-[11px] font-mono text-slate-400 truncate px-2">
                  {project.preview.domain}
                </span>
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 hover:text-emerald-300 shrink-0"
                  >
                    <span>Open Live Demo</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="w-6" />
                )}
              </div>
              <div className="relative aspect-[5/3] lg:aspect-auto lg:flex-1 bg-[#121110] overflow-hidden">
                <img
                  src={project.preview.screenshot}
                  alt={`${project.title} live storefront preview`}
                  className="block w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* Sample Storefront Pieces Panel */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] p-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-[#21262d]">
                  <h5 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    {project.preview.panelTitle || 'Sample Storefront Pieces'}
                  </h5>
                  <span className="text-[11px] font-mono text-slate-400">
                    {project.preview.panelMeta || '3 of 10 silhouettes'}
                  </span>
                </div>

                <div className="space-y-3">
                  {project.preview.sampleItems.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-50 dark:bg-[#0d1117] border border-slate-200/80 dark:border-[#21262d]"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        width={48}
                        height={64}
                        className="block w-12 h-16 rounded object-cover shrink-0 border border-slate-200 dark:border-[#30363d]"
                      />
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                            {item.name}
                          </p>
                          <span className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400 shrink-0">
                            {item.price}
                          </span>
                        </div>
                        <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                          {item.category}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {item.meta}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 px-3 rounded-lg text-xs font-mono font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-[#0d1117] hover:bg-slate-200 dark:hover:bg-[#21262d] border border-slate-200 dark:border-[#30363d] transition-colors"
                >
                  <span>{project.preview.ctaLabel || 'Explore Interactive Catalog on Vercel'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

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
          {hasDeepDive ? 'Backend Deep Dive & Frontend' : 'Architectural Breakdown'}
        </button>
        <button
          onClick={() => setActiveTab('code')}
          className={`py-3 font-semibold border-b-2 transition-all duration-200 whitespace-nowrap ${
            activeTab === 'code'
              ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400'
              : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          Code Snippets &amp; Tests
        </button>
        {project.routes && project.routes.length > 0 && (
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
        )}
      </div>

      {/* Tab 1: Overview / Deep Dive */}
      {activeTab === 'overview' && (
        <div className="p-6 sm:p-8 space-y-6 animate-fade-in">
          {hasDeepDive ? (
            <>
              {/* Backend Engineering Deep Dive (~80% focus) */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <Server className="w-4 h-4" />
                    </div>
                    <h5 className="text-sm font-bold text-slate-900 dark:text-white">
                      Backend Engineering Deep Dive
                    </h5>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                    @sable/api · Express 4 + Mongoose 9
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.backendDeepDive.map((pillar, pIdx) => {
                    const PillarIcon = BACKEND_PILLAR_ICONS[pIdx] || Server;
                    return (
                      <div
                        key={pillar.title}
                        className="p-5 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#21262d] space-y-2.5 hover:border-emerald-500/40 transition-colors"
                      >
                        <div className="flex items-start gap-2.5">
                          <div className="p-1.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
                            <PillarIcon className="w-4 h-4" />
                          </div>
                          <div className="space-y-0.5 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-[11px] font-mono font-bold text-emerald-600 dark:text-emerald-400">
                                0{pIdx + 1}
                              </span>
                              <h6 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                                {pillar.title}
                              </h6>
                            </div>
                            <p className="text-[11px] font-mono text-slate-400 truncate">
                              {pillar.file}
                            </p>
                          </div>
                        </div>
                        <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                          {pillar.details}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Concise Frontend Summary (~20% focus) */}
              {project.frontendSummary && project.frontendSummary.length > 0 && (
                <div className="p-4 sm:p-5 rounded-xl bg-slate-50/70 dark:bg-[#0d1117]/60 border border-slate-200 dark:border-[#21262d] space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Layout className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                      <h5 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                        Frontend Layer (Concise Summary)
                      </h5>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-200/70 dark:bg-[#21262d] text-slate-600 dark:text-slate-400">
                      FRONTEND LAYER (@sable/web)
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {project.frontendSummary.map((line) => {
                      const colonIdx = line.indexOf(':');
                      const lead = colonIdx > 0 ? line.slice(0, colonIdx) : null;
                      const rest = colonIdx > 0 ? line.slice(colonIdx + 1).trim() : line;
                      return (
                        <li key={line} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500 mt-1.5 shrink-0" />
                          <span>
                            {lead && (
                              <strong className="font-semibold text-slate-800 dark:text-slate-200">
                                {lead}:{' '}
                              </strong>
                            )}
                            {rest}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </>
          ) : (
            <>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                {project.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                {project.keyFeatures.map((feat, fIdx) => (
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

              {project.liveDemoNote && (
                <div className="p-4 rounded-lg bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 text-xs text-emerald-800 dark:text-emerald-300">
                  <span className="font-bold">Honest Status:</span> This is a learning API project.
                  Testing and implementation evolve as I learn new backend techniques. It is not
                  currently deployed to a public cloud environment and is tested locally through
                  automated Jest/Supertest suites.
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Tab 2: Code Snippets & Automated Tests */}
      {activeTab === 'code' && currentSnippet && (
        <div className="p-6 sm:p-8 space-y-4 animate-fade-in">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {project.codeSnippets.map((snippet, sIdx) => (
                <button
                  key={snippet.label}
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
              onClick={() => handleCopyCode(currentSnippet.code)}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
            >
              {copiedSnippet ? (
                <Check className="w-3.5 h-3.5 text-emerald-500" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copiedSnippet ? 'Copied' : 'Copy Code'}</span>
            </button>
          </div>

          <div className="rounded-lg bg-[#0d1117] border border-[#30363d] overflow-hidden text-xs font-mono">
            <div className="px-4 py-2 bg-[#161b22] border-b border-[#21262d] text-slate-400 flex flex-wrap items-center justify-between gap-2">
              <span>{currentSnippet.filename}</span>
              <span className="text-[11px] text-slate-500">
                {currentSnippet.runtime || project.snippetRuntime || 'JavaScript'}
              </span>
            </div>
            <div className="p-4 overflow-x-auto text-slate-300 leading-relaxed">
              <pre>{currentSnippet.code}</pre>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: REST Endpoints Table */}
      {activeTab === 'routes' && project.routes && project.routes.length > 0 && (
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
              {(project.routes || []).map((r, rIdx) => (
                <tr
                  key={`${r.method}-${r.path}-${rIdx}`}
                  className="hover:bg-slate-50 dark:hover:bg-[#0d1117]/50 transition-colors"
                >
                  <td className="py-3 pr-4 font-bold">
                    <span
                      className={`px-2 py-0.5 rounded text-[11px] ${getMethodBadgeClasses(r.method)}`}
                    >
                      {r.method}
                    </span>
                  </td>
                  <td className="py-3 pr-4 font-semibold text-slate-900 dark:text-slate-200 whitespace-nowrap">
                    {r.path}
                  </td>
                  <td className="py-3 pr-4 text-slate-600 dark:text-slate-400 font-sans">
                    {r.desc}
                  </td>
                  <td className="py-3 text-slate-500 dark:text-slate-400 whitespace-nowrap">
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
    </article>
  );
}

export default function Projects() {
  const { projects, roadmap } = portfolioData;

  return (
    <section
      id="projects"
      className="py-20 md:py-28 border-b border-slate-200 dark:border-[#21262d] transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          {/* Section Header */}
          <div className="max-w-2xl mb-12 text-left">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <h2 className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                03 // Featured Engineering Projects
              </h2>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              Backend Systems &amp; Full-Stack Architecture
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-2">
              Honest, detailed documentation of real code and backend systems I have built,
              hardened, and tested.
            </p>
          </div>

          {/* Featured Project Cards */}
          <div className="space-y-12 mb-16">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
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
                Projects currently in design or planning phases. Displayed transparently as future
                work rather than finished claims.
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
