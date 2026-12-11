import { useEffect, useRef, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  FileDown,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Sparkles,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { PORTFOLIO } from './data/portfolio.js';
import { TechIcon } from './components/TechIcon.jsx';

function GithubIcon({ size = 15 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ size = 15 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

const REVEAL_PROPS = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.45, ease: 'easeOut' },
};

function getInitialTheme() {
  try {
    const saved = window.localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage access errors in restricted contexts.
  }
  return 'dark';
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.setAttribute('data-theme', 'light');
    } else {
      root.removeAttribute('data-theme');
    }
    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage access errors in restricted contexts.
    }
  }, [theme]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const onPointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const closeMenu = () => setMenuOpen(false);

  const { brand, hero, links, quickFacts, about, skills, projects, experience, education, contact } =
    PORTFOLIO;

  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell" id="top">
        <header className="header" ref={headerRef}>
          <a href="#top" className="brand" onClick={closeMenu}>
            <span className="brand-mark">
              {brand.avatarUrl ? (
                <img src={brand.avatarUrl} alt="" className="brand-avatar" />
              ) : (
                brand.initials
              )}
            </span>
            <span>
              {brand.name}
              <span className="brand-dot">.</span>
            </span>
          </a>

          <nav
            className={`nav ${menuOpen ? 'nav-open' : ''}`}
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <a href="#contact" className="button button-small header-cta">
              Let&apos;s Talk
            </a>

            <button
              type="button"
              className="icon-btn menu-toggle"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </header>

        <main>
          <section className="section-wrap hero">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <span className="eyebrow">
                <span className="status-dot" aria-hidden="true" />
                {brand.availability}
              </span>

              <h1>
                {hero.headlinePrefix}
                <span className="gradient-text">{hero.headlineAccent}</span>
                {hero.headlineSuffix}
              </h1>

              <p className="hero-lead">
                {hero.leadPrefix}
                <strong>{hero.leadHighlight}</strong>
                {hero.leadSuffix}
              </p>

              <div className="hero-actions">
                <a href={hero.primaryCta.href} className="button">
                  {hero.primaryCta.label}
                  <ArrowRight size={15} />
                </a>
                {links.cvUrl && (
                  <a
                    href={links.cvUrl}
                    download={links.cvDownloadName}
                    className="button button-outline"
                  >
                    <FileDown size={15} />
                    Download CV
                  </a>
                )}
                <a href={hero.secondaryCta.href} className="text-link">
                  {hero.secondaryCta.label}
                  <ArrowUpRight size={15} />
                </a>
              </div>

              <div className="social-row">
                <a href={links.github} target="_blank" rel="noreferrer">
                  <GithubIcon size={15} />
                  GitHub
                </a>
                <a href={links.linkedin} target="_blank" rel="noreferrer">
                  <LinkedinIcon size={15} />
                  LinkedIn
                </a>
                <a href={links.phoneHref}>
                  <Phone size={15} />
                  {links.phone}
                </a>
                <a href={links.email}>
                  <Mail size={15} />
                  Email
                </a>
                <span className="location-label">
                  <MapPin size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                  {brand.location}
                </span>
              </div>
            </motion.div>

            <motion.div
              className="hero-visual"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            >
              <div className="orbit orbit-one" aria-hidden="true" />
              <div className="orbit orbit-two" aria-hidden="true" />

              <div className="profile-card">
                <div className="profile-card-top">
                  <span>{brand.cardId}</span>
                  <Sparkles size={14} aria-hidden="true" />
                </div>
                <div
                  className="avatar-placeholder"
                  aria-hidden={brand.avatarUrl ? undefined : true}
                >
                  {brand.avatarUrl ? (
                    <img
                      src={brand.avatarUrl}
                      alt={brand.fullName}
                      className="avatar-image"
                    />
                  ) : (
                    brand.initials
                  )}
                </div>
                <h2>{brand.fullName}</h2>
                <p>{brand.role}</p>
                <div className="profile-card-bottom">
                  <span>{brand.cardStatus}</span>
                  <span className="tiny-live" aria-hidden="true" />
                </div>
              </div>
            </motion.div>
          </section>

          <section className="section-wrap quick-facts" aria-label="Highlights">
            {quickFacts.map((fact) => (
              <div key={fact.label}>
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </div>
            ))}
          </section>

          <motion.section id="about" className="section-wrap content-section" {...REVEAL_PROPS}>
            <div className="section-heading">
              <span className="eyebrow">{about.eyebrow}</span>
              <h2>{about.title}</h2>
            </div>

            <div className="about-grid">
              <div className="about-main">
                <p className="large-copy">{about.leadCopy}</p>
                <p>{about.body}</p>
              </div>

              <aside className="about-note">
                <div className="note-icon" aria-hidden="true">
                  <Terminal size={20} />
                </div>
                <h3>{about.noteTitle}</h3>
                <p>{about.noteBody}</p>
                <div className="note-line" aria-hidden="true" />
              </aside>
            </div>
          </motion.section>

          <motion.section id="skills" className="section-wrap content-section" {...REVEAL_PROPS}>
            <div className="section-heading">
              <span className="eyebrow">{skills.eyebrow}</span>
              <h2>{skills.title}</h2>
            </div>

            <div className="skill-grid">
              {skills.categories.map((category) => (
                <article className="skill-card" key={category.index}>
                  <span className="skill-index">{category.index}</span>
                  <h3>{category.title}</h3>
                  <div className="tag-list">
                    {category.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        <TechIcon name={tag} size={13} />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                  {category.note && <p className="muted small-note">{category.note}</p>}
                </article>
              ))}
            </div>
          </motion.section>

          <motion.section id="projects" className="section-wrap content-section" {...REVEAL_PROPS}>
            <div className="section-heading">
              <span className="eyebrow">{projects.eyebrow}</span>
              <h2>{projects.title}</h2>
            </div>

            <div className="project-list">
              {projects.items.map((project) => (
                <article className="project-card" key={project.number}>
                  <span className="project-number">{project.number}</span>

                  <div className="project-body">
                    <span className="project-meta">{project.meta}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>

                    <div className="tag-list">
                      {project.tags.map((tag) => (
                        <span className="tag" key={tag}>
                          <TechIcon name={tag} size={13} />
                          <span>{tag}</span>
                        </span>
                      ))}
                    </div>

                    <ul className="feature-list">
                      {project.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>

                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      {project.linkLabel}
                      <ArrowUpRight size={14} />
                    </a>
                  </div>

                  <div className="project-art" aria-hidden="true">
                    <div className="art-window">
                      <div className="window-dots">
                        <i />
                        <i />
                        <i />
                      </div>
                      <div className="art-lines">
                        <b />
                        <b />
                        <b />
                        <b />
                      </div>
                      <div className="art-blocks">
                        <i />
                        <i />
                        <i />
                      </div>
                      <span className="art-caption">{project.caption}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </motion.section>

          <motion.section id="experience" className="section-wrap content-section" {...REVEAL_PROPS}>
            <div className="section-heading">
              <span className="eyebrow">{experience.eyebrow}</span>
              <h2>{experience.title}</h2>
            </div>

            <div className="timeline">
              {experience.items.map((item) => (
                <article className="timeline-item" key={item.role}>
                  <div className="timeline-marker" aria-hidden="true">
                    <Briefcase size={18} />
                  </div>
                  <div className="timeline-content">
                    <div className="timeline-top">
                      <span className="muted">{item.period}</span>
                      <span className="pill">{item.badge}</span>
                    </div>
                    <h3>{item.role}</h3>
                    <h4>{item.organization}</h4>
                    <ul className="feature-list">
                      {item.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </motion.section>

          <motion.section id="education" className="section-wrap content-section" {...REVEAL_PROPS}>
            <div className="section-heading">
              <span className="eyebrow">{education.eyebrow}</span>
              <h2>{education.title}</h2>
            </div>

            <div className="education-grid">
              {education.cards.map((card) => (
                <article className="education-card" key={card.title}>
                  <div className="edu-icon" aria-hidden="true">
                    <GraduationCap size={20} />
                  </div>
                  <span className="pill">{card.tag}</span>
                  <h3>{card.title}</h3>
                  <p>{card.institution}</p>
                  <span>{card.period}</span>
                </article>
              ))}
            </div>

            <div className="cert-strip">
              <div>
                <span className="eyebrow">{education.certEyebrow}</span>
                <h3>{education.certHeading}</h3>
              </div>
              <div className="cert-list">
                {education.certifications.map((cert) => (
                  <span key={cert}>{cert}</span>
                ))}
              </div>
            </div>
          </motion.section>

          <motion.section id="contact" className="section-wrap contact-section" {...REVEAL_PROPS}>
            <div className="contact-panel">
              <div>
                <span className="eyebrow">{contact.eyebrow}</span>
                <h2>{contact.title}</h2>
                <p>{contact.description}</p>
              </div>

              <div className="contact-actions">
                <a href={links.email} className="button">
                  <Mail size={15} />
                  {contact.ctaLabel}
                </a>
                {links.cvUrl && (
                  <a
                    href={links.cvUrl}
                    download={links.cvDownloadName}
                    className="contact-social"
                  >
                    <FileDown size={15} />
                    Download CV (PDF)
                    <ArrowUpRight size={13} />
                  </a>
                )}
                <a href={links.email} className="contact-social">
                  <Mail size={15} />
                  {links.emailDisplay}
                </a>
                <a href={links.phoneHref} className="contact-social">
                  <Phone size={15} />
                  {links.phone}
                </a>
                <a
                  href={links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-social"
                >
                  <GithubIcon size={15} />
                  github.com/Jeyamathura
                  <ArrowUpRight size={13} />
                </a>
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-social"
                >
                  <LinkedinIcon size={15} />
                  LinkedIn Profile
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </motion.section>
        </main>

        <footer className="section-wrap footer">
          <span>
            © {new Date().getFullYear()} {brand.fullName}. Built with React &amp; Vite.
          </span>
          <a href="#top" className="back-top">
            Back to top ↑
          </a>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
