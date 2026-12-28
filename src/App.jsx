import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  ExternalLink,
  GitBranch,
  GraduationCap,
  Mail,
} from 'lucide-react';
import { portfolioData } from './data/portfolio';

export default function App() {
  const { hero, featuredProject, research, hardware, skills, education, contact } = portfolioData;

  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#EAECEF]">
      {/* Topbar */}
      <header className="border-b border-[#22262E] bg-[#0B0D10]/95 sticky top-0 z-20 backdrop-blur-xs">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-12 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="font-mono-label text-xs tracking-wider text-[#EAECEF] hover:text-[#3FA66A] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#3FA66A]"
          >
            CJ // PORTFOLIO
          </a>
          <nav aria-label="Primary" className="flex items-center gap-4 sm:gap-6">
            <a
              href="#ev-charge-hub"
              className="font-mono-label text-xs text-[#9AA1AC] hover:text-[#EAECEF] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#3FA66A]"
            >
              PROJECTS
            </a>
            <a
              href="#research"
              className="font-mono-label text-xs text-[#9AA1AC] hover:text-[#EAECEF] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#3FA66A]"
            >
              RESEARCH
            </a>
            <a
              href="#skills"
              className="font-mono-label text-xs text-[#9AA1AC] hover:text-[#EAECEF] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#3FA66A]"
            >
              SKILLS
            </a>
            <a
              href="#contact"
              className="font-mono-label text-xs text-[#9AA1AC] hover:text-[#EAECEF] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#3FA66A]"
            >
              CONTACT
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-14">
        {/* 1. Hero */}
        <section aria-labelledby="hero-heading" className="border border-[#22262E] bg-[#12151B] p-6 sm:p-8 rounded-sm">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-block w-2 h-2 rounded-full bg-[#3FA66A]" aria-hidden="true" />
            <span className="font-mono-label text-[11px] uppercase tracking-widest text-[#3FA66A]">
              AVAILABLE FOR FULL-STACK ROLES
            </span>
          </div>

          <h1 id="hero-heading" className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#EAECEF]">
            {hero.name}
          </h1>
          <p className="mt-2 text-base sm:text-lg font-medium text-[#EAECEF]/90">{hero.headline}</p>
          <p className="mt-3 text-sm sm:text-base text-[#9AA1AC] max-w-2xl leading-relaxed">
            {hero.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {hero.actions.map((action) => (
              <a
                key={action.label}
                href={action.href}
                target={action.external ? '_blank' : undefined}
                rel={action.external ? 'noopener noreferrer' : undefined}
                className={
                  action.primary
                    ? 'inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-[#3FA66A] text-[#0B0D10] hover:bg-[#49B877] transition-colors rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3FA66A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12151B]'
                    : 'inline-flex items-center gap-2 px-4 py-2 text-sm font-medium border border-[#22262E] bg-[#0B0D10] text-[#EAECEF] hover:border-[#3FA66A]/60 hover:text-[#3FA66A] transition-colors rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3FA66A]'
                }
              >
                {action.label === 'GitHub' && <GitBranch className="w-4 h-4" aria-hidden="true" />}
                {action.label === 'Email' && <Mail className="w-4 h-4" aria-hidden="true" />}
                <span>{action.label}</span>
                {action.external && <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />}
              </a>
            ))}
          </div>
        </section>

        {/* 2. Featured Project: EV Charge Hub */}
        <section id={featuredProject.id} aria-labelledby="ev-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#22262E] pb-4">
            <div>
              <span className="font-mono-label text-[11px] uppercase tracking-widest text-[#3FA66A]">
                {featuredProject.tag}
              </span>
              <h2 id="ev-heading" className="mt-1 text-xl sm:text-2xl font-semibold text-[#EAECEF]">
                {featuredProject.title}
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-[#9AA1AC] max-w-2xl">
                {featuredProject.subtitle}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={featuredProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono-label uppercase tracking-wider bg-[#3FA66A]/15 text-[#3FA66A] border border-[#3FA66A]/40 hover:bg-[#3FA66A]/25 transition-colors rounded-sm focus:outline-none focus-visible:ring-1 focus-visible:ring-[#3FA66A]"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={featuredProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono-label uppercase tracking-wider bg-[#12151B] text-[#EAECEF] border border-[#22262E] hover:border-[#EAECEF]/40 transition-colors rounded-sm focus:outline-none focus-visible:ring-1 focus-visible:ring-[#3FA66A]"
              >
                <span>Source Code</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Core Capabilities */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {featuredProject.highlights.map((item) => (
              <div
                key={item.label}
                className="border border-[#22262E] bg-[#12151B] p-4 rounded-sm"
              >
                <div className="font-mono-label text-[11px] uppercase tracking-wider text-[#E8A33D] mb-2">
                  {item.label}
                </div>
                <p className="text-sm text-[#9AA1AC] leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>

          {/* Architecture Diagram */}
          <div className="border border-[#22262E] bg-[#12151B] p-5 rounded-sm">
            <div className="font-mono-label text-[11px] uppercase tracking-wider text-[#9AA1AC] mb-4">
              {featuredProject.architecture.title}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {featuredProject.architecture.nodes.map((node, index) => (
                <div
                  key={node.name}
                  className="relative border border-[#22262E] bg-[#0B0D10] p-3 rounded-sm flex flex-col justify-between"
                >
                  <span className="font-mono-label text-[10px] text-[#3FA66A] mb-1">
                    0{index + 1}
                  </span>
                  <div className="text-sm font-medium text-[#EAECEF]">{node.name}</div>
                  <div className="mt-1 text-xs text-[#9AA1AC]">{node.detail}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Engineering Decisions */}
          <div className="space-y-3">
            <h3 className="font-mono-label text-xs uppercase tracking-wider text-[#EAECEF]">
              Engineering Decisions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {featuredProject.engineeringDecisions.map((decision) => (
                <div
                  key={decision.title}
                  className="border border-[#22262E] bg-[#12151B] p-4 rounded-sm"
                >
                  <h4 className="text-sm font-semibold text-[#EAECEF] mb-2">{decision.title}</h4>
                  <p className="text-sm text-[#9AA1AC] leading-relaxed">{decision.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Research: Computer Vision */}
        <section id={research.id} aria-labelledby="research-heading" className="space-y-5">
          <div className="border-b border-[#22262E] pb-3">
            <span className="font-mono-label text-[11px] uppercase tracking-widest text-[#3FA66A]">
              {research.tag}
            </span>
            <h2 id="research-heading" className="mt-1 text-xl font-semibold text-[#EAECEF]">
              {research.role} — {research.organization}
            </h2>
            <p className="font-mono-label text-xs text-[#9AA1AC] mt-1">{research.period}</p>
          </div>

          <div className="border border-[#22262E] bg-[#12151B] p-5 rounded-sm space-y-5">
            <p className="text-sm sm:text-base text-[#9AA1AC] leading-relaxed">{research.summary}</p>

            {/* Pipeline Flow Diagram */}
            <div>
              <div className="font-mono-label text-[11px] uppercase tracking-wider text-[#9AA1AC] mb-3">
                Detection Pipeline
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {research.pipeline.map((step, idx) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="font-mono-label text-xs px-3 py-1.5 bg-[#0B0D10] border border-[#22262E] text-[#EAECEF] rounded-sm">
                      {step}
                    </span>
                    {idx < research.pipeline.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-[#3FA66A]" aria-hidden="true" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Publication */}
            <div className="pt-3 border-t border-[#22262E] flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-mono-label text-[11px] uppercase tracking-wider text-[#E8A33D] mr-2">
                  {research.publication.note}
                </span>
                <span className="text-sm font-medium text-[#EAECEF]">
                  &ldquo;{research.publication.title}&rdquo;
                </span>
                <span className="text-sm text-[#9AA1AC]"> — {research.publication.venue}</span>
              </div>
              {research.publication.url && (
                <a
                  href={research.publication.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-label text-xs text-[#3FA66A] hover:underline inline-flex items-center gap-1"
                >
                  <span>IEEE Xplore</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </section>

        {/* 4. Hardware & EV Background */}
        <section id={hardware.id} aria-labelledby="hardware-heading" className="space-y-4">
          <div className="border-b border-[#22262E] pb-3">
            <span className="font-mono-label text-[11px] uppercase tracking-widest text-[#3FA66A]">
              {hardware.tag}
            </span>
            <h2 id="hardware-heading" className="mt-1 text-xl font-semibold text-[#EAECEF] flex items-center gap-2">
              <Cpu className="w-5 h-5 text-[#3FA66A]" aria-hidden="true" />
              <span>{hardware.institution}</span>
            </h2>
          </div>
          <p className="border border-[#22262E] bg-[#12151B] p-5 rounded-sm text-sm sm:text-base text-[#9AA1AC] leading-relaxed">
            {hardware.summary}
          </p>
        </section>

        {/* 5. Skills */}
        <section id="skills" aria-labelledby="skills-heading" className="space-y-4">
          <div className="border-b border-[#22262E] pb-3">
            <span className="font-mono-label text-[11px] uppercase tracking-widest text-[#3FA66A]">
              TECHNICAL INVENTORY
            </span>
            <h2 id="skills-heading" className="mt-1 text-xl font-semibold text-[#EAECEF]">
              Skills
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {skills.map((group) => (
              <div
                key={group.category}
                className="border border-[#22262E] bg-[#12151B] p-4 rounded-sm"
              >
                <div className="font-mono-label text-[11px] uppercase tracking-wider text-[#9AA1AC] mb-2.5">
                  {group.category}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs px-2.5 py-1 bg-[#0B0D10] border border-[#22262E] text-[#EAECEF] rounded-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Education */}
        <section id="education" aria-labelledby="education-heading" className="space-y-4">
          <div className="border-b border-[#22262E] pb-3">
            <span className="font-mono-label text-[11px] uppercase tracking-widest text-[#3FA66A]">
              ACADEMIC
            </span>
            <h2 id="education-heading" className="mt-1 text-xl font-semibold text-[#EAECEF]">
              Education
            </h2>
          </div>
          <div className="border border-[#22262E] bg-[#12151B] p-5 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-start gap-3">
              <GraduationCap className="w-5 h-5 text-[#3FA66A] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <div className="text-base font-medium text-[#EAECEF]">{education.degree}</div>
                <div className="text-sm text-[#9AA1AC]">{education.institution}</div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono-label text-xs text-[#3FA66A]">CGPA: {education.cgpa}</span>
              <span className="font-mono-label text-xs text-[#9AA1AC]">{education.period}</span>
            </div>
          </div>
        </section>

        {/* 7. Contact */}
        <section id="contact" aria-labelledby="contact-heading" className="space-y-4">
          <div className="border-b border-[#22262E] pb-3">
            <span className="font-mono-label text-[11px] uppercase tracking-widest text-[#3FA66A]">
              CHANNELS
            </span>
            <h2 id="contact-heading" className="mt-1 text-xl font-semibold text-[#EAECEF]">
              Contact
            </h2>
          </div>
          <div className="border border-[#22262E] bg-[#12151B] p-5 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 text-sm sm:text-base text-[#EAECEF] hover:text-[#3FA66A] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#3FA66A]"
            >
              <Mail className="w-4 h-4 text-[#3FA66A]" aria-hidden="true" />
              <span>{contact.email}</span>
            </a>
            <div className="flex flex-wrap gap-4">
              {contact.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono-label text-xs uppercase tracking-wider text-[#9AA1AC] hover:text-[#EAECEF] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#3FA66A]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#22262E] py-6 mt-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#9AA1AC]">
          <span className="font-mono-label">CHANDRAMOULI JOARDER</span>
          <span className="font-mono-label">REACT + VITE + TAILWIND CSS</span>
        </div>
      </footer>
    </div>
  );
}
