import { ArrowUpRight, ExternalLink, GitBranch, Mail, Terminal } from 'lucide-react';
import { portfolioData } from './data/portfolio';

function Prompt({ cmd }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm mb-3">
      <span className="text-emerald-400 font-semibold">chandramouli@nsut</span>
      <span className="text-slate-500">:</span>
      <span className="text-cyan-400">~/portfolio</span>
      <span className="text-slate-400">$</span>
      <span className="text-amber-300">{cmd}</span>
    </div>
  );
}

export default function App() {
  const { hero, featuredProject, research, skills, education, contact } = portfolioData;

  return (
    <div className="min-h-screen bg-[#070A0F] text-slate-200 selection:bg-emerald-500/30 selection:text-white">
      {/* Terminal Top Bar */}
      <header className="border-b border-slate-800 bg-[#0B1017]/95 sticky top-0 z-20 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-12 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="inline-flex items-center gap-2 text-xs text-emerald-400 hover:text-cyan-300 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-emerald-400"
          >
            <Terminal className="w-4 h-4" aria-hidden="true" />
            <span>bash — ~/portfolio</span>
          </a>
          <nav aria-label="Primary" className="flex items-center gap-3 sm:gap-5 text-xs">
            <a
              href="#ev-charge-hub"
              className="text-slate-400 hover:text-cyan-300 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400"
            >
              ./projects
            </a>
            <a
              href="#research"
              className="text-slate-400 hover:text-violet-300 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-violet-400"
            >
              ./research
            </a>
            <a
              href="#skills"
              className="text-slate-400 hover:text-emerald-300 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-emerald-400"
            >
              ./skills
            </a>
            <a
              href="#contact"
              className="text-slate-400 hover:text-amber-300 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-amber-400"
            >
              ./contact
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
        {/* 1. Hero / whoami */}
        <section
          aria-labelledby="hero-heading"
          className="border border-slate-800 bg-[#0B1017] rounded-md overflow-hidden"
        >
          <div className="px-4 py-2 border-b border-slate-800 bg-[#0F1621] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" aria-hidden="true" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" aria-hidden="true" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" aria-hidden="true" />
              <span className="ml-2 text-[11px] text-slate-400">session: main</span>
            </div>
            <span className="text-[11px] text-emerald-400">[STATUS: AVAILABLE]</span>
          </div>

          <div className="p-5 sm:p-7">
            <Prompt cmd="whoami --verbose" />
            <h1 id="hero-heading" className="text-2xl sm:text-4xl font-bold text-white">
              {hero.name}
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-cyan-300">{hero.headline}</p>
            <p className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
              {hero.summary}
            </p>
            <p className="mt-2.5 text-xs sm:text-sm text-slate-400 leading-relaxed max-w-3xl">
              {hero.intro}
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
                      ? 'inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400'
                      : 'inline-flex items-center gap-2 px-4 py-2 text-xs border border-slate-700 bg-[#070A0F] text-slate-200 hover:border-cyan-400/60 hover:text-cyan-300 transition-colors rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400'
                  }
                >
                  {action.label === 'GitHub' && <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />}
                  <span>{action.label}</span>
                  {action.external && <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Featured Project: EV Charge Hub */}
        <section
          id={featuredProject.id}
          aria-labelledby="ev-heading"
          className="border border-slate-800 bg-[#0B1017] p-5 sm:p-7 rounded-md space-y-6"
        >
          <Prompt cmd="cat projects/ev-charge-hub.md" />

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <div className="text-[11px] text-cyan-400 mb-1">[{featuredProject.tag}]</div>
              <h2 id="ev-heading" className="text-xl sm:text-2xl font-bold text-white">
                {featuredProject.title}
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-300 max-w-2xl">
                {featuredProject.subtitle}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={featuredProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs bg-cyan-500/15 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/25 transition-colors rounded-sm focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400"
              >
                <span>--open-demo</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={featuredProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs bg-[#070A0F] text-slate-200 border border-slate-700 hover:border-emerald-400/50 hover:text-emerald-300 transition-colors rounded-sm focus:outline-none focus-visible:ring-1 focus-visible:ring-emerald-400"
              >
                <span>--git-repo</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {featuredProject.highlights.map((item, idx) => {
              const colors = ['text-cyan-300', 'text-violet-300', 'text-amber-300'];
              return (
                <div key={item.label} className="border border-slate-800 bg-[#070A0F] p-4 rounded-sm">
                  <div className={`text-[11px] ${colors[idx % colors.length]} mb-2`}>
                    # {item.label}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{item.text}</p>
                </div>
              );
            })}
          </div>

          {/* Architecture */}
          <div className="border border-slate-800 bg-[#070A0F] p-4 rounded-sm">
            <div className="text-[11px] text-emerald-400 mb-3"># {featuredProject.architecture.title}</div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {featuredProject.architecture.nodes.map((node, index) => (
                <div key={node.name} className="border border-slate-800 bg-[#0B1017] p-3 rounded-sm">
                  <div className="text-[10px] text-cyan-400">0{index + 1}</div>
                  <div className="text-xs font-semibold text-white mt-0.5">{node.name}</div>
                  <div className="text-[11px] text-slate-400 mt-1">{node.detail}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Engineering Decisions */}
          <div className="space-y-3">
            <div className="text-xs text-emerald-400"># Engineering Decisions</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {featuredProject.engineeringDecisions.map((decision) => (
                <div key={decision.title} className="border border-slate-800 bg-[#070A0F] p-4 rounded-sm">
                  <h3 className="text-xs font-semibold text-amber-300 mb-2">
                    &gt; {decision.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{decision.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Research */}
        <section
          id={research.id}
          aria-labelledby="research-heading"
          className="border border-slate-800 bg-[#0B1017] p-5 sm:p-7 rounded-md space-y-4"
        >
          <Prompt cmd="cat research/isi-kolkata.log" />
          <div>
            <div className="text-[11px] text-violet-400">[{research.tag}]</div>
            <h2 id="research-heading" className="text-lg sm:text-xl font-bold text-white mt-1">
              {research.role} — {research.organization}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">{research.period}</p>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{research.summary}</p>
          <div className="border border-slate-800 bg-[#070A0F] p-4 rounded-sm">
            <div className="text-[11px] text-violet-300 mb-2"># Detection Pipeline</div>
            <div className="text-xs text-slate-200 flex flex-wrap items-center gap-2">
              {research.pipeline.map((step, idx) => (
                <span key={step} className="inline-flex items-center gap-2">
                  <span className="px-2.5 py-1 border border-violet-500/30 bg-[#0B1017] rounded-sm">
                    {step}
                  </span>
                  {idx < research.pipeline.length - 1 && (
                    <span className="text-violet-400">-&gt;</span>
                  )}
                </span>
              ))}
            </div>
          </div>
          <div className="text-xs text-slate-300 pt-2 border-t border-slate-800">
            <span className="text-amber-300">[{research.publication.note}]</span>{' '}
            <span className="text-white font-semibold">&ldquo;{research.publication.title}&rdquo;</span>{' '}
            <span className="text-slate-400">— {research.publication.venue}</span>
          </div>
        </section>

        {/* 4. Skills */}
        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="border border-slate-800 bg-[#0B1017] p-5 sm:p-7 rounded-md space-y-4"
        >
          <Prompt cmd="ls -la skills/" />
          <h2 id="skills-heading" className="text-lg sm:text-xl font-bold text-white">
            Technical Inventory
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {skills.map((group) => (
              <div key={group.category} className="border border-slate-800 bg-[#070A0F] p-4 rounded-sm">
                <div className="text-xs text-cyan-300 mb-2">/{group.category.toLowerCase()}</div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="text-[11px] px-2 py-0.5 bg-[#0B1017] border border-slate-700 text-slate-200 rounded-sm"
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
        <section
          id="education"
          aria-labelledby="education-heading"
          className="border border-slate-800 bg-[#0B1017] p-5 sm:p-7 rounded-md space-y-3"
        >
          <Prompt cmd="cat education.txt" />
          <h2 id="education-heading" className="text-lg sm:text-xl font-bold text-white">
            {education.degree}
          </h2>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-300">{education.institution}</span>
            <div className="flex items-center gap-3">
              <span className="text-emerald-400">CGPA: {education.cgpa}</span>
              <span className="text-slate-400">{education.period}</span>
            </div>
          </div>
        </section>

        {/* 6. Contact Me */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="border border-emerald-500/30 bg-[#0B1017] p-5 sm:p-7 rounded-md space-y-4"
        >
          <Prompt cmd="./contact.sh" />
          <h2 id="contact-heading" className="text-lg sm:text-xl font-bold text-white">
            Contact Me
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
            Open to full-stack engineering roles and software internships. Reach out via email or
            connect on GitHub, LinkedIn, or LeetCode.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-slate-800">
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-emerald-500 text-slate-950 font-semibold text-xs hover:bg-emerald-400 transition-colors w-fit focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{contact.email}</span>
            </a>
            <div className="flex flex-wrap gap-4 text-xs">
              {contact.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-cyan-300 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800 py-5 mt-6">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
          <span>chandramouli@nsut:~/portfolio</span>
          <span>exit code 0</span>
        </div>
      </footer>
    </div>
  );
}
