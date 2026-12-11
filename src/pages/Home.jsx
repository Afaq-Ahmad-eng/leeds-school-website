import { SCHOOL, LEVELS, FEATURES, ACHIEVEMENT } from "../data/schoolData.js";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <span className="chip">Admissions open · Session {SCHOOL.session}</span>
          <h1>Quality education from Nursery to FSc in Dera Ismail Khan</h1>
          <p>{SCHOOL.name} offers primary and secondary classes, Matriculation, and Intermediate in Pre-Engineering, Pre-Medical, ICS and Arts.</p>
          <div className="cta">
            <a className="btn" href="#apply">Apply for admission</a>
            <a className="btn ghost" href="#programs">Explore programs</a>
          </div>
        </div>
      </section>

      <section className="wrap sec">
        <h2>Our sections</h2>
        <div className="grid3">
          {LEVELS.map((l) => (
            <article className="card" key={l.id}>
              <span className="tag">{l.classes}</span>
              <h3>{l.title}</h3>
              <p>{l.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="alt sec">
        <div className="wrap">
          <h2>Why parents choose Leeds</h2>
          <div className="grid4">
            {FEATURES.map((f) => (
              <div className="card" key={f[1]}><div className="ic">{f[0]}</div><h3>{f[1]}</h3><p>{f[2]}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap sec">
        <div className="card note"><h3>Board results</h3><p>{ACHIEVEMENT}</p></div>
        <div className="band">
          <div><h2 style={{ margin: 0 }}>Ready to join us?</h2><p>Apply online in a few minutes. We will contact you about the entry test.</p></div>
          <a className="btn" href="#apply">Start application</a>
        </div>
      </section>
    </>
  );
}
