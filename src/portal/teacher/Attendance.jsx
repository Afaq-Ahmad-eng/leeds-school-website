import { useState } from "react";
import { Badge, Empty, Sel } from "../ui.jsx";
import { label } from "./helpers.js";

const OPTS = [["P", "Present"], ["A", "Absent"], ["L", "Leave"]];

export default function Attendance({ groups, att, setAtt }) {
  const [gl, setGl] = useState(groups[0] ? label(groups[0]) : "");
  const [saved, setSaved] = useState(false);
  const g = groups.find((x) => label(x) === gl);
  if (!g) return <Empty m="No classes assigned yet." />;
  const val = (s) => att[s.id] || "P";
  const cnt = (k) => g.students.filter((s) => val(s) === k).length;
  const mark = (s, v) => { setAtt({ ...att, [s.id]: v }); setSaved(false); };

  return (
    <div>
      <div className="bar">
        <Sel v={gl} set={(v) => { setGl(v); setSaved(false); }} opts={groups.map(label)} />
        <span className="mu">{new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}</span>
        <Badge t={"Present " + cnt("P")} c="ok" /><Badge t={"Absent " + cnt("A")} c="er" /><Badge t={"Leave " + cnt("L")} c="wa" />
      </div>
      <div className="tw">
        <table>
          <thead><tr><th>Roll</th><th>Name</th><th>Status</th></tr></thead>
          <tbody>
            {g.students.map((s) => (
              <tr key={s.id}>
                <td>{s.roll}</td><td>{s.name}</td>
                <td><div className="seg">{OPTS.map((o) => <button key={o[0]} className={val(s) === o[0] ? o[0] : ""} onClick={() => mark(s, o[0])}>{o[1]}</button>)}</div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bar" style={{ marginTop: 12 }}>
        <button className="btn p" onClick={() => setSaved(true)}>Save attendance</button>
        {saved && <span className="mu">✅ Saved for this session (demo — not stored permanently)</span>}
      </div>
    </div>
  );
}
