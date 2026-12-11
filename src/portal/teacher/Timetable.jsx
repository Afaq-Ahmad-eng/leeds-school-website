import { DAYS, PER } from "../../data/mockData.js";
import { label, slotFor } from "./helpers.js";

export default function Timetable({ t, groups }) {
  return (
    <div className="card">
      <h2>My Weekly Timetable — {t.subject}</h2>
      <div className="tw">
        <table className="tt">
          <thead><tr><th>Period</th>{DAYS.map((d) => <th key={d}>{d}</th>)}</tr></thead>
          <tbody>
            {PER.map((p, i) => (
              <tr key={p}>
                <td><b>{p}</b></td>
                {DAYS.map((d, j) => {
                  const g = slotFor(t, groups, i, j);
                  return <td key={d}>{g ? <><b>{t.subject}</b>{label(g)}</> : <span className="mu">Free</span>}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
