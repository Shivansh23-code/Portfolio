import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { contact } from "../data/content";

export default function Contact() {
  return (
    <section id="contact" className="contact-section section-shell">
      <div className="container contact-layout">
        <div><p className="eyebrow"><span className="eyebrow-line" /> Contact</p><h2>Have a thoughtful<br />engineering problem?</h2><p className="contact-copy">I’m open to software engineering opportunities and conversations about backend systems, integrations, and product engineering.</p></div>
        <div className="contact-panel"><a className="contact-email" href={`mailto:${contact.email}`}><span><Mail size={17} /> Email</span><strong>{contact.email}</strong><ArrowUpRight /></a><a className="contact-social" href={contact.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={16} /></a><a className="contact-social" href={contact.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={16} /></a><p className="resume-note">Résumé PDF is not present in the repository yet.</p></div>
      </div>
    </section>
  );
}
