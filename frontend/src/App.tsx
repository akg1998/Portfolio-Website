import { useEffect, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUpRight, Briefcase, Cloud, Code2, Download, FileText, Github, GraduationCap, Linkedin, Mail, MapPin, Menu, Moon, Shield, Sparkles, Sun, Terminal, X } from "lucide-react";
import { caseStudies, education, experiences, profile, projects, resumes, skills } from "./portfolio";

const navigation = [
  { label: "Case studies", href: "#case-studies" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "CVs", href: "#cv" },
  { label: "Contact", href: "#contact" },
];

function useTheme() {
  const [isDark, setIsDark] = useState(() => {
    try { return localStorage.getItem("theme") !== "light"; }
    catch { return true; }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    document.body.classList.toggle("light-theme", !isDark);
    try { localStorage.setItem("theme", isDark ? "dark" : "light"); }
    catch { /* The website still works when storage is disabled. */ }
  }, [isDark]);
  return { isDark, toggle: () => setIsDark(value => !value) };
}

function Navbar({ isDark, toggle }: { isDark: boolean; toggle: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <nav className="shell nav-inner" aria-label="Main navigation">
        <a className="brand" href="#top" onClick={() => setOpen(false)} aria-label="Akshay Ghavale, home">AG<span>.</span></a>
        <div className="desktop-nav">
          {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        </div>
        <div className="nav-actions">
          <button type="button" className="icon-button" onClick={toggle} aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}>{isDark ? <Sun size={20} /> : <Moon size={20} />}</button>
          <a className="icon-button nav-social" href={profile.github} aria-label="GitHub" target="_blank" rel="noopener noreferrer"><Github size={20} /></a>
          <a className="icon-button nav-social" href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><Linkedin size={20} /></a>
          <button type="button" className="icon-button menu-button" onClick={() => setOpen(value => !value)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav">{open ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
      </nav>
      {open && <div id="mobile-nav" className="mobile-nav shell">{navigation.map(item => <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>)}</div>}
    </header>
  );
}

function Section({ id, title, description, children }: { id: string; title: string; description?: string; children: ReactNode }) {
  return (
    <section id={id} className="section shell" aria-labelledby={id + "-heading"}>
      <div className="section-heading">
        <h2 id={id + "-heading"}>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {children}
    </section>
  );
}

function Tags({ items }: { items: string[] }) {
  return <ul className="tags" aria-label="Technologies">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

function Hero() {
  return (
    <section className="hero shell" aria-labelledby="hero-heading">
      <div className="hero-copy">
        <p className="hero-name">{profile.name}</p>
        <h1 id="hero-heading">Software Engineer<br /><span className="gradient-text">Applied AI, Backend<br className="hero-break" /> &amp; Cloud.</span></h1>
        <p className="hero-description">I build and operate production Java and Spring Boot services on Google Cloud, integrate LLM features into real products, and turn business requirements into reliable, secure workflows.</p>
        <p className="location"><MapPin size={17} aria-hidden="true" /> {profile.location}</p>
        <div className="actions">
          <a className="button primary" href="#case-studies">View case studies <ArrowDown size={18} aria-hidden="true" /></a>
          <a className="button secondary" href="#cv">View CVs <FileText size={18} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="portrait-block">
        <img src="/profile.png" alt="Akshay Ghavale" width="460" height="460" className="portrait" />
        <p className="portrait-caption">Software Engineer at Meet5</p>
        <div className="hero-links">
          <a href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={18} aria-hidden="true" /> GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={18} aria-hidden="true" /> LinkedIn</a>
        </div>
      </div>
    </section>
  );
}

const caseIcons = [Sparkles, Cloud, Terminal, Code2];
function CaseStudies() {
  return (
    <Section id="case-studies" title="Engineering case studies" description="Selected production work at Meet5, from AI integration to cloud and product delivery.">
      <div className="case-grid">
        {caseStudies.map((study, index) => {
          const Icon = caseIcons[index];
          return <article className="panel case-card" key={study.title}>
            <div className="case-top"><span className="icon-tile"><Icon size={24} aria-hidden="true" /></span><span className="category">{study.category}</span></div>
            <h3>{study.title}</h3>
            <dl className="case-details">
              <div><dt>Challenge</dt><dd>{study.challenge}</dd></div>
              <div><dt>My contribution</dt><dd>{study.contribution}</dd></div>
              <div><dt>Outcome</dt><dd>{study.outcome}</dd></div>
            </dl>
            <Tags items={study.technologies} />
          </article>;
        })}
      </div>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" title="Professional experience">
      <div className="experience-list">
        {experiences.map(job => <article className="panel experience-card" key={job.company + job.period}>
          <div className="job-meta">
            <span className="icon-tile"><Briefcase size={21} aria-hidden="true" /></span>
            <p className="job-period">{job.period}</p>
            {job.location && <p className="muted">{job.location}</p>}
          </div>
          <div>
            <h3>{job.role}</h3>
            <p className="job-company">{job.company}</p>
            <ul className="bullet-list">{job.points.map(point => <li key={point}>{point}</li>)}</ul>
          </div>
        </article>)}
      </div>
    </Section>
  );
}

const skillIcons = [Terminal, Cloud, Sparkles, Shield, Code2, GraduationCap];
function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <div className="skills-grid">
        {skills.map((group, index) => {
          const Icon = skillIcons[index];
          return <article className="panel skill-card" key={group.title}><span className="icon-tile"><Icon size={22} aria-hidden="true" /></span><h3>{group.title}</h3><Tags items={group.items} /></article>;
        })}
      </div>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" title="Selected personal & academic projects">
      <div className="two-grid">
        {projects.map(project => <article className="panel project-card" key={project.title}>
          <span className="icon-tile"><Code2 size={22} aria-hidden="true" /></span>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <Tags items={project.technologies} />
          <a className="text-link" href={project.url} target="_blank" rel="noopener noreferrer"><Github size={18} aria-hidden="true" /> View on GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
        </article>)}
      </div>
      <a className="text-link more-projects" href={profile.github} target="_blank" rel="noopener noreferrer">More projects on GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
    </Section>
  );
}

function Education() {
  return (
    <Section id="education" title="Education & languages">
      <div className="two-grid">
        {education.map(item => <article className="panel education-card" key={item.degree}>
          <span className="icon-tile"><GraduationCap size={22} aria-hidden="true" /></span>
          <h3>{item.degree}</h3>
          <p>{item.university}</p>
          <p className="muted">{item.period} · {item.grade}</p>
        </article>)}
      </div>
      <div className="language-row"><strong>Languages</strong><span>{profile.languages}</span></div>
    </Section>
  );
}

function Resumes() {
  return (
    <Section id="cv" title="Download my CV" description="Two versions tailored to different engineering roles.">
      <div className="two-grid">
        {resumes.map(resume => <article key={resume.title} className="panel resume-card">
          <span className="icon-tile"><FileText size={22} aria-hidden="true" /></span>
          <h3>{resume.title}</h3>
          <p>{resume.description}</p>
          <a className="button secondary download-button" href={resume.href} download><Download size={18} aria-hidden="true" /> Download PDF</a>
        </article>)}
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" title="Get in touch">
      <div className="panel contact-panel">
        <div>
          <h3>Let's connect</h3>
          <p>For engineering opportunities, technical conversations or collaboration, reach out by email or LinkedIn.</p>
          <a className="email-link" href={"mailto:" + profile.email}>{profile.email}</a>
        </div>
        <div className="actions contact-actions">
          <a className="button primary" href={"mailto:" + profile.email}><Mail size={18} aria-hidden="true" /> Email me</a>
          <a className="button secondary" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={18} aria-hidden="true" /> LinkedIn</a>
        </div>
      </div>
    </Section>
  );
}

export default function App() {
  const { isDark, toggle } = useTheme();
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div id="top" className="site">
        <Navbar isDark={isDark} toggle={toggle} />
        <main id="main-content">
          <Hero />
          <CaseStudies />
          <Experience />
          <Skills />
          <Projects />
          <Education />
          <Resumes />
          <Contact />
        </main>
        <footer className="footer">
          <div className="shell footer-inner">
            <p>© {new Date().getFullYear()} {profile.name}</p>
            <div className="hero-links"><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="#top">Back to top ↑</a></div>
          </div>
        </footer>
      </div>
    </>
  );
}
