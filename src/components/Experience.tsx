import { experience } from "../data/content";

export default function Experience() {
  return (
    <section id="experience" className="section-shell">
      <div className="container two-column-section">
        <div className="section-heading sticky-heading">
          <p className="eyebrow"><span className="eyebrow-line" /> Professional experience</p>
          <h2>Engineering in<br />the real world.</h2>
          <p className="heading-note">Building, integrating, debugging, and improving software that supports day-to-day business operations.</p>
        </div>
        <div className="experience-list">
          {experience.map((job, index) => (
            <article className="experience-item" key={job.company}>
              <div className="experience-top"><span className="card-index">0{index + 1}</span><span className={job.current ? "role-status current" : "role-status"}>{job.current ? "CURRENT" : "INTERNSHIP"}</span></div>
              <h3>{job.title}</h3>
              <p className="company-line">{job.company} <span>·</span> {job.location}</p>
              <p className="job-period">{job.period}</p>
              <ul>{job.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
              <div className="tag-list">{job.stack.map((item) => <span key={item}>{item}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
