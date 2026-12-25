"use client";
import { useEffect, useState } from "react";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import {
  MapPin,
  Download,
  FolderGit2,
  Menu,
  X,
  Mail,
  Mouse,
  Pause,
  Play,
  GraduationCap,
  ChevronsUp,
  FileText,
  BookOpen,
  Code2,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import Network from "./Network";
import Terminal from "./Terminal";
import { Cases, Pipeline } from "./Cases";
import { github, linkedin, email, skills, repos, steps } from "./content";
const sections = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Architecture",
  "Learning Journey",
  "Contact",
];
const id = (title: string) => title.toLowerCase().replace(" ", "-");
function Logo() {
  return (
    <a className="logo" href="#home" aria-label="Sumit Gujar, home">
      <svg width="58" height="36" viewBox="0 0 62 36" aria-hidden="true">
        <g transform="translate(7 1) skewX(-11)">
          <path
            fill="currentColor"
            d="M0 7 7 0H26L23 7H7v6h17v13l-7 7H-1l3-7h15v-6H0zM28 7l7-7h20l-3 7H35v19h12v-6h-8v-7h15v13l-7 7H28z"
          />
        </g>
      </svg>
    </a>
  );
}
function Resume({ compact = false }) {
  return (
    <a
      className={"btn " + (compact ? "compact" : "")}
      download
      href="/Sumit-Gujar-Resume.pdf"
    >
      <Download size={compact ? 16 : 18} />
      {compact ? "Resume" : "Download Resume"}
    </a>
  );
}
function Social() {
  return (
    <div className="social">
      <a href={github} aria-label="GitHub profile">
        <FaGithub />
      </a>
      <a href={linkedin} aria-label="LinkedIn profile">
        <FaLinkedin />
      </a>
      <a href={"mailto:" + email} aria-label="Email Sumit">
        <Mail />
      </a>
    </div>
  );
}
function Header() {
  const [menu, show] = useState(false),
    [current, mark] = useState("home");
  useEffect(() => {
    const els = sections.map((n) => document.getElementById(id(n))!);
    function check() {
      const bottom =
        window.scrollY + innerHeight >=
        document.documentElement.scrollHeight - 5;
      mark(
        bottom
          ? "contact"
          : els
              .filter((e) => e.getBoundingClientRect().top < innerHeight * 0.32)
              .at(-1)?.id || "home",
      );
    }
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") show(false);
      }}
    >
      <div
        className="wrap header"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) show(false);
        }}
      >
        <Logo />
        <nav id="nav" aria-label="Main" className={menu ? "expanded" : ""}>
          {sections.map((n) => (
            <a
              key={n}
              href={"#" + id(n)}
              aria-current={current === id(n) ? "location" : undefined}
            >
              {n}
              {current === id(n) && <motion.span layoutId="marker" />}
            </a>
          ))}
        </nav>
        <Resume compact />
        <button
          className="hamburger"
          aria-controls="nav"
          aria-label={menu ? "Close navigation" : "Open navigation"}
          aria-expanded={menu}
          onClick={() => show(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
function Section({
  name,
  title,
  intro,
  children,
}: {
  name: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id(name)} className="block-section">
      <motion.div
        className="wrap"
        initial={{ y: 12, opacity: 0.86 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "0px 0px -30px" }}
        transition={{ duration: 0.45 }}
      >
        <div className="eyebrow">{name}</div>
        <h2>{title}</h2>
        {intro && <p className="intro">{intro}</p>}
        {children}
      </motion.div>
    </section>
  );
}
export default function Home() {
  const reduced = useReducedMotion(),
    [paused, pause] = useState(false);
  const still = !!reduced || paused;
  return (
    <MotionConfig reducedMotion="user">
      <a href="#home" className="skip">
        Skip to content
      </a>
      <Header />
      <main className={still ? "still" : ""}>
        <section id="home" className="hero" tabIndex={-1}>
          <div className="wrap hero-grid">
            <div className="bio">
              <div className="availability">
                <i />
                Open to internships & entry-level roles
              </div>
              <h1>
                Sumit Gujar<span>.</span>
              </h1>
              <div className="role">
                Aspiring <span>DevOps & Cloud Engineer</span>
              </div>
              <p>
                Building containerized applications, automating deployments, and
                exploring cloud-native infrastructure.
              </p>
              <div className="actions">
                <a className="btn primary" href="#projects">
                  <FolderGit2 size={19} />
                  View Projects
                </a>
                <Resume />
              </div>
              <div className="links">
                <Social />
                <span>
                  <MapPin size={16} />
                  Pune, India
                </span>
              </div>
            </div>
            <div className="hero-art">
              <Network still={still} />
              <Terminal still={still} />
            </div>
          </div>
          <div className="wrap hero-foot">
            <a href="#about">
              <Mouse size={18} />
              Scroll to explore
            </a>
            {!reduced && (
              <button
                aria-label={paused ? "Play animations" : "Pause animations"}
                title={paused ? "Play animations" : "Pause animations"}
                onClick={() => pause(!paused)}
              >
                {paused ? <Play size={15} /> : <Pause size={15} />}
              </button>
            )}
          </div>
        </section>
        <Section name="About" title="About me">
          <div className="about">
            <div>
              <p>
                I’m Sumit, a Computer Engineering student in Pune. I like
                figuring out what happens between a successful build and a
                request reaching the right container.
              </p>
              <p>
                When my shop wouldn’t open on Kubernetes, I traced the problem
                through the namespace, Service name and Pod labels. That’s how I
                learn Linux, Docker and Kubernetes. I’m now working on
                automating those checks in CI/CD.
              </p>
            </div>
            <aside className="panel">
              <GraduationCap size={30} />
              <div>
                <h3>B.E. in Computer Engineering</h3>
                <p>Savitribai Phule Pune University</p>
                <span>Expected graduation · 2027</span>
              </div>
            </aside>
          </div>
        </Section>
        <Section name="Skills" title="Technical toolkit">
          <div className="bento">
            {skills.map((s) => (
              <motion.article
                className="panel skill"
                whileHover={{ y: -3 }}
                key={s.title}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex gap-3">
                    {s.icons.map((Icon, i) => (
                      <Icon key={i} size={26} aria-hidden />
                    ))}
                  </div>
                  <span>{s.level}</span>
                </div>
                <h3>{s.title}</h3>
                <strong>{s.items}</strong>
                <p>{s.note}</p>
              </motion.article>
            ))}
          </div>
        </Section>
        <Section
          name="Projects"
          title="Featured projects"
          intro="Select a component to trace the data flow, or open a case study for the configuration and troubleshooting steps."
        >
          <Cases />
        </Section>
        <Section
          name="Architecture"
          title="From commit to container"
          intro="Reference architecture for a Kubernetes release. Select a stage to see its role in the pipeline."
        >
          <Pipeline />
        </Section>
        <Section name="GitHub" title="Public repositories">
          <div className="repos">
            {repos.map(([name, lang, note]) => (
              <a key={name} href={github + "/" + name}>
                <FaGithub size={23} />
                <div>
                  <h3>{name}</h3>
                  <p>{note}</p>
                </div>
                <span>
                  <Code2 size={16} />
                  {lang}
                </span>
              </a>
            ))}
          </div>
          <a href={github} className="btn">
            <FaGithub size={18} />
            View GitHub profile
          </a>
        </Section>
        <Section name="Learning Journey" title="My learning journey">
          <ol className="journey">
            {steps.map(([title, label, note], i) => (
              <li
                key={title}
                className={i === 7 ? "future" : i > 4 ? "learning" : ""}
              >
                <div>
                  <h3>{title}</h3>
                  <span>{label}</span>
                </div>
                <p>{note}</p>
              </li>
            ))}
          </ol>
          <a className="btn" href={github + "/90DaysOfDevops"}>
            <BookOpen size={17} />
            Read my learning log
          </a>
        </Section>
        <Section
          name="Contact"
          title="Get in touch"
          intro="I’m looking for internships and entry-level roles in DevOps, cloud engineering and site reliability. If your team is hiring, I’d like to hear about the systems you run."
        >
          <div className="actions">
            <a className="btn primary" href={"mailto:" + email}>
              <Mail size={18} />
              {email}
            </a>
            <Resume />
          </div>
          <div className="contactlinks">
            <a href={github}>
              <FaGithub /> GitHub
            </a>
            <a href={linkedin}>
              <FaLinkedin />
              LinkedIn
            </a>
            <a href="/Sumit-Gujar-Resume.pdf">
              <FileText size={17} />
              View resume
            </a>
          </div>
        </Section>
      </main>
      <footer>
        <div className="wrap">
          <Logo />
          <div>
            © {new Date().getFullYear()} Sumit Gujar
            <p>Built with Next.js, TypeScript, Tailwind CSS & Framer Motion</p>
          </div>
          <Social />
          <a href="#home">
            Back to top <ChevronsUp size={17} />
          </a>
        </div>
      </footer>
    </MotionConfig>
  );
}
