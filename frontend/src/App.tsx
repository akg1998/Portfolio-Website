import { useEffect, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUpRight, Briefcase, Cloud, Code2, Download, FileText, Github, GraduationCap, Linkedin, Mail, MapPin, Menu, Moon, Shield, Sparkles, Sun, Terminal, X } from "lucide-react";
import { education, experiences, profile, projects, resumes, skills } from "./portfolio";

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
    try { return localStorage.getItem("theme") === "dark"; }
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

function Hero() {
  return (
    <section className="hero shell" aria-labelledby="hero-heading">
      <div className="hero-copy">
        <p className="hero-name">Software Engineer at Meet5</p>
        <h1 id="hero-heading">{profile.name}</h1>
        <p className="hero-description">I build Java and Spring Boot services on Google Cloud. At Meet5, I moved our bot to Cloud Run and helped country teams choose venues and draft activities in four languages with Gemini.</p>
        <p className="location"><MapPin size={17} aria-hidden="true" /> {profile.location}</p>
        <div className="actions">
          <a className="button primary" href="#case-studies">Explore my work <ArrowDown size={18} aria-hidden="true" /></a>
          <a className="button secondary" href="#cv">View CVs <FileText size={18} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="portrait-block">
        <img src="/profile.png" alt="Akshay Ghavale" width="460" height="460" className="portrait" />
        
        <div className="hero-links">
          <a href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={18} aria-hidden="true" /> GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={18} aria-hidden="true" /> LinkedIn</a>
        </div>
      </div>
    </section>
  );
}

const stories = [
  ["Moving the Meet5 Bot to Cloud Run", "Cloud migration",
   "How would I undo a bad release?",
   "I handled the move from App Engine to Cloud Run independently. The Java service was already in production, so I needed a way to check a new version and return to the previous one.",
   "I packaged the Spring Boot service with Docker, stored the image in Artifact Registry and automated deployment with GitHub Actions. I used staging environments to validate changes before rollout.",
   "Cloud Run revisions gave me a way to roll back a release. That was the part I wanted settled before switching traffic."],
  ["Choosing venues with Gemini", "Applied AI",
   "Which decisions should stay with people?",
   "A teammate’s Python prototype ranked possible venues. My job was to bring that idea into the Java service our teams used to plan activities.",
   "I combined rule-based filters with Gemini ranking on Vertex AI. For titles and descriptions, I requested structured output and added a dry run so country teams could try prompts and review the results.",
   "The workflow supports four languages. Feedback from the teams helped me refine the wording, and people still approve the suggestions."],
  ["Scheduling recurring activities", "Backend",
   "What happens if a scheduled job runs twice?",
   "Community managers needed to schedule activities and invitations without repeating the same steps by hand. A repeated request could also repeat the work.",
   "I built REST endpoints and used Cloud Scheduler and Cloud Tasks to run work asynchronously. I added duplicate checks and implemented invitation and cancellation rules.",
   "Teams could schedule recurring work through the product. The backend handled repeated requests without creating duplicate work."],
  ["Planning changes with Claude Code", "Developer tools",
   "What should a reviewer know before a release?",
   "I wanted the same questions about risk, testing and rollback to come up each time I prepared a change.",
   "I built reusable Claude Code instructions and connected Git and Notion through the Model Context Protocol (MCP). The workflow helps draft documentation and prompts me to check the plan.",
   "I use the draft as a starting point. I check the assumptions against the product, decide how to test the change and take responsibility for the release."],
];

function CaseStudies() {
  const [selected, select] = useState(0);
  const story = stories[selected];
  return <Section id="case-studies" title="Engineering notes from Meet5">
    <div className="reader">
      <div className="choices" role="group" aria-label="Choose a case study">
        {stories.map(([title, area], index) =>
          <button key={title} type="button" aria-pressed={selected === index} aria-controls="story" onClick={() => select(index)}>
            <small>{area}</small>{title}
          </button>)}
      </div>
      <article id="story" aria-live="polite" aria-atomic="true">
        <h3>{story[2]}</h3>
        {story.slice(3).map(line => <p key={line}>{line}</p>)}
      </article>
    </div>
  </Section>;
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
          return <article className="panel skill-card" key={group.title}><span className="icon-tile"><Icon size={22} aria-hidden="true" /></span><h3>{group.title}</h3><p>{group.items.join(" · ")}</p></article>;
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
          <p className="stack">{project.technologies.join(" · ")}</p>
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
    <Section id="cv" title="Download my CV" >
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
          <p>I’m based in the Frankfurt area. Email is the easiest way to reach me.</p>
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
