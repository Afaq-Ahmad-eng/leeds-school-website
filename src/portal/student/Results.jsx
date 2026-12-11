import { useState } from "react";
import { TERMS, resultFor, grade } from "../../data/mockData.js";
import { Badge, Sel } from "../ui.jsx";

export default function Results({ s }) {
  const [term, setTerm] = useState(TERMS[0]);
  const r = resultFor(s, term);

  return (
    <div className="grid">
      <div className="grid g4">
        {TERMS.map((t) => {
          const x = resultFor(s, t);
          return (
            <div className="card" key={t}>
              <div className="mu">{t}</div>
              <div className="big">{x.pct.toFixed(1)}%</div>
              <Badge t={"Grade " + x.gr[0]} c={x.gr[1]} />
            </div>
          );
        })}
      </div>
      <div className="card">
        <div className="bar">
          <h2 style={{ margin: 0, flex: 1 }}>Marks Sheet — {term}</h2>
          <Sel v={term} set={setTerm} opts={TERMS} />
        </div>
        <div className="tw">
          <table>
            <thead><tr><th>Subject</th><th>Obtained</th><th>Total</th><th>Performance</th><th>Grade</th></tr></thead>
            <tbody>
              {r.subs.map((sub, i) => {
                const g = grade(r.m[i]);
                return (
                  <tr key={sub}>
                    <td><b>{sub}</b></td><td>{r.m[i]}</td><td>100</td>
                    <td><div className="pbar"><i style={{ width: r.m[i] + "%" }} /></div></td>
                    <td><Badge t={g[0]} c={g[1]} /></td>
                  </tr>
                );
              })}
              <tr>
                <td><b>Total</b></td><td><b>{r.total}</b></td><td><b>{r.subs.length * 100}</b></td>
                <td>{r.pct.toFixed(1)}%</td><td><Badge t={r.gr[0]} c={r.gr[1]} /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
