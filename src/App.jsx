import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  GitBranch,
  GraduationCap,
  Layers,
  Mail,
  Send,
  Sparkles,
} from 'lucide-react';
import { portfolioData } from './data/portfolio';

export default function App() {
  const { hero, featuredProject, research, skills, education, contact } = portfolioData;

  return (
    <div className="min-h-screen bg-[#090B10] text-[#F1F5F9]">
      {/* Topbar */}
      <header className="border-b border-[#1E293B] bg-[#090B10]/90 sticky top-0 z-20 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="font-mono-label text-xs tracking-wider text-emerald-400 hover:text-cyan-300 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-emerald-400"
          >
            CJ // PORTFOLIO
          </a>
          <nav aria-label="Primary" className="flex items-center gap-4 sm:gap-6">
            <a
              href="#ev-charge-hub"
              className="font-mono-label text-xs text-slate-400 hover:text-cyan-300 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400"
            >
              PROJECTS
            </a>
            <a
              href="#research"
              className="font-mono-label text-xs text-slate-400 hover:text-violet-300 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-violet-400"
            >
              RESEARCH
            </a>
            <a
              href="#skills"
              className="font-mono-label text-xs text-slate-400 hover:text-emerald-300 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-emerald-400"
            >
              SKILLS
            </a>
            <a
              href="#contact"
              className="font-mono-label text-xs text-slate-400 hover:text-amber-300 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-amber-400"
            >
              CONTACT
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-16">
        {/* 1. Hero */}
        <section
          aria-labelledby="hero-heading"
          className="border border-emerald-500/25 bg-gradient-to-br from-[#0F172A] via-[#111827] to-[#0B1320] p-6 sm:p-9 rounded-lg shadow-lg shadow-emerald-950/20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 mb-5">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
            <span className="font-mono-label text-[11px] uppercase tracking-widest text-emerald-300">
              AVAILABLE FOR FULL-STACK ROLES
            </span>
          </div>

          <h1
            id="hero-heading"
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white"
          >
            {hero.name}
          </h1>
          <p className="mt-2.5 text-lg sm:text-xl font-medium text-cyan-300">{hero.headline}</p>
          <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            {hero.summary}
          </p>
          <p className="mt-3 text-sm sm:text-base text-slate-400 max-w-3xl leading-relaxed">
            {hero.intro}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {hero.actions.map((action) => (
              <a
                key={action.label}
                href={action.href}
                target={action.external ? '_blank' : undefined}
                rel={action.external ? 'noopener noreferrer' : undefined}
                className={
                  action.primary
                    ? 'inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400'
                    : 'inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-slate-700 bg-slate-900/80 text-slate-100 hover:border-cyan-400/60 hover:text-cyan-300 transition-colors rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400'
                }
              >
                {action.label === 'GitHub' && <GitBranch className="w-4 h-4" aria-hidden="true" />}
                <span>{action.label}</span>
                {action.external && <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />}
              </a>
            ))}
          </div>
        </section>

        {/* 2. Featured Project: EV Charge Hub */}
        <section id={featuredProject.id} aria-labelledby="ev-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="font-mono-label text-[11px] uppercase tracking-widest text-cyan-400">
                {featuredProject.tag}
              </span>
              <h2 id="ev-heading" className="mt-1 text-2xl sm:text-3xl font-bold text-white">
                {featuredProject.title}
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-slate-300 max-w-2xl">
                {featuredProject.subtitle}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={featuredProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono-label uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/25 transition-colors rounded-md focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={featuredProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono-label uppercase tracking-wider bg-slate-900 text-slate-200 border border-slate-700 hover:border-emerald-400/50 hover:text-emerald-300 transition-colors rounded-md focus:outline-none focus-visible:ring-1 focus-visible:ring-emerald-400"
              >
                <span>Source Code</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Core Capabilities */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {featuredProject.highlights.map((item, idx) => {
              const accents = [
                'border-cyan-500/30 text-cyan-300',
                'border-violet-500/30 text-violet-300',
                'border-amber-500/30 text-amber-300',
              ];
              const accent = accents[idx % accents.length];
              return (
                <div
                  key={item.label}
                  className={`border ${accent.split(' ')[0]} bg-[#0F172A]/80 p-5 rounded-md`}
                >
                  <div className={`font-mono-label text-[11px] uppercase tracking-wider ${accent.split(' ')[1]} mb-2`}>
                    {item.label}
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.text}</p>
                </div>
              );
            })}
          </div>

          {/* Architecture Diagram */}
          <div className="border border-slate-800 bg-[#0F172A]/70 p-5 rounded-md">
            <div className="flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-wider text-emerald-300 mb-4">
              <Layers className="w-4 h-4" aria-hidden="true" />
              <span>{featuredProject.architecture.title}</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {featuredProject.architecture.nodes.map((node, index) => (
                <div
                  key={node.name}
                  className="border border-slate-800 bg-[#090B10] p-3.5 rounded-md flex flex-col justify-between hover:border-cyan-500/40 transition-colors"
                >
                  <span className="font-mono-label text-[10px] text-cyan-400 mb-1">
                    0{index + 1}
                  </span>
                  <div className="text-sm font-semibold text-white">{node.name}</div>
                  <div className="mt-1 text-xs text-slate-400">{node.detail}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Engineering Decisions */}
          <div className="space-y-3">
            <h3 className="font-mono-label text-xs uppercase tracking-wider text-emerald-300 flex items-center gap-2">
              <Code2 className="w-4 h-4" aria-hidden="true" />
              <span>Engineering Decisions</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {featuredProject.engineeringDecisions.map((decision) => (
                <div
                  key={decision.title}
                  className="border border-slate-800 bg-[#0F172A]/70 p-5 rounded-md"
                >
                  <h4 className="text-sm font-semibold text-white mb-2">{decision.title}</h4>
                  <p className="text-sm text-slate-300 leading-relaxed">{decision.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Research: Computer Vision */}
        <section id={research.id} aria-labelledby="research-heading" className="space-y-5">
          <div className="border-b border-slate-800 pb-3">
            <span className="font-mono-label text-[11px] uppercase tracking-widest text-violet-400">
              {research.tag}
            </span>
            <h2 id="research-heading" className="mt-1 text-2xl font-bold text-white">
              {research.role} — {research.organization}
            </h2>
            <p className="font-mono-label text-xs text-slate-400 mt-1">{research.period}</p>
          </div>

          <div className="border border-violet-500/25 bg-[#0F172A]/80 p-6 rounded-md space-y-5">
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{research.summary}</p>

            {/* Pipeline Flow Diagram */}
            <div>
              <div className="font-mono-label text-[11px] uppercase tracking-wider text-violet-300 mb-3 flex items-center gap-2">
                <Cpu className="w-4 h-4" aria-hidden="true" />
                <span>Detection Pipeline</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {research.pipeline.map((step, idx) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="font-mono-label text-xs px-3 py-1.5 bg-[#090B10] border border-violet-500/30 text-slate-100 rounded-md">
                      {step}
                    </span>
                    {idx < research.pipeline.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-violet-400" aria-hidden="true" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Publication */}
            <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-mono-label text-[11px] uppercase tracking-wider text-amber-300 mr-2">
                  {research.publication.note}
                </span>
                <span className="text-sm font-semibold text-white">
                  &ldquo;{research.publication.title}&rdquo;
                </span>
                <span className="text-sm text-slate-400"> — {research.publication.venue}</span>
              </div>
              {research.publication.url && (
                <a
                  href={research.publication.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-label text-xs text-violet-300 hover:underline inline-flex items-center gap-1"
                >
                  <span>IEEE Xplore</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </section>

        {/* 4. Skills */}
        <section id="skills" aria-labelledby="skills-heading" className="space-y-4">
          <div className="border-b border-slate-800 pb-3">
            <span className="font-mono-label text-[11px] uppercase tracking-widest text-emerald-400">
              TECHNICAL INVENTORY
            </span>
            <h2 id="skills-heading" className="mt-1 text-2xl font-bold text-white flex items-center gap-2">
              <Database className="w-5 h-5 text-emerald-400" aria-hidden="true" />
              <span>Skills</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {skills.map((group) => (
              <div
                key={group.category}
                className="border border-slate-800 bg-[#0F172A]/70 p-4 rounded-md"
              >
                <div className="font-mono-label text-[11px] uppercase tracking-wider text-cyan-300 mb-2.5">
                  {group.category}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs px-2.5 py-1 bg-[#090B10] border border-slate-700/80 text-slate-200 rounded-md"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Education */}
        <section id="education" aria-labelledby="education-heading" className="space-y-4">
          <div className="border-b border-slate-800 pb-3">
            <span className="font-mono-label text-[11px] uppercase tracking-widest text-amber-400">
              ACADEMIC
            </span>
            <h2 id="education-heading" className="mt-1 text-2xl font-bold text-white">
              Education
            </h2>
          </div>
          <div className="border border-slate-800 bg-[#0F172A]/70 p-5 rounded-md flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-start gap-3">
              <GraduationCap className="w-5 h-5 text-amber-400 mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <div className="text-base font-semibold text-white">{education.degree}</div>
                <div className="text-sm text-slate-400">{education.institution}</div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono-label text-xs px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                CGPA: {education.cgpa}
              </span>
              <span className="font-mono-label text-xs text-slate-400">{education.period}</span>
            </div>
          </div>
        </section>

        {/* 6. Contact Me */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="border border-cyan-500/25 bg-gradient-to-br from-[#0F172A] to-[#0B1320] p-6 sm:p-8 rounded-lg space-y-5"
        >
          <div>
            <span className="font-mono-label text-[11px] uppercase tracking-widest text-cyan-400 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>GET IN TOUCH</span>
            </span>
            <h2 id="contact-heading" className="mt-1 text-2xl font-bold text-white">
              Contact Me
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl">
              Open to full-stack engineering roles and software internships. Feel free to reach out
              via email or connect on GitHub, LinkedIn, or LeetCode.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-slate-800">
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-emerald-500 text-slate-950 font-semibold text-sm hover:bg-emerald-400 transition-colors w-fit focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{contact.email}</span>
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <div className="flex flex-wrap gap-4">
              {contact.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono-label text-xs uppercase tracking-wider text-slate-300 hover:text-cyan-300 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800 py-6 mt-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <span className="font-mono-label">CHANDRAMOULI JOARDER</span>
          <span className="font-mono-label">REACT + VITE + TAILWIND CSS</span>
        </div>
      </footer>
    </div>
  );
}
