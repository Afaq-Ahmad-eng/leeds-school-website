import { SUBJ } from "../../data/mockData.js";
import Grid from "../Timetable.jsx";

export default function StudentTimetable({ s }) {
  return (
    <div className="card">
      <h2>Weekly Timetable — {s.cls}{s.stream !== "General" ? " (" + s.stream + ")" : ""}, Section {s.sec}</h2>
      <Grid subs={SUBJ[s.stream]} />
    </div>
  );
}
