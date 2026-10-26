import { useState } from 'react';
import { Mail, MapPin, Send, Copy, Check, MessageSquare } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';
import FadeIn from './FadeIn';

export default function Contact() {
  const { personal } = portfolioData;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState({ type: null, message: '' });
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: 'error', message: 'Please complete all required fields.' });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: null, message: '' });

    setTimeout(() => {
      setIsSubmitting(false);
      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been received. I will reply to you as soon as possible.',
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 800);
  };

  return (
    <section id="contact" className="py-20 md:py-28 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <FadeIn>
          {/* Section Header */}
          <div className="max-w-2xl mb-12 text-left">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <h2 className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                05 // Contact & Connect
              </h2>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              Let's Start a Technical Conversation
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-2">
              I am actively looking for internship and junior backend developer opportunities. Feel free to reach out directly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Contact Details Card */}
            <div className="lg:col-span-5 text-left space-y-6">
              <div className="p-6 sm:p-8 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] shadow-sm hover:border-slate-300 dark:hover:border-slate-600 transition-colors space-y-6">
                <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-emerald-500" />
                  Direct Communication
                </h4>

                <div className="space-y-4 text-sm">
                  <div>
                    <span className="text-xs font-mono uppercase text-slate-400 block mb-1">Email Address</span>
                    <a
                      href={`mailto:${personal.email}`}
                      className="font-mono text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors font-medium break-all"
                    >
                      {personal.email}
                    </a>
                  </div>

                  <div>
                    <span className="text-xs font-mono uppercase text-slate-400 block mb-1">Location & Availability</span>
                    <p className="text-slate-700 dark:text-slate-300">
                      {personal.location} · Open to Remote Internships & Roles
                    </p>
                  </div>

                  <div>
                    <span className="text-xs font-mono uppercase text-slate-400 block mb-1">University Standing</span>
                    <p className="text-slate-700 dark:text-slate-300">
                      {personal.university}
                    </p>
                  </div>
                </div>

                {/* Copy Email Button */}
                <div className="pt-2 border-t border-slate-100 dark:border-[#21262d]">
                  <button
                    onClick={handleCopyEmail}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-xs font-mono font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-[#0d1117] hover:bg-slate-200 dark:hover:bg-[#21262d] border border-slate-300 dark:border-[#30363d] transition-all hover:-translate-y-0.5 duration-200"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Email copied to clipboard' : 'Copy email address'}</span>
                  </button>
                </div>

                {/* Social Profiles */}
                <div className="pt-4 border-t border-slate-100 dark:border-[#21262d] flex items-center gap-3">
                  <span className="text-xs font-mono text-slate-400">Profiles:</span>
                  <a
                    href={personal.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] transition-all hover:-translate-y-0.5 duration-200"
                    aria-label="GitHub Profile"
                    title="GitHub: iyadlahmer25-ux"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={personal.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] transition-all hover:-translate-y-0.5 duration-200"
                    aria-label="LinkedIn Profile"
                    title="LinkedIn: Iyad Lahmer"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={personal.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] transition-all hover:-translate-y-0.5 duration-200"
                    aria-label="Instagram Profile"
                    title="Instagram: @iyad.Lahmer"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="p-6 sm:p-8 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] shadow-sm space-y-4 text-left"
              >
                {status.message && (
                  <div
                    className={`p-3.5 rounded-lg text-xs font-mono animate-fade-in ${
                      status.type === 'success'
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
                        : 'bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-300'
                    }`}
                  >
                    {status.message}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-mono uppercase text-slate-600 dark:text-slate-400 mb-1.5">
                      Your Name <span className="text-emerald-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-mono uppercase text-slate-600 dark:text-slate-400 mb-1.5">
                      Your Email <span className="text-emerald-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. sarah@company.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-mono uppercase text-slate-600 dark:text-slate-400 mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Internship opportunity / Technical chat"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-mono uppercase text-slate-600 dark:text-slate-400 mb-1.5">
                    Message <span className="text-emerald-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Hello, I came across your portfolio and wanted to reach out regarding..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 disabled:opacity-50 transition-all hover:-translate-y-0.5 duration-200"
                >
                  {isSubmitting ? (
                    <span>Sending message...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            </div>

          </div>
        </FadeIn>

      </div>
    </section>
  );
}
