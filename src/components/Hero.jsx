import { useState } from 'react';
import { ArrowRight, Mail, Terminal, MapPin, CheckCircle2, ChevronRight, Activity } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';
import FadeIn from './FadeIn';

export default function Hero() {
  const { personal } = portfolioData;

  const [activeEndpoint, setActiveEndpoint] = useState('orders');

  const endpointSamples = {
    orders: {
      method: 'POST',
      route: '/api/orders',
      status: '201 Created',
      duration: '38ms',
      response: `{
  "order": {
    "orderNumber": "SL-261223-A4F91C",
    "status": "confirmed",
    "transaction": "replica-set ACID (rs0)",
    "total": 89000,
    "currency": "USD"
  }
}`
    },
    refresh: {
      method: 'POST',
      route: '/api/auth/refresh',
      status: '200 OK',
      duration: '19ms',
      response: `{
  "user": { "name": "Claire Moreau", "role": "customer" },
  "cookies": "sable_access + rotated sable_refresh",
  "flags": "HttpOnly; Secure; SameSite=Lax",
  "replayProtection": "familyId revocation active"
}`
    },
    health: {
      method: 'GET',
      route: '/api/health',
      status: '200 OK',
      duration: '4ms',
      response: `{
  "status": "ok",
  "service": "sable-and-loom-api",
  "validation": "zod-4 shared contracts",
  "database": "MongoDB rs0"
}`
    }
  };

  const current = endpointSamples[activeEndpoint];

  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const headerOffset = 76;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-28 border-b border-slate-200 dark:border-[#21262d] relative transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Core Positioning & Bio */}
            <div className="lg:col-span-7 space-y-6 text-left">
              
              {/* Status Label */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-400 text-xs font-mono font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>{personal.statusLabel}</span>
              </div>

              {/* Name Identifier */}
              <div className="flex items-center gap-2 text-sm font-mono text-slate-500 dark:text-slate-400">
                <span>const developer =</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]">
                  "{personal.name}"
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.2]">
                {personal.headline}
              </h1>

              {/* Supporting Copy */}
              <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                {personal.supportingText}
              </p>

              {/* Meta Tags: Location & Degree */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-400 pt-1">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  {personal.location}
                </span>
                <span className="text-slate-300 dark:text-slate-700">•</span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-slate-400" />
                  {personal.university}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-3">
                <a
                  href="#projects"
                  onClick={(e) => handleSmoothScroll(e, 'projects')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 transition-all shadow-sm hover:-translate-y-0.5 duration-200"
                >
                  <span>{personal.ctaPrimary.label}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#contact"
                  onClick={(e) => handleSmoothScroll(e, 'contact')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-[#161b22] hover:bg-slate-200 dark:hover:bg-[#21262d] border border-slate-300 dark:border-[#30363d] transition-all hover:-translate-y-0.5 duration-200"
                >
                  <span>{personal.ctaSecondary.label}</span>
                </a>

                {/* Social Link Badges */}
                <div className="flex items-center gap-2 ml-1">
                  <a
                    href={personal.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub Profile"
                    className="p-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] transition-all hover:-translate-y-0.5 duration-200"
                    title="GitHub: iyadlahmer"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={personal.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn Profile"
                    className="p-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] transition-all hover:-translate-y-0.5 duration-200"
                    title="LinkedIn: Iyad Lahmer"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={personal.instagram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram Profile"
                    className="p-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] transition-all hover:-translate-y-0.5 duration-200"
                    title="Instagram: @iyad.Lahmer"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>

            </div>

            {/* Right Column: Code/API Request Inspector */}
            <div className="lg:col-span-5">
              <div className="rounded-xl bg-[#0d1117] border border-[#30363d] shadow-lg overflow-hidden text-left font-mono transition-all">
                
                {/* Window Bar */}
                <div className="flex items-center justify-between px-3.5 py-2.5 bg-[#161b22] border-b border-[#21262d]">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#f85149]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#e3b341]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#2ea043]" />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                    <span>api-client.http</span>
                  </div>
                  <div className="w-6" />
                </div>

                {/* Endpoint Tabs */}
                <div className="flex items-center border-b border-[#21262d] bg-[#0d1117] px-2 py-1.5 gap-1 text-xs">
                  <button
                    onClick={() => setActiveEndpoint('orders')}
                    className={`px-2.5 py-1 rounded transition-all duration-200 ${
                      activeEndpoint === 'orders'
                        ? 'bg-[#161b22] text-emerald-400 font-semibold border border-[#30363d]'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    POST /orders
                  </button>
                  <button
                    onClick={() => setActiveEndpoint('refresh')}
                    className={`px-2.5 py-1 rounded transition-all duration-200 ${
                      activeEndpoint === 'refresh'
                        ? 'bg-[#161b22] text-emerald-400 font-semibold border border-[#30363d]'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    POST /refresh
                  </button>
                  <button
                    onClick={() => setActiveEndpoint('health')}
                    className={`px-2.5 py-1 rounded transition-all duration-200 ${
                      activeEndpoint === 'health'
                        ? 'bg-[#161b22] text-emerald-400 font-semibold border border-[#30363d]'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    GET /health
                  </button>
                </div>

                {/* Request Header Bar */}
                <div className="px-4 py-2.5 bg-[#161b22]/50 border-b border-[#21262d] flex items-center justify-between text-xs transition-all">
                  <div className="flex items-center gap-2">
                    <span className={`font-bold px-1.5 py-0.5 rounded transition-colors ${
                      current.method === 'GET'
                        ? 'bg-blue-500/15 text-blue-400 border border-blue-500/30'
                        : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                    }`}>
                      {current.method}
                    </span>
                    <span className="text-slate-200 font-semibold">{current.route}</span>
                  </div>

                  <div className="flex items-center gap-3 text-slate-400">
                    <span className="text-emerald-400 font-semibold">{current.status}</span>
                    <span>{current.duration}</span>
                  </div>
                </div>

                {/* JSON Payload Display with smooth crossfade */}
                <div key={activeEndpoint} className="p-4 bg-[#0d1117] text-xs leading-relaxed overflow-x-auto text-slate-300 animate-fade-in">
                  <pre className="font-mono text-emerald-300">
                    {current.response}
                  </pre>
                </div>

                {/* Footnote Bar */}
                <div className="px-3.5 py-2 bg-[#161b22] border-t border-[#21262d] text-[11px] text-slate-400 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-slate-400 whitespace-nowrap">
                    <Activity className="w-3 h-3 text-emerald-400 shrink-0" />
                    Sable &amp; Loom API · rs0
                  </span>
                  <span className="text-slate-500 whitespace-nowrap">TypeScript · Express · MongoDB</span>
                </div>

              </div>
            </div>

          </div>
        </FadeIn>

      </div>
    </section>
  );
}
