import { useMemo, useState } from "react";
import ProfileCard from "./ProfileCard.jsx";
import { groupsFor } from "./teacher/helpers.js";
import Overview from "./teacher/Overview.jsx";
import Classes from "./teacher/Classes.jsx";
import Timetable from "./teacher/Timetable.jsx";
import Attendance from "./teacher/Attendance.jsx";
import Marks from "./teacher/Marks.jsx";

const TABS = [["overview", "Overview"], ["profile", "My Profile"], ["classes", "My Classes"], ["timetable", "Timetable"], ["attendance", "Attendance"], ["marks", "Marks"]];

export default function TeacherPortal({ t }) {
  const [tab, setTab] = useState("overview");
  const [att, setAtt] = useState({});
  const [marks, setMarks] = useState({});
  const groups = useMemo(() => groupsFor(t), [t]);
  const views = {
    overview: <Overview t={t} groups={groups} go={setTab} />,
    profile: (
      <ProfileCard name={t.name} title={"Teacher · " + t.empId} rows={[
        ["Employee ID", t.empId], ["Subject", t.subject], ["Department", t.dept], ["Assigned classes", t.classes.join(", ")], ["Mobile", t.phone],
      ]} />
    ),
    classes: <Classes groups={groups} />,
    timetable: <Timetable t={t} groups={groups} />,
    attendance: <Attendance groups={groups} att={att} setAtt={setAtt} />,
    marks: <Marks t={t} groups={groups} marks={marks} setMarks={setMarks} />,
  };
  return (
    <>
      <div className="tabs">
        {TABS.map((x) => <button key={x[0]} className={"btn" + (tab === x[0] ? " on" : "")} onClick={() => setTab(x[0])}>{x[1]}</button>)}
      </div>
      {views[tab]}
    </>
  );
}
