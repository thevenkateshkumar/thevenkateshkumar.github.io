import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Mail,
  Send,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EXPERIENCE_ITEMS,
  INQUIRY_TOPICS,
  KEY_PROJECTS,
  PORTFOLIO_PROFILE,
  SKILL_DOMAINS,
  type SkillCategoryId,
} from '../data/portfolioData';

interface PortfolioSectionsProps {
  onSelectProject: (id: string) => void;
  selectedTopic: string;
  onSelectTopic: (topic: string) => void;
}

type SkillFilter = 'all' | SkillCategoryId;

export function PortfolioSections({
  onSelectProject,
  selectedTopic,
  onSelectTopic,
}: PortfolioSectionsProps) {
  const [skillFilter, setSkillFilter] = useState<SkillFilter>('all');
  const [portraitError, setPortraitError] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Contact form state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [formStatus, setFormStatus] = useState<string | null>(null);

  const visibleDomains =
    skillFilter === 'all'
      ? SKILL_DOMAINS
      : SKILL_DOMAINS.filter((d) => d.id === skillFilter);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);
    setFormStatus(null);

    if (!senderName.trim()) {
      setFormError('Please enter your name.');
      return;
    }
    if (!senderEmail.trim() || !senderEmail.includes('@')) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setFormError('Please include a brief message (at least 10 characters).');
      return;
    }

    const subject = `[theVenkatesh] ${selectedTopic} — ${senderName.trim()}`;
    const body = `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\nTopic: ${selectedTopic}\n\n${message.trim()}`;
    const mailtoHref = `mailto:${PORTFOLIO_PROFILE.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    const link = document.createElement('a');
    link.href = mailtoHref;
    link.click();

    setFormStatus(
      `Draft prepared for ${PORTFOLIO_PROFILE.email}. You can also copy the email address above.`,
    );
  };

  return (
    <main className="relative z-10 bg-[#02040A]/52">
      {/* ================= 01. ABOUT ================= */}
      <section
        id="about"
        className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-24 border-t border-white/10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#050505] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
              {!portraitError ? (
                <img
                  src={PORTFOLIO_PROFILE.portraitUrl}
                  alt={`Monochrome portrait and signature of ${PORTFOLIO_PROFILE.name}`}
                  onError={() => setPortraitError(true)}
                  className="block w-full h-auto object-contain"
                />
              ) : (
                <div className="flex aspect-[3/2] w-full flex-col items-center justify-center bg-[#0C1018]/88 px-6 text-center">
                  <span className="font-display text-5xl font-bold tracking-tight text-white">
                    VK
                  </span>
                  <span className="mt-2 font-mono text-xs text-[#94A3B8]">
                    {PORTFOLIO_PROFILE.name}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="font-mono text-xs text-[#E11D48]">01. Profile</p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold tracking-tight text-white">
              About Me
            </h2>
            <div className="mt-5 space-y-4 text-[15px] sm:text-base leading-[1.7] text-[#CBD5E1] max-w-[66ch]">
              {PORTFOLIO_PROFILE.aboutParagraphs.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>

            <dl className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 border-t border-white/10 pt-5 text-sm">
              <div>
                <dt className="font-mono text-[11px] text-[#94A3B8]">Education</dt>
                <dd className="mt-1 text-[#E2E8F0] leading-snug">
                  {PORTFOLIO_PROFILE.education}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-[#94A3B8]">Availability</dt>
                <dd className="mt-1 text-[#E2E8F0]">{PORTFOLIO_PROFILE.availability}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-[#94A3B8]">Languages</dt>
                <dd className="mt-1 text-[#E2E8F0]">{PORTFOLIO_PROFILE.languages}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-[#94A3B8]">Active Tenure</dt>
                <dd className="mt-1 text-[#E2E8F0]">{PORTFOLIO_PROFILE.totalExperience}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Full-width 4-column verified metrics strip directly below split */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-b border-white/10 py-8">
          {PORTFOLIO_PROFILE.stats.map((stat) => (
            <div key={stat.label} className="sm:px-2">
              <p className="font-mono text-3xl sm:text-4xl font-semibold tabular-nums text-white">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm text-[#94A3B8]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= 02. KEY PROJECTS ================= */}
      <section
        id="projects"
        className="border-t border-white/10 bg-[#050810]/64 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-[#E11D48]">02. Selected Work</p>
              <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold tracking-tight text-white">
                Key Projects
              </h2>
            </div>
            <a
              href={PORTFOLIO_PROFILE.featuredDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#CBD5E1] hover:text-white underline-offset-4 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E11D48]"
            >
              <span>MedShield-CIS Live Demo</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {KEY_PROJECTS.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0C1018]/86 p-6 sm:p-7 transition-colors hover:border-[#E11D48]/55"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#94A3B8]">
                    <span>{project.index}. Project</span>
                    {project.metricLabel && (
                      <span className="text-[#E11D48]">{project.metricLabel}</span>
                    )}
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-white">
                    {project.name}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] text-[#94A3B8]">
                    {project.stack}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project.id)}
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-white transition-colors hover:text-[#E11D48] focus-visible:outline-2 focus-visible:outline-[#E11D48]"
                  >
                    <span>View details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[#E11D48] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 03. WORK EXPERIENCE ================= */}
      <section
        id="experience"
        className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-24 border-t border-white/10"
      >
        <p className="font-mono text-xs text-[#E11D48]">03. Career</p>
        <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold tracking-tight text-white">
          Work Experience
        </h2>

        <div className="mt-10 divide-y divide-white/10 border-t border-b border-white/10">
          {EXPERIENCE_ITEMS.map((item, index) => (
            <article
              key={item.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 py-9 sm:py-10"
            >
              <div className="md:col-span-4">
                <p className="font-mono text-xs tabular-nums text-[#E11D48]">
                  0{index + 1} · {item.years}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                  {item.company}
                </h3>
                <p className="mt-1 text-sm text-[#94A3B8]">{item.duration}</p>
              </div>

              <div className="md:col-span-8">
                <h4 className="font-display text-lg font-semibold text-[#F1F5F9]">
                  {item.designation}
                </h4>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#CBD5E1] max-w-[65ch]">
                  {item.summary}
                </p>
                <ul className="mt-5 space-y-2 text-sm text-[#CBD5E1]">
                  {item.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-[#E11D48] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ================= 04. CERTIFICATIONS (TOP 5 FINALIZED) ================= */}
      <section
        id="certifications"
        className="border-t border-white/10 bg-[#050810]/64 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-[#E11D48]">04. Credentials</p>
              <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold tracking-tight text-white">
                Certifications
              </h2>
            </div>
            <a
              href={PORTFOLIO_PROFILE.credlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#CBD5E1] hover:text-white underline-offset-4 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E11D48]"
            >
              <span>Verify badges on Credly</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
            {CERTIFICATIONS.map((cert, idx) => (
              <div
                key={cert.id}
                className={`group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0C1018]/86 p-6 transition-colors hover:border-[#E11D48]/50 lg:col-span-2 ${
                  idx === 3 ? 'lg:col-start-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-xs text-[#94A3B8]">
                    <span>{cert.index}</span>
                    <span className="text-[#E11D48]">{cert.track}</span>
                  </div>

                  <div className="mt-4 flex h-[124px] w-full items-center justify-center rounded-xl bg-white/[0.025] px-4 py-3">
                    <img
                      src={cert.badgeUrl}
                      alt={`${cert.name} badge`}
                      className={`w-auto max-w-full ${cert.badgeScaleClass ?? 'max-h-[110px]'} object-contain drop-shadow-[0_10px_22px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-[1.04]`}
                    />
                  </div>

                  <h3 className="mt-5 text-center font-display text-[17px] font-semibold leading-snug text-white">
                    {cert.name}
                  </h3>
                </div>
                <p className="mt-5 border-t border-white/8 pt-3.5 text-center font-mono text-xs text-[#94A3B8]">
                  Issued by {cert.issuer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 05. CORE TECHNICAL SKILLS ================= */}
      <section
        id="skills"
        className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-24 border-t border-white/10"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs text-[#E11D48]">05. Stack</p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold tracking-tight text-white">
              Core Technical Skills
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter skill categories"
            className="flex flex-wrap items-center gap-1.5 rounded-lg border border-white/10 bg-[#0C1018]/86 p-1"
          >
            <button
              type="button"
              onClick={() => setSkillFilter('all')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E11D48] ${
                skillFilter === 'all'
                  ? 'bg-[#E11D48] text-white'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              All
            </button>
            {SKILL_DOMAINS.map((domain) => (
              <button
                key={domain.id}
                type="button"
                onClick={() => setSkillFilter(domain.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E11D48] ${
                  skillFilter === domain.id
                    ? 'bg-[#E11D48] text-white'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {domain.shortLabel}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`mt-10 grid grid-cols-1 gap-6 ${
            visibleDomains.length === 1 ? 'md:grid-cols-1 max-w-2xl' : 'md:grid-cols-2'
          }`}
        >
          {visibleDomains.map((domain) => (
            <div
              key={domain.id}
              className="rounded-2xl border border-white/10 bg-[#0C1018]/86 p-6 sm:p-7"
            >
              <h3 className="font-display text-xl font-semibold text-white">
                {domain.index}. {domain.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                {domain.summary}
              </p>
              <ul className="mt-5 divide-y divide-white/8 border-t border-white/8">
                {domain.skills.map((skill) => (
                  <li key={skill} className="py-2.5 text-sm text-[#E2E8F0]">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ================= 06. CONTACT ================= */}
      <section
        id="contact"
        className="border-t border-white/10 bg-[#050810]/68 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-[#E11D48]">06. Contact</p>
              <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold tracking-tight text-white">
                Get in Touch
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#CBD5E1]">
                {PORTFOLIO_PROFILE.availability}. Reach out for Microsoft 365
                security consulting, endpoint defense, or full-time cloud security
                opportunities.
              </p>

              <div className="mt-7 space-y-3">
                {/* Email + Copy */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0C1018]/88 p-4">
                  <a
                    href={`mailto:${PORTFOLIO_PROFILE.email}`}
                    className="flex items-center gap-3 min-w-0 group focus-visible:outline-2 focus-visible:outline-[#E11D48]"
                  >
                    <Mail className="h-4 w-4 text-[#E11D48] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-[#94A3B8]">Email</p>
                      <p className="text-sm font-medium text-white group-hover:text-[#E11D48] transition-colors truncate">
                        {PORTFOLIO_PROFILE.email}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 px-2.5 py-1.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:bg-white/8 hover:text-white shrink-0 focus-visible:outline-2 focus-visible:outline-[#E11D48]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#E11D48]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Social & Publications Row */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <a
                    href={PORTFOLIO_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0C1018]/88 px-4 py-3 text-sm font-medium text-white transition-colors hover:border-white/25"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
                  </a>
                  <a
                    href={PORTFOLIO_PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0C1018]/88 px-4 py-3 text-sm font-medium text-white transition-colors hover:border-white/25"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
                  </a>
                  <a
                    href={PORTFOLIO_PROFILE.credlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0C1018]/88 px-4 py-3 text-sm font-medium text-white transition-colors hover:border-white/25"
                  >
                    <span>Credly</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
                  </a>
                  <a
                    href={PORTFOLIO_PROFILE.mediumUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0C1018]/88 px-4 py-3 text-sm font-medium text-white transition-colors hover:border-white/25"
                  >
                    <span>Medium</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-white/10 bg-[#0C1018]/88 p-6 sm:p-8"
              >
                <h3 className="font-display text-xl font-semibold text-white">
                  Send a Message
                </h3>
                <p className="mt-1 text-sm text-[#94A3B8]">
                  Composes a ready-to-send email draft straight to{' '}
                  {PORTFOLIO_PROFILE.email}.
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-xs font-medium text-[#CBD5E1]">Name</span>
                    <input
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#02040A] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748B] focus:border-[#E11D48] focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium text-[#CBD5E1]">Email</span>
                    <input
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#02040A] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748B] focus:border-[#E11D48] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="mt-4 block">
                  <span className="text-xs font-medium text-[#CBD5E1]">Topic</span>
                  <select
                    value={selectedTopic}
                    onChange={(e) => onSelectTopic(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#02040A] px-3.5 py-2.5 text-sm text-white focus:border-[#E11D48] focus:outline-none"
                  >
                    {INQUIRY_TOPICS.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="mt-4 block">
                  <span className="text-xs font-medium text-[#CBD5E1]">Message</span>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a quick overview of the project, M365 environment, or role…"
                    className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#02040A] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748B] focus:border-[#E11D48] focus:outline-none resize-y"
                  />
                </label>

                {formError && (
                  <p role="alert" className="mt-3 text-xs font-medium text-[#FB7185]">
                    {formError}
                  </p>
                )}

                {formStatus && (
                  <p role="status" className="mt-3 text-xs font-medium text-[#CBD5E1]">
                    {formStatus}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-[#E11D48] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#BE123C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Prepare Email Draft</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
