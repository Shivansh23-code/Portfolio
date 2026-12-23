import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "../data/content";

export default function About() {
  return (
    <section id="impact" className="impact-section section-shell">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow"><span className="eyebrow-line" /> Production engineering</p>
          <h2>Production work,<br />delivered collaboratively.</h2>
          <p className="heading-note">These are engineering contributions made within product teams. The products and their underlying systems belong to MBG Card India.</p>
        </div>
        <div className="impact-grid">
          {caseStudies.slice(0, 2).map((study) => (
            <a className="impact-card" href={`#${study.id}`} key={study.id}>
              <span className="card-index">{study.number} / PROFESSIONAL CONTRIBUTION</span>
              <h3>{study.title}</h3>
              <p>{study.intro}</p>
              <span className="card-more">Explore case study <ArrowUpRight size={16} /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
