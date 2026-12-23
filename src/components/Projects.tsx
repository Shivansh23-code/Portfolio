import { ArrowUpRight, Github } from "lucide-react";
import { caseStudies, projects } from "../data/content";

export default function Projects() {
  return (
    <>
      <section id="work" className="case-section section-shell">
        <div className="container">
          <div className="section-heading case-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> Professional contributions · MBG Card India</p>
            <h2>Engineering across<br />services and products.</h2>
          </div>
          <div className="case-list">
            {caseStudies.map((study) => (
              <article id={study.id} className="case-study" key={study.id}>
                <div className="case-main">
                  <div className="case-number">{study.number}</div>
                  <div className="case-copy">
                    <h3>{study.title}</h3>
                    <p>{study.intro}</p>
                    <h4>My contributions</h4>
                    <p>{study.contribution}</p>
                    {study.technologyGroups ? (
                      <div className="case-tech-groups">
                        {study.technologyGroups.map((group) => (
                          <div className="case-tech-group" key={group.label}>
                            <span>{group.label}</span>
                            <div className="tag-list">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="tag-list">{study.stack.map((item) => <span key={item}>{item}</span>)}</div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="projects" className="projects-section section-shell">
        <div className="container">
          <div className="section-heading project-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> Selected projects</p>
            <h2>Selected personal<br />projects.</h2>
            <p className="heading-note">Independent projects with source available for review. Status is shown as implemented.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.name}>
                <div className="project-visual" aria-label={`${project.visual.label}: ${project.visual.steps.join(", ")}`}>
                  <span className="project-visual-label">{project.visual.label}</span>
                  <div className="project-flow">{project.visual.steps.map((step, stepIndex) => <div className="project-flow-step" key={step}><span>0{stepIndex + 1}</span><strong>{step}</strong></div>)}</div>
                </div>
                <div className="project-card-top"><span className="project-subtitle">{project.subtitle}</span><span className="project-mark" aria-hidden="true">{project.name.slice(0, 1)}</span></div>
                <h3>{project.name}</h3><p className="project-blurb">{project.summary}</p>
                <ul className="project-engineering">{project.engineering.map((item) => <li key={item}>{item}</li>)}</ul>
                <p className="project-status">{project.status}</p>
                <div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                <div className="project-links">{project.links.map((link) => <a href={link.href} key={link.label} target="_blank" rel="noreferrer">{link.label === "Source code" || link.label === "Backend" ? <Github size={15} /> : <ArrowUpRight size={15} />}{link.label}</a>)}</div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
