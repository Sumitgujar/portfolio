"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, MotionConfig } from "framer-motion";
import {
  MapPin,
  Download,
  FolderGit2,
  Menu,
  X,
  Mail,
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
import { Drawer } from "./Drawer";
import { Cases, Pipeline } from "./Cases";
import { github, linkedin, email, skills, repos, steps } from "./content";
const sections = ["Home", "Projects", "Skills", "Contact"];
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
function Toolkit() {
  const [active, setActive] = useState(0);
  const skill = skills[active];
  return (
    <section id="skills" className="block-section">
      <div className="wrap">
        <h2>
          Technical toolkit<span>.</span>
        </h2>
        <div className="tools">
          {skills.map((item, i) => (
            <button
              key={item.title}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <span>
                {item.icons.slice(0, 2).map((Icon, j) => (
                  <Icon key={j} size={24} />
                ))}
              </span>
              {item.title}
            </button>
          ))}
        </div>
        <div className="skill-info" aria-live="polite">
          <strong>{skill.level}</strong> {skill.items}
          <p>{skill.note}</p>
        </div>
        <div className="extras">
          <span>
            <GraduationCap /> B.E. Computer Engineering · Savitribai Phule Pune
            University · Expected 2027
          </span>
          <Drawer
            title="Learning journey"
            label={
              <>
                <BookOpen size={18} />
                Learning journey ↗
              </>
            }
          >
            <ol className="journey">
              {steps.map(([title, label, note]) => (
                <li key={title}>
                  <div>
                    <h4>{title}</h4>
                    <span>{label}</span>
                  </div>
                  <p>{note}</p>
                </li>
              ))}
            </ol>
            <a className="btn" href={github + "/90DaysOfDevops"}>
              Read my learning log
            </a>
          </Drawer>
        </div>
      </div>
    </section>
  );
}
function subscribeMotion(update: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

export default function Home() {
  const reduced = useSyncExternalStore(
      subscribeMotion,
      () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      () => false,
    ),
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
                <span>DevOps & Cloud Engineer</span>
              </div>
              <p>
                I’m a Computer Engineering student in Pune. I build
                containerized apps, troubleshoot Kubernetes deployments and
                automate checks with GitHub Actions.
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
        <section id="projects" className="block-section">
          <div className="wrap">
            <div className="section-head">
              <h2>
                Featured projects<span>.</span>
              </h2>
              <Drawer
                title="Public repositories"
                label={
                  <>
                    <Code2 size={18} />
                    Repositories ↗
                  </>
                }
              >
                <div className="repo-list">
                  {repos.map(([name, lang, note]) => (
                    <a key={name} href={github + "/" + name}>
                      <h4>{name} ↗</h4>
                      <small>{lang}</small>
                      <p>{note}</p>
                    </a>
                  ))}
                </div>
              </Drawer>
            </div>
            <Cases />
            <Drawer
              title="From commit to container"
              label={
                <>
                  <FolderGit2 size={18} />
                  Explore release pipeline ↗
                </>
              }
            >
              <p>
                Reference architecture for a Kubernetes release. Select a stage
                to see its role.
              </p>
              <Pipeline />
            </Drawer>
          </div>
        </section>
        <Toolkit />
      </main>
      <footer id="contact">
        <div className="wrap">
          <h2>
            Let’s connect<span>.</span>
          </h2>
          <a href={"mailto:" + email}>
            <Mail size={18} />
            {email}
          </a>
          <a href={github}>
            <FaGithub /> GitHub
          </a>
          <a href={linkedin}>
            <FaLinkedin /> LinkedIn
          </a>
          <a href="/Sumit-Gujar-Resume.pdf">
            <FileText size={17} /> Resume
          </a>
          <a href="#home" aria-label="Back to top">
            <ChevronsUp />
          </a>
        </div>
      </footer>
    </MotionConfig>
  );
}
