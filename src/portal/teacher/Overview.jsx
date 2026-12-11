import { NOTICES } from "../../data/mockData.js";
import { Badge } from "../ui.jsx";
import { label, periodsPerWeek } from "./helpers.js";

export default function Overview({ t, groups, go }) {
  const count = groups.reduce((n, g) => n + g.students.length, 0);
  const stats = [
    ["Subject", t.subject, t.dept + " department"],
    ["Class groups", groups.length, "Assigned to you"],
    ["Students", count, "Across your classes"],
    ["Periods / week", periodsPerWeek(t, groups), "From your timetable"],
  ];
  return (
    <div className="grid">
      <div className="card prof">
        <div className="av">{t.name.replace(/^(Prof\. Dr\.|Prof\.|Ms\.|Mr\.) /, "")[0]}</div>
        <div><h2 style={{ margin: 0 }}>Welcome, {t.name}</h2><div className="mu">{t.empId} · {t.subject}</div></div>
      </div>
      <div className="grid g4">
        {stats.map((m) => (
          <div className="card" key={m[0]}><div className="mu">{m[0]}</div><div className="big">{m[1]}</div><div className="mu">{m[2]}</div></div>
        ))}
      </div>
      <div className="grid g2">
        <div className="card">
          <h2>Your classes</h2>
          {groups.map((g) => <div className="row" key={g.key}><span>{label(g)}</span><span className="mu">{g.students.length} students</span></div>)}
          <div className="bar" style={{ marginTop: 12 }}>
            <button className="btn" onClick={() => go("attendance")}>Mark attendance</button>
            <button className="btn" onClick={() => go("marks")}>Enter marks</button>
          </div>
        </div>
        <div className="card">
          <h2>Notices</h2>
          {NOTICES.map((n) => (
            <div className="nt" key={n.id}><div>{n.t}</div><div className="mu">{n.d} · <Badge t={n.tag} c="nu" /></div></div>
          ))}
        </div>
      </div>
    </div>
  );
}
