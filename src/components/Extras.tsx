import { Award, GraduationCap, Trophy } from "lucide-react";
import { achievements, education } from "../data/content";

export default function Extras() {
  return (
    <section id="education" className="education-section section-shell">
      <div className="container education-layout">
        <div className="section-heading"><p className="eyebrow"><span className="eyebrow-line" /> Education &amp; achievements</p><h2>Grounded in<br />computer science.</h2></div>
        <div>
          <article className="education-card"><span className="education-icon"><GraduationCap /></span><div><p className="card-index">CLASS OF {education.year}</p><h3>{education.degree}</h3><p>{education.school}</p></div><strong className="gpa">{education.gpa}<small>CGPA</small></strong></article>
          <div className="achievement-list">{achievements.map((item, index) => <article key={item.title}><span className="achievement-icon">{index === 0 ? <Trophy /> : <Award />}</span><div><h3>{item.title}</h3><p>{item.detail}</p></div></article>)}</div>
        </div>
      </div>
    </section>
  );
}
