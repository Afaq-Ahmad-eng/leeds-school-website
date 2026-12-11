import { SUBJ, NOTICES, FEE, FEES, attendanceFor, resultFor } from "../../data/mockData.js";
import { Badge } from "../ui.jsx";

const DATES = ["14 Dec", "15 Dec", "16 Dec", "17 Dec", "18 Dec"];

export default function Overview({ s, go }) {
  const days = attendanceFor(s.id);
  const apct = Math.round((days.filter((d) => d.st === "P").length / days.length) * 100);
  const r = resultFor(s, "Mid-Term");
  const fee = FEES.find((f) => f.id === s.id);
  const stats = [
    ["Attendance (last 5 weeks)", apct + "%", apct >= 75 ? "Good standing" : "Below 75% requirement"],
    ["Latest result (Mid-Term)", r.pct.toFixed(1) + "%", "Grade " + r.gr[0]],
    ["December fee", "Rs " + FEE[s.cls].toLocaleString(), fee ? fee.fs : "Pending"],
    ["Class", s.cls + " – " + s.sec, s.stream],
  ];

  return (
    <div className="grid">
      <div className="card prof">
        <div className="av">{s.name[0]}</div>
        <div>
          <h2 style={{ margin: 0 }}>Welcome, {s.name.split(" ")[0]}</h2>
          <div className="mu">Roll No {s.roll} · Father: {s.father}</div>
        </div>
      </div>
      <div className="grid g4">
        {stats.map((m) => (
          <div className="card" key={m[0]}>
            <div className="mu">{m[0]}</div>
            <div className="big">{m[1]}</div>
            <div className="mu">{m[2]}</div>
          </div>
        ))}
      </div>
      <div className="grid g2">
        <div className="card">
          <h2>Mid-Term Datesheet</h2>
          {SUBJ[s.stream].map((sub, i) => (
            <div className="row" key={sub}><span>{sub}</span><span className="mu">{DATES[i]} · 9:00 AM</span></div>
          ))}
        </div>
        <div className="card">
          <h2>Notices</h2>
          {NOTICES.map((n) => (
            <div className="nt" key={n.id}>
              <div>{n.t}</div>
              <div className="mu">{n.d} · <Badge t={n.tag} c="nu" /></div>
            </div>
          ))}
          <div className="bar" style={{ marginTop: 12 }}>
            <button className="btn" onClick={() => go("fees")}>View fee challans</button>
            <button className="btn" onClick={() => go("results")}>View results</button>
          </div>
        </div>
      </div>
    </div>
  );
}
