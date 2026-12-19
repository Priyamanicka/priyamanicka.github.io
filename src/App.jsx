import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView, useScroll, useSpring } from 'framer-motion';
import HeroScene from './components/HeroScene.jsx';
import { profile, stats, experience, skills, education, certifications, posts } from './data.js';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] } }),
};

function Reveal({ children, i = 0, className, as = 'div' }) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} custom={i}>
      {children}
    </Tag>
  );
}

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 1400, 1);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, value]);
  return <span ref={ref}>{n}{suffix}</span>;
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

function SectionHead({ kicker, title }) {
  return (
    <Reveal className="section-head">
      <span className="kicker">{kicker}</span>
      <h2>{title}</h2>
    </Reveal>
  );
}

const nav = [
  ['about', 'About'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['journal', 'Journal'],
  ['contact', 'Contact'],
];

function formatDate(d) {
  return new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function App() {
  const [openPost, setOpenPost] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    document.body.style.overflow = openPost ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpenPost(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openPost]);

  return (
    <>
      <motion.div className="progress" style={{ scaleX: progress }} />

      <header className="topbar">
        <a href="#top" className="brand">P<span>.</span>M</a>
        <nav className={menuOpen ? 'open' : ''}>
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-icon" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" title="LinkedIn">
            <LinkedInIcon />
          </a>
          <a className="btn btn-small" href={profile.cv} download>Download CV</a>
        </nav>
        <button className="menu-btn" aria-label="Menu" onClick={() => setMenuOpen((o) => !o)}>
          <span /><span />
        </button>
      </header>

      {/* HERO */}
      <section className="hero" id="top">
        <HeroScene />
        <div className="hero-inner container">
          <motion.div className="hero-text" initial="hidden" animate="show">
            <motion.span className="kicker" variants={fadeUp} custom={0}>
              <span className="dot" /> Currently {experience[0].role} at Masafi
            </motion.span>
            <motion.h1 variants={fadeUp} custom={1}>
              Hi, I'm {profile.firstName}.
              <em> {profile.tagline}</em>
            </motion.h1>
            <motion.p className="lead" variants={fadeUp} custom={2}>
              {profile.role} · HR & Recruitment Analytics · Business Intelligence · {profile.location}
            </motion.p>
            <motion.div className="hero-cta" variants={fadeUp} custom={3}>
              <a className="btn" href="#experience">View my work</a>
              <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
                <LinkedInIcon /> Connect on LinkedIn
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            className="portrait"
            initial={{ opacity: 0, scale: 0.92, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="portrait-ring" />
            <img src={profile.photo} alt={profile.name} />
            <div className="portrait-badge">
              <strong>DP-203</strong>
              <span>Azure Data Engineer</span>
            </div>
          </motion.div>
        </div>
        <a href="#about" className="scroll-cue" aria-label="Scroll down"><span /></a>
      </section>

      <main>
        {/* ABOUT */}
        <section id="about" className="section container">
          <SectionHead kicker="01 — About" title="People, numbers and the story between them." />
          <div className="about-grid">
            <Reveal className="about-text" i={1}>
              <p>{profile.summary}</p>
            </Reveal>
            <div className="stats">
              {stats.map((s, i) => (
                <Reveal key={s.label} className="stat" i={i + 1}>
                  <strong><Counter value={s.value} suffix={s.suffix} /></strong>
                  <span>{s.label}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="section container">
          <SectionHead kicker="02 — Experience" title="Where I've worked." />
          <div className="timeline">
            {experience.map((job, i) => (
              <Reveal key={job.company} className={`job ${job.current ? 'current' : ''}`} i={i}>
                <div className="job-meta">
                  <span className="period">{job.period}</span>
                  <span className="place">{job.place}</span>
                </div>
                <div className="job-body">
                  <h3>{job.role} {job.current && <span className="now">Now</span>}</h3>
                  <p className="company">{job.company}</p>
                  <ul>
                    {job.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section container">
          <SectionHead kicker="03 — Skills" title="Tools and strengths." />
          <div className="skills-grid">
            {skills.map((g, i) => (
              <Reveal key={g.group} className="skill-card" i={i}>
                <h3>{g.group}</h3>
                <div className="chips">
                  {g.items.map((s) => <span key={s} className="chip">{s}</span>)}
                </div>
              </Reveal>
            ))}
          </div>

          <div className="edu-grid">
            <Reveal className="edu-card" i={0}>
              <h3>Education</h3>
              {education.map((e) => (
                <div key={e.degree} className="edu-row">
                  <div>
                    <strong>{e.degree}</strong>
                    <span>{e.school}</span>
                  </div>
                  <em>{e.year}</em>
                </div>
              ))}
            </Reveal>
            <Reveal className="edu-card" i={1}>
              <h3>Certifications</h3>
              <ul className="cert-list">
                {certifications.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* JOURNAL / BLOG */}
        <section id="journal" className="section container">
          <SectionHead kicker="04 — Journal" title="Notes on HR and data." />
          <div className="posts">
            {posts.map((p, i) => (
              <Reveal key={p.slug} as="article" className="post-card" i={i}>
                <button onClick={() => setOpenPost(p)}>
                  <div className="post-meta">
                    <span className="tag">{p.tag}</span>
                    <span>{formatDate(p.date)} · {p.readTime}</span>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <span className="read-more">Read article →</span>
                </button>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section container contact">
          <Reveal>
            <span className="kicker">05 — Contact</span>
            <h2 className="contact-title">Let's talk about data,<br /> people or a new opportunity.</h2>
          </Reveal>
          <Reveal className="contact-links" i={1}>
            <a href={`mailto:${profile.email}`}><span>Email</span>{profile.email}</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><span>LinkedIn</span>priyadharshini-manickam</a>
            <a href={`tel:${profile.phone.replace(/\s/g, '')}`}><span>Phone</span>{profile.phone}</a>
            <a href={profile.cv} download><span>Resume</span>Download PDF</a>
          </Reveal>
        </section>
      </main>

      <footer className="footer container">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>{profile.location}</span>
      </footer>

      <AnimatePresence>
        {openPost && (
          <motion.div className="modal-backdrop" onClick={() => setOpenPost(null)}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.article className="modal" onClick={(e) => e.stopPropagation()}
              initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} role="dialog" aria-modal="true">
              <button className="close" onClick={() => setOpenPost(null)} aria-label="Close">×</button>
              <div className="post-meta">
                <span className="tag">{openPost.tag}</span>
                <span>{formatDate(openPost.date)} · {openPost.readTime}</span>
              </div>
              <h2>{openPost.title}</h2>
              <div className="author">
                <img src={profile.photo} alt="" />
                <span>{profile.name}</span>
              </div>
              {openPost.body.map((para, i) => <p key={i}>{para}</p>)}
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
