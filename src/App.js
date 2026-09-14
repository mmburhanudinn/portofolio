import React, { useEffect, useState } from "react";
import { FiArrowUpRight, FiDownload, FiGithub, FiLinkedin, FiMail, FiMapPin, FiMenu, FiX } from "react-icons/fi";
import { SiDocker, SiGit, SiGo, SiGraphql, SiJavascript, SiNextdotjs, SiNodedotjs, SiPostgresql, SiReact, SiSupabase, SiTypescript, SiVuedotjs } from "react-icons/si";
import aladinmall from "./Assets/Projects/aladinmall.png";
import bsi from "./Assets/Projects/bsi.png";
import mpm from "./Assets/Projects/mpm.png";
import wynn from "./Assets/Projects/Wynn.png";
import cv from "./Assets/MuhammadBurhanudinNew.pdf";
import "./App.css";

const experience = [
  { period: "Mar 2026 — Present", role: "Senior Front End Web Engineer", company: "Ajaib · Jakarta", description: "Building and optimizing React and Next.js modules for saving and bill-payment WebViews, integrated with native mobile applications and backend APIs. I work across product, mobile, backend, QA, and design to ship and support financial flows serving 100K+ users.", tags: ["Next.js", "React", "TypeScript", "WebView", "Fintech"] },
  { period: "Feb 2024 — Present", role: "Senior Software Engineer", company: "Photon Interactive Indonesia · Wynn Resorts", description: "Developing a production React Native hospitality app for an international audience. Led the migration from React Native's legacy architecture to the New Architecture and maintained automated mobile build and deployment workflows.", tags: ["React Native", "Fabric", "CI/CD", "iOS", "Android"] },
  { period: "Sep 2020 — Jan 2024", role: "Frontend Engineer / Lead", company: "Refactory · Sleman", description: "Led frontend delivery across ecommerce, banking CMS, and procurement products. Designed modular UI architecture, implemented RBAC, integrated REST and Supabase services, and coordinated delivery with engineers and business stakeholders.", tags: ["Next.js", "Vue.js", "Zustand", "Vuex", "Leadership"] },
  { period: "Apr 2019 — Sep 2020", role: "Frontend & Mobile Developer", company: "PT Haiga Citra Digital · PT Adi Media Expertindo", description: "Built government tax web interfaces and an internal Android chat application, translating product requirements into consistent, API-connected user experiences.", tags: ["JavaScript", "Mobile", "REST API", "Responsive UI"] },
];

const projects = [
  { title: "Wynn Mobile App", category: "Mobile · Hospitality", image: wynn, description: "A guest-facing mobile experience for Wynn Resorts. Contributed to production features, performance work, CI/CD, and the migration to React Native's New Architecture.", tags: ["React Native", "Fabric", "Native Integration"], href: "https://www.wynnlasvegas.com/" },
  { title: "Aladinmall Ecosystem", category: "Web · Ecommerce", image: aladinmall, description: "Scalable customer storefront, Seller Center, and back-office products. Built reusable frontend foundations, global state flows, and API integrations across the commerce journey.", tags: ["Next.js", "React", "Zustand"], href: "https://aladinmall.id/" },
  { title: "BSI Enterprise Platforms", category: "Web · Banking", image: bsi, description: "Internal SFID and SOID content-management platforms with role-based access control, modular components, reporting workflows, and enterprise API integrations.", tags: ["Vue.js", "Vuex", "RBAC"], href: "https://www.bsi.co.id/" },
  { title: "MPM E-Procurement", category: "Web · Procurement", image: mpm, description: "Led frontend architecture and implementation for a procurement platform, turning complex operational workflows into a structured and maintainable application.", tags: ["Vue.js", "Architecture", "Team Lead"] },
];

const skills = [[SiTypescript,"TypeScript"],[SiJavascript,"JavaScript"],[SiReact,"React / React Native"],[SiNextdotjs,"Next.js"],[SiVuedotjs,"Vue / Nuxt"],[SiNodedotjs,"Node.js / NestJS"],[SiGo,"Golang"],[SiGraphql,"GraphQL / REST"],[SiPostgresql,"PostgreSQL"],[SiSupabase,"Supabase"],[SiDocker,"Docker / CI/CD"],[SiGit,"Git / GitHub"]];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 24); window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll); }, []);
  const closeMenu = () => setMenuOpen(false);

  return <div className="site-shell">
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <a className="brand" href="#top" onClick={closeMenu} aria-label="Back to top">MB<span>.</span></a>
      <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>{menuOpen ? <FiX /> : <FiMenu />}</button>
      <nav className={menuOpen ? "nav-open" : ""} aria-label="Primary navigation">
        <a href="#about" onClick={closeMenu}>About</a><a href="#experience" onClick={closeMenu}>Experience</a><a href="#projects" onClick={closeMenu}>Work</a><a href="#contact" onClick={closeMenu}>Contact</a>
        <a className="nav-resume" href={cv} target="_blank" rel="noreferrer">Resume <FiArrowUpRight /></a>
      </nav>
    </header>

    <main id="top">
      <section className="hero section-wrap">
        <div className="hero-copy"><p className="eyebrow"><span /> Senior Software Engineer · Jakarta</p><h1>I build reliable digital products from interface to production.</h1><p className="hero-intro">I'm Muhammad Burhanudin, a frontend-focused full-stack engineer with 8+ years of experience across fintech, banking, ecommerce, hospitality, and enterprise platforms.</p><div className="hero-actions"><a className="button button-primary" href="#projects">Explore selected work <FiArrowUpRight /></a><a className="button button-secondary" href={cv} download>Download CV <FiDownload /></a></div></div>
        <div className="hero-aside"><div className="availability"><span /> Open to meaningful senior engineering opportunities</div><div className="hero-stat"><strong>8+</strong><span>Years building production software</span></div><div className="hero-stat"><strong>100K+</strong><span>Users supported by financial product flows</span></div><div className="hero-stat"><strong>Web + Mobile</strong><span>End-to-end product ownership</span></div></div>
      </section>

      <section className="section-wrap about-section" id="about"><div className="section-label">01 · About</div><div className="about-grid"><h2>Engineering with a product mindset.</h2><div className="about-copy"><p>I turn complex workflows into products that are clear for users and maintainable for teams. My strongest work sits at the intersection of frontend architecture, mobile engineering, API integration, performance, and production reliability.</p><p>Beyond implementation, I have led frontend initiatives, modernized legacy applications, mentored engineers, shaped technical direction, and partnered closely with product, design, backend, QA, and business stakeholders.</p></div></div><div className="capability-grid"><article><span>01</span><h3>Frontend architecture</h3><p>Scalable React, Next.js, Vue, design systems, state management, RBAC, and performance.</p></article><article><span>02</span><h3>Mobile engineering</h3><p>Production React Native, native integrations, New Architecture, iOS/Android, and CI/CD.</p></article><article><span>03</span><h3>Full-stack delivery</h3><p>Node.js, NestJS, Go, REST, GraphQL, PostgreSQL, Supabase, authentication, and deployment.</p></article></div></section>

      <section className="section-wrap" id="experience"><div className="section-label">02 · Experience</div><div className="section-heading"><h2>Selected experience</h2><p>From hands-on delivery to technical leadership.</p></div><div className="experience-list">{experience.map(item => <article className="experience-item" key={`${item.company}-${item.period}`}><p className="period">{item.period}</p><div><h3>{item.role}</h3><h4>{item.company}</h4></div><div><p>{item.description}</p><div className="tag-row">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></article>)}</div></section>

      <section className="projects-section" id="projects"><div className="section-wrap"><div className="section-label">03 · Selected work</div><div className="section-heading"><h2>Products built for real-world use.</h2><p>Public links are provided where client confidentiality permits.</p></div><div className="project-grid">{projects.map((project,index) => <article className="project-card" key={project.title}><div className="project-image"><img src={project.image} alt={`${project.title} interface`} loading="lazy"/><span>0{index+1}</span></div><div className="project-content"><p className="project-category">{project.category}</p><h3>{project.title}</h3><p>{project.description}</p><div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>{project.href && <a href={project.href} target="_blank" rel="noreferrer">View product <FiArrowUpRight /></a>}</div></article>)}</div></div></section>

      <section className="section-wrap stack-section" id="stack"><div className="section-label">04 · Toolkit</div><div className="section-heading"><h2>Technology I use to ship.</h2><p>A practical toolkit chosen around product needs.</p></div><div className="skills-grid">{skills.map(([Icon,label]) => <div className="skill-item" key={label}><Icon/><span>{label}</span></div>)}</div></section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><p className="eyebrow"><span /> Let's work together</p><h2>Have a complex product problem?</h2><p>I'm open to senior frontend, full-stack, and mobile engineering opportunities where ownership and engineering quality matter.</p><div className="contact-actions"><a className="button button-light" href="mailto:muh.burhanudinn@gmail.com">Start a conversation <FiMail /></a><a href="https://www.linkedin.com/in/mburhanudin/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a><a href="https://github.com/mmburhanudinn" target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a></div></div></section>
    </main>
    <footer className="site-footer section-wrap"><p>© {new Date().getFullYear()} Muhammad Burhanudin</p><p><FiMapPin /> Jakarta, Indonesia</p><a href="#top">Back to top ↑</a></footer>
  </div>;
}
export default App;
