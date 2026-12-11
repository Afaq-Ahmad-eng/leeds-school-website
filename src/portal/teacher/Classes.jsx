import { useState } from "react";
import { Badge, Empty, Sel, stC } from "../ui.jsx";
import { label } from "./helpers.js";

export default function Classes({ groups }) {
  const [gl, setGl] = useState(groups[0] ? label(groups[0]) : "");
  const [q, setQ] = useState("");
  const g = groups.find((x) => label(x) === gl);
  if (!g) return <Empty m="No classes assigned yet." />;
  const list = g.students.filter((s) => !q || (s.name + s.roll).toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <div className="bar">
        <Sel v={gl} set={setGl} opts={groups.map(label)} />
        <input className="in" placeholder="Search name or roll no." value={q} onChange={(e) => setQ(e.target.value)} style={{ flex: 1, minWidth: 160 }} />
      </div>
      <div className="tw">
        <table>
          <thead><tr><th>Roll No</th><th>Name</th><th>Section</th><th>Guardian phone</th><th>Admission</th></tr></thead>
          <tbody>
            {list.map((s) => (
              <tr key={s.id}><td>{s.roll}</td><td><b>{s.name}</b></td><td>{s.sec}</td><td>{s.phone}</td><td><Badge t={s.status} c={stC(s.status)} /></td></tr>
            ))}
          </tbody>
        </table>
        {!list.length && <Empty m="No students match your search." />}
      </div>
      <div className="mu" style={{ marginTop: 8 }}>{list.length} of {g.students.length} students</div>
    </div>
  );
}
