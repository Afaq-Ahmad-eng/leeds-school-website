import { useState } from "react";
import { SUBJ, mark, grade } from "../../data/mockData.js";
import { Badge, Empty, Sel } from "../ui.jsx";
import { label } from "./helpers.js";

const TERMS = ["Mid-Term", "Final Term", "Pre-Board"];

export default function Marks({ t, groups, marks, setMarks }) {
  const [gl, setGl] = useState(groups[0] ? label(groups[0]) : "");
  const [term, setTerm] = useState(TERMS[0]);
  const [saved, setSaved] = useState(false);
  const g = groups.find((x) => label(x) === gl);
  if (!g) return <Empty m="No classes assigned yet." />;

  const idx = SUBJ[g.stream].indexOf(t.subject);
  const keyOf = (s) => term + "|" + s.id + "|" + t.subject;
  const valOf = (s) => (keyOf(s) in marks ? marks[keyOf(s)] : String(mark(s.id + term.length, idx + 1)));
  const edit = (s, v) => {
    if (v !== "" && (isNaN(v) || v < 0 || v > 100)) return;
    setMarks({ ...marks, [keyOf(s)]: v });
    setSaved(false);
  };
  const nums = g.students.map(valOf).filter((v) => v !== "").map(Number);
  const avg = nums.length ? (nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(1) : "—";

  return (
    <div>
      <div className="bar">
        <Sel v={gl} set={(v) => { setGl(v); setSaved(false); }} opts={groups.map(label)} />
        <Sel v={term} set={(v) => { setTerm(v); setSaved(false); }} opts={TERMS} />
        <Badge t={"Class average " + avg} c="nu" />
      </div>
      <div className="tw">
        <table>
          <thead><tr><th>Roll</th><th>Name</th><th>{t.subject} (out of 100)</th><th>Grade</th></tr></thead>
          <tbody>
            {g.students.map((s) => {
              const v = valOf(s);
              const gr = v === "" ? null : grade(Number(v));
              return (
                <tr key={s.id}>
                  <td>{s.roll}</td><td><b>{s.name}</b></td>
                  <td><input className="in" type="number" min="0" max="100" value={v} onChange={(e) => edit(s, e.target.value)} style={{ width: 90 }} /></td>
                  <td>{gr ? <Badge t={gr[0]} c={gr[1]} /> : "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="bar" style={{ marginTop: 12 }}>
        <button className="btn p" onClick={() => setSaved(true)}>Save marks</button>
        {saved && <span className="mu">✅ Saved for this session (demo — not stored permanently)</span>}
      </div>
    </div>
  );
}
