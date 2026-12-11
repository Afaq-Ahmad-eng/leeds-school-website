import { useState } from "react";
import { PageTitle } from "../components/Layout.jsx";
import { SCHOOL, STEPS, DOCS, DATES, FEES, FAQS } from "../data/schoolData.js";

export default function Admissions() {
  const [open, setOpen] = useState(0);
  return (
    <>
      <PageTitle title={"Admissions " + SCHOOL.session} sub="How to apply, what to bring, important dates and fees." />
      <section className="wrap sec">
        <h2>How to apply</h2>
        <div className="grid4">
          {STEPS.map((s, i) => (
            <div className="card" key={s[0]}><div className="num">{i + 1}</div><h3>{s[0]}</h3><p>{s[1]}</p></div>
          ))}
        </div>

        <div className="grid2" style={{ marginTop: 32 }}>
          <div className="card"><h3>Documents required</h3><ul>{DOCS.map((d) => <li key={d}>{d}</li>)}</ul></div>
          <div className="card"><h3>Important dates</h3>
            {DATES.map((d) => <div className="row" key={d[0]}><span>{d[0]}</span><b>{d[1]}</b></div>)}
          </div>
        </div>

        <h2 style={{ marginTop: 32 }}>Fee structure</h2>
        <div className="tw">
          <table>
            <thead><tr><th>Class</th><th>Monthly tuition</th><th>One-time admission fee</th></tr></thead>
            <tbody>{FEES.map((f) => <tr key={f[0]}><td>{f[0]}</td><td>Rs {f[1].toLocaleString()}</td><td>Rs {f[2].toLocaleString()}</td></tr>)}</tbody>
          </table>
        </div>

        <h2 style={{ marginTop: 32 }}>Frequently asked questions</h2>
        {FAQS.map((f, i) => (
          <div className="faq" key={f[0]}>
            <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>{f[0]}<span>{open === i ? "−" : "+"}</span></button>
            {open === i && <p>{f[1]}</p>}
          </div>
        ))}
        <div className="band"><div><h2 style={{ margin: 0 }}>Apply for {SCHOOL.session}</h2><p>It takes about five minutes.</p></div><a className="btn" href="#apply">Apply online</a></div>
      </section>
    </>
  );
}
