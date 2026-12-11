import { attendanceFor } from "../../data/mockData.js";
import { Badge } from "../ui.jsx";

const LABEL = { P: "Present", A: "Absent", L: "Leave" };

export default function Attendance({ s }) {
  const days = attendanceFor(s.id);
  const n = (k) => days.filter((d) => d.st === k).length;
  const pct = Math.round((n("P") / days.length) * 100);

  return (
    <div className="grid">
      <div className="grid g4">
        <div className="card"><div className="mu">Attendance</div><div className="big">{pct}%</div><Badge t={pct >= 75 ? "Eligible for exams" : "Shortage"} c={pct >= 75 ? "ok" : "er"} /></div>
        <div className="card"><div className="mu">Present</div><div className="big">{n("P")}</div></div>
        <div className="card"><div className="mu">Absent</div><div className="big">{n("A")}</div></div>
        <div className="card"><div className="mu">Leave</div><div className="big">{n("L")}</div></div>
      </div>
      <div className="card">
        <h2>Daily record (last 5 weeks)</h2>
        <div className="days">
          {days.map((d) => (
            <div key={d.date.toISOString()} className={"dy " + d.st} title={LABEL[d.st]}>
              <b>{d.date.getDate()}</b>
              {d.date.toLocaleDateString("en-GB", { month: "short" })} · {d.st}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
