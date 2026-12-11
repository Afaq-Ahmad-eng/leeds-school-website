import { PageTitle } from "../components/Layout.jsx";
import { LEVELS, STREAMS } from "../data/schoolData.js";

export default function Programs() {
  return (
    <>
      <PageTitle title="Programs" sub="From first steps in school to university preparation." />
      <section className="wrap sec">
        <div className="grid3">
          {LEVELS.map((l) => (
            <article className="card" key={l.id}><span className="tag">{l.classes}</span><h3>{l.title}</h3><p>{l.text}</p></article>
          ))}
        </div>
        <h2 style={{ marginTop: 36 }}>Intermediate streams</h2>
        <p className="mu">Compulsory subjects: English, Urdu, and Islamiyat / Pakistan Studies as per board scheme.</p>
        <div className="grid4">
          {STREAMS.map((s) => (
            <article className="card" key={s.name}>
              <h3>{s.name}</h3>
              <ul>{s.subjects.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="mu"><b>Leads to:</b> {s.goal}</p>
            </article>
          ))}
        </div>
        <div className="band"><div><h2 style={{ margin: 0 }}>Found the right class?</h2><p>Apply online or visit the admission office.</p></div><a className="btn" href="#apply">Apply now</a></div>
      </section>
    </>
  );
}
