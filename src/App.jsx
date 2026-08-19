import React from "react";
import { useState } from "react";
import { motion } from "framer-motion";

import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Download,
  Code2,
  Database,
  Server,
  ExternalLink,
  MapPin,
  GraduationCap,
  BriefcaseBusiness,
  Award,
  Send,
  ChevronDown,
} from "lucide-react";

/* =========================
   PROFILE
========================= */

const profile = {
  name: "Ankita Yadav",
  role: "Frontend / React / Full Stack Developer",
  location: "Kolhapur, Maharashtra, India",
  email: "ankitajyadav02@gmail.com",
  linkedin: "https://www.linkedin.com/in/ankita-yadav-bb291b2ba",
  github: "https://github.com/Ankitayadav0227",
};

/* =========================
   SKILLS
========================= */

const skills = [
  ["HTML5", "Frontend", "Markup & semantic UI"],
  ["CSS3", "Frontend", "Responsive styling"],
  ["JavaScript", "Frontend", "ES6+ & DOM"],
  ["React.js", "Frontend", "Components & hooks"],
  ["Bootstrap", "Frontend", "Responsive UI"],

  ["Python", "Backend", "Programming & Flask"],
  ["Django", "Backend", "Python web development"],
  ["Flask", "Backend", "Python backend"],
  ["Node.js", "Backend", "Server-side JavaScript"],
  ["Express.js", "Backend", "REST API development"],

  ["Java", "Programming", "OOP & problem solving"],

  ["MongoDB", "Database", "NoSQL database"],
  ["MySQL", "Database", "SQL fundamentals"],
  ["SQL", "Database", "Relational database"],

  ["Git & GitHub", "Tools", "Version control"],
  ["Postman", "Tools", "API testing"],
  ["VS Code", "Tools", "Development environment"],
  ["Power BI", "Tools", "Reporting & visualization"],
  ["Microsoft Excel", "Tools", "Reporting & data analysis"],
];

/* =========================
   PROJECTS
========================= */

const projects = [
  {
    title: "Intern Management System",
    type: "Full Stack",
    description:
      "A role-based internship management application with dashboards for admins and interns, work logs, attendance, leave management and authentication.",
    tech: ["React", "Flask", "MySQL", "REST API", "Python", "Postman"],
    github: "#contact",
    live: "#contact",
  },

  {
    title: "StayFinder Rental App",
    type: "Full Stack",
    description:
      "A full-stack property rental platform with authentication, role-based access, property listings, bookings and a modern responsive interface.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    github: "#contact",
    live: "#contact",
  },

  {
    title: "Golden Canvas",
    type: "React",
    description:
      "A responsive React.js web application focused on reusable components, dynamic UI states, responsive layouts and REST API integration.",
    tech: ["React", "JavaScript", "HTML", "CSS", "Bootstrap"],
    github: "#contact",
    live: "#contact",
  },

  {
    title: "E-Commerce Website",
    type: "Full Stack",
    description:
      "A full-stack e-commerce web application concept built around registration, authentication, product workflows and modern web technologies.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    github: "#contact",
    live: "#contact",
  },

  {
    title: "Gold House",
    type: "Frontend",
    description:
      "A responsive frontend website created using core web technologies with clean layouts and mobile-friendly design.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "#contact",
    live: "#contact",
  },
];

/* =========================
   EXPERIENCE
========================= */

const experiences = [
  {
    title: "Python Full Stack Development Intern",
    company: "Midbrains Technologies",
    period: "Dec 2025 – Jun 2026",
    points: [
      "Developed responsive full-stack web application features across client-based projects using React.js, JavaScript, HTML, CSS and Python.",
      "Integrated REST APIs and implemented form validation and CRUD operations.",
      "Worked with MongoDB-backed data layers and application workflows.",
      "Used Git/GitHub for version control and participated in team development workflows.",
      "Collaborated with the engineering team on debugging, code reviews and feature development.",
    ],
  },
];

/* =========================
   SECTION TITLE
========================= */

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="section-title">
      <span className="eyebrow">{eyebrow}</span>

      <h2>{title}</h2>

      {text && <p>{text}</p>}
    </div>
  );
}

/* =========================
   MAIN APP
========================= */

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(true);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className={dark ? "app dark" : "app light"}>

      {/* =========================
          NAVBAR
      ========================= */}

      <header className="navbar">

        <a
          href="#home"
          className="brand"
          onClick={closeMenu}
        >
          <span>AY</span>

          <strong>
            Ankita<span>.</span>
          </strong>
        </a>

        <nav
          className={
            menuOpen
              ? "nav-links open"
              : "nav-links"
          }
        >

          {[
            "home",
            "about",
            "skills",
            "projects",
            "experience",
            "contact",
          ].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}

          {/* RESUME BUTTON */}

          <a
            className="nav-resume"
            href="/Ankita_Yadav_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume
            <Download size={15} />
          </a>

        </nav>

        <div className="nav-actions">

          <button
            className="theme-btn"
            onClick={() => setDark(!dark)}
            aria-label="Toggle theme"
          >
            {dark ? "☼" : "☾"}
          </button>

          <button
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

        </div>

      </header>

      <main>

        {/* =========================
            HOME
        ========================= */}

        <section
          id="home"
          className="hero section"
        >

          <div className="hero-bg orb one" />
          <div className="hero-bg orb two" />

          <div className="hero-content">

            <motion.div
              className="status"
              initial={{
                opacity: 0,
                y: 12,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
            >
              <span className="status-dot" />

              Available for opportunities
            </motion.div>

            <motion.h1
              initial={{
                opacity: 0,
                y: 25,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.1,
              }}
            >
              Hi, I'm <span>Ankita.</span>
              <br />

              I build modern web experiences.
            </motion.h1>

            <motion.p
              className="hero-text"
              initial={{
                opacity: 0,
                y: 25,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.2,
              }}
            >
              A B.Tech Electronics & Computer Engineering
              graduate focused on building responsive,
              user-friendly applications with React,
              JavaScript and full-stack technologies.
            </motion.p>

            <motion.div
              className="hero-buttons"
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.3,
              }}
            >

              <a
                href="#projects"
                className="btn primary"
              >
                View my work
                <ArrowUpRight size={18} />
              </a>

              <a
                href="#contact"
                className="btn secondary"
              >
                Let's connect
                <Mail size={17} />
              </a>

            </motion.div>

            <div className="social-row">

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={18} />
                LinkedIn
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={18} />
                GitHub
              </a>

              <a
                href={`mailto:${profile.email}`}
              >
                <Mail size={18} />
                Email
              </a>

            </div>

          </div>

          {/* CODE CARD */}

          <motion.div
            className="hero-card"
            initial={{
              opacity: 0,
              scale: 0.92,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              delay: 0.2,
            }}
          >

            <div className="code-window">

              <div className="window-bar">

                <i />
                <i />
                <i />

                <span>
                  developer.jsx
                </span>

              </div>

              <pre>
                <code>{`const developer = {
  name: "Ankita Yadav",
  role: "Full Stack Developer",
  frontend: ["React", "JavaScript", "CSS"],
  backend: ["Python", "Flask", "Node.js"],
  database: ["MySQL", "MongoDB"],
  mindset: "Keep learning 🚀"
};`}</code>
              </pre>

            </div>

          </motion.div>

          <a
            href="#about"
            className="scroll-down"
          >
            <ChevronDown size={19} />
            Scroll to explore
          </a>

        </section>

        {/* =========================
            ABOUT
        ========================= */}

        <section
          id="about"
          className="section"
        >

          <SectionTitle
            eyebrow="01 / About"
            title="A little about me"
            text="I enjoy turning ideas into practical, polished web applications."
          />

          <div className="about-grid">

            <div className="about-copy">

              <p>
                I'm <strong>Ankita Yadav</strong>, a B.Tech
                graduate in Electronics and Computer
                Engineering from SITCOE, Yadrav.
                I'm interested in Frontend, React and
                Full Stack development.
              </p>

              <p>
                I like learning new technologies, solving
                programming problems and creating interfaces
                that are clean, responsive and easy to use.
                My development experience includes React,
                JavaScript, Python, Flask, Node.js,
                databases and REST APIs.
              </p>

              <div className="location">

                <MapPin size={17} />

                Kolhapur, Maharashtra, India

              </div>

            </div>

            <div className="about-stats">

              <div className="stat-card">
                <span>2026</span>
                <small>B.Tech Graduate</small>
              </div>

              <div className="stat-card">
                <span>React</span>
                <small>Frontend Focus</small>
              </div>

              <div className="stat-card">
                <span>Full Stack</span>
                <small>Development</small>
              </div>

              <div className="stat-card">
                <span>∞</span>
                <small>Learning mindset</small>
              </div>

            </div>

          </div>

        </section>

        {/* =========================
            SKILLS
        ========================= */}

        <section
          id="skills"
          className="section alt"
        >

          <SectionTitle
            eyebrow="02 / Skills"
            title="Tools I work with"
            text="A practical toolkit for building and shipping web applications."
          />

          <div className="skill-groups">

            {/* FRONTEND */}

            <div className="skill-group">

              <div className="skill-icon">
                <Code2 />
              </div>

              <h3>Frontend</h3>

              <p>
                Building responsive and interactive
                interfaces.
              </p>

              <div className="chips">

                {skills
                  .filter(
                    (s) => s[1] === "Frontend"
                  )
                  .map((s) => (
                    <span key={s[0]}>
                      {s[0]}
                    </span>
                  ))}

              </div>

            </div>

            {/* BACKEND */}

            <div className="skill-group">

              <div className="skill-icon">
                <Server />
              </div>

              <h3>
                Backend & Programming
              </h3>

              <p>
                Working with APIs, application
                logic and programming fundamentals.
              </p>

              <div className="chips">

                {skills
                  .filter(
                    (s) =>
                      [
                        "Backend",
                        "Programming",
                      ].includes(s[1])
                  )
                  .map((s) => (
                    <span key={s[0]}>
                      {s[0]}
                    </span>
                  ))}

              </div>

            </div>

            {/* DATABASE */}

            <div className="skill-group">

              <div className="skill-icon">
                <Database />
              </div>

              <h3>
                Database & Tools
              </h3>

              <p>
                Managing data and development
                workflows.
              </p>

              <div className="chips">

                {skills
                  .filter(
                    (s) =>
                      [
                        "Database",
                        "Tools",
                      ].includes(s[1])
                  )
                  .map((s) => (
                    <span key={s[0]}>
                      {s[0]}
                    </span>
                  ))}

              </div>

            </div>

          </div>

        </section>

        {/* =========================
            PROJECTS
        ========================= */}

        <section
          id="projects"
          className="section"
        >

          <SectionTitle
            eyebrow="03 / Projects"
            title="Things I've built"
            text="Selected projects demonstrating my frontend and full-stack development skills."
          />

          <div className="project-grid">

            {projects.map(
              (project, i) => (

                <motion.article
                  className="project-card"
                  key={project.title}
                  initial={{
                    opacity: 0,
                    y: 25,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: i * 0.08,
                  }}
                >

                  <div className="project-top">

                    <span className="project-type">
                      {project.type}
                    </span>

                    <div>

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub"
                      >
                        <Github size={18} />
                      </a>

                      <a
                        href={project.live}
                        aria-label="Live project"
                      >
                        <ExternalLink size={18} />
                      </a>

                    </div>

                  </div>

                  <div className="project-number">
                    0{i + 1}
                  </div>

                  <h3>
                    {project.title}
                  </h3>

                  <p>
                    {project.description}
                  </p>

                  <div className="project-tech">

                    {project.tech.map(
                      (tech) => (
                        <span key={tech}>
                          {tech}
                        </span>
                      )
                    )}

                  </div>

                </motion.article>

              )
            )}

          </div>

        </section>

        {/* =========================
            EXPERIENCE
        ========================= */}

        <section
          id="experience"
          className="section alt"
        >

          <SectionTitle
            eyebrow="04 / Experience"
            title="Where I've learned"
          />

          <div className="timeline">

            {experiences.map(
              (exp) => (

                <div
                  className="timeline-item"
                  key={exp.company}
                >

                  <div className="timeline-icon">
                    <BriefcaseBusiness size={20} />
                  </div>

                  <div className="timeline-content">

                    <div className="timeline-head">

                      <div>

                        <h3>
                          {exp.title}
                        </h3>

                        <p>
                          {exp.company}
                        </p>

                      </div>

                      <span>
                        {exp.period}
                      </span>

                    </div>

                    <ul>

                      {exp.points.map(
                        (point) => (
                          <li key={point}>
                            {point}
                          </li>
                        )
                      )}

                    </ul>

                  </div>

                </div>

              )
            )}

          </div>

          {/* EDUCATION */}

          <div className="education">

            <div className="edu-icon">
              <GraduationCap size={24} />
            </div>

            <div>

              <span className="eyebrow">
                Education
              </span>

              <h3>
                B.Tech — Electronics &
                Computer Engineering
              </h3>

              <p>
                SITCOE, Yadrav · 2026 · 7.26 CGPA
              </p>

              <div className="education-small">

                <span>
                  HSC · 2022 · 60%
                </span>

                <span>
                  SSC · 2020 · 85%
                </span>

              </div>

            </div>

          </div>

        </section>

        {/* =========================
            CERTIFICATIONS
        ========================= */}

        <section
          className="section certificates"
        >

          <SectionTitle
            eyebrow="05 / Credentials"
            title="Learning & certifications"
            text="Certifications and technical learning."
          />

          <div className="certificate-card">

            <div className="cert-icon">
              <Award />
            </div>

            <div>

              <h3>
                Technical Certifications
              </h3>

              <p>
                C Programming Certification
                <br />
                Embedded C Certification —
                College VAP Value Addition Program
                <br />
                Participant — DIPEX 2025
                Technical Exhibition
              </p>

            </div>

            <span className="cert-badge">
              2026
            </span>

          </div>

        </section>

        {/* =========================
            CONTACT
        ========================= */}

        <section
          id="contact"
          className="section contact-section"
        >

          <div className="contact-card">

            <div className="contact-copy">

              <span className="eyebrow">
                06 / Contact
              </span>

              <h2>
                Let's build something great.
              </h2>

              <p>
                I'm open to entry-level opportunities
                in Frontend, React and Full Stack
                development. Have an opportunity
                or project in mind? I'd love to
                hear from you.
              </p>

              <div className="contact-links">

                <a
                  href={`mailto:${profile.email}`}
                >
                  <Mail size={18} />

                  {profile.email}
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin size={18} />

                  LinkedIn Profile
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={18} />

                  GitHub Profile
                </a>

              </div>

            </div>

            {/* CONTACT FORM */}

            <form
              className="contact-form"
              onSubmit={(e) => {
                e.preventDefault();

                const name =
                  e.target.name.value;

                const email =
                  e.target.email.value;

                const message =
                  e.target.message.value;

                const body = encodeURIComponent(
                  `Name: ${name}\nEmail: ${email}\n\n${message}`
                );

                window.location.href =
                  `mailto:${profile.email}?subject=Portfolio Contact&body=${body}`;
              }}
            >

              <label>
                Name

                <input
                  name="name"
                  required
                  placeholder="Your name"
                />
              </label>

              <label>
                Email

                <input
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                />
              </label>

              <label>
                Message

                <textarea
                  name="message"
                  required
                  rows="5"
                  placeholder="Tell me about your opportunity..."
                />
              </label>

              <button
                className="btn primary"
                type="submit"
              >
                Send message
                <Send size={17} />
              </button>

            </form>

          </div>

        </section>

      </main>

      {/* =========================
          FOOTER
      ========================= */}

      <footer>

        <span>
          © 2026 Ankita Yadav
        </span>

        <span>
          Built with React.js & ❤️
        </span>

        <a href="#home">
          Back to top ↑
        </a>

      </footer>

    </div>
  );
}

export default App;