import { ArrowDownRight, Github, Linkedin, Mail } from "lucide-react";
import { contact, profile } from "../data/content";

export default function Hero() {
  return (
    <section id="top" className="hero section-shell">
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> Software Engineer <span className="eyebrow-sep">/</span> Jabalpur, India</p>
          <h1>{profile.name}<span className="hero-title">Software Engineer<span className="hero-dash"> — </span><br className="title-break" />Backend &amp; Distributed Systems</span></h1>
          <p className="hero-lead">I build dependable production applications with <strong>Java, Spring Boot, modern frontend technologies, and event-driven systems.</strong> From API design and integrations to debugging live workflows, I work across the software delivery lifecycle.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">View engineering work <ArrowDownRight size={17} /></a>
            <a className="button button-quiet" href={`mailto:${contact.email}`}><Mail size={16} /> Contact</a>
            <a className="icon-link" href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={18} /></a>
            <a className="icon-link" href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={18} /></a>
          </div>
          <p className="availability"><span className="availability-dot" /> Open to software engineering opportunities</p>
        </div>
        <aside className="hero-aside" aria-label="Professional engineering contribution areas">
          <div className="aside-kicker"><span>CONTRIBUTION AREAS</span><span>01 / 02</span></div>
          <div className="aside-role"><span>01 / BACKEND</span><strong>Java · Spring Boot</strong><p>Services, APIs, integrations, and production support.</p></div>
          <div className="aside-rule" />
          <div className="aside-role"><span>02 / FRONTEND</span><strong>React.js · Next.js</strong><p>TypeScript interfaces for customer-facing workflows.</p></div>
          <div className="aside-foot"><span>Collaborative work</span><span>MBG Card India</span></div>
        </aside>
      </div>
      <div className="container hero-bottom">
        <span>Currently contributing at <strong>MBG Card India Pvt. Ltd.</strong></span>
        <span className="hero-scroll">Scroll to explore <ArrowDownRight size={15} /></span>
      </div>
    </section>
  );
}
