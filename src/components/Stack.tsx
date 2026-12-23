import { stack } from "../data/content";

export default function Stack() {
  return (
    <section id="expertise" className="expertise-section section-shell">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow"><span className="eyebrow-line" /> Technical expertise</p>
          <h2>Tools I use to<br />solve real problems.</h2>
          <p className="heading-note">Grouped by the kind of engineering work they support.</p>
        </div>
        <div className="expertise-list">{stack.map((group, index) => <article className="expertise-row" key={group.layer}><span className="card-index">0{index + 1}</span><h3>{group.layer}</h3><div className="expertise-items">{group.items.map((item) => <span key={item}>{item}</span>)}</div></article>)}</div>
      </div>
    </section>
  );
}
