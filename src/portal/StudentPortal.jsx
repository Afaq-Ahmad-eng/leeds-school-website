import { useState } from "react";
import ProfileCard from "./ProfileCard.jsx";
import Overview from "./student/Overview.jsx";
import StudentTimetable from "./student/Timetable.jsx";
import Attendance from "./student/Attendance.jsx";
import Results from "./student/Results.jsx";
import Fees from "./student/Fees.jsx";

const TABS = [["overview", "Overview"], ["profile", "My Profile"], ["timetable", "Timetable"], ["attendance", "Attendance"], ["results", "Results"], ["fees", "Fees"]];

export default function StudentPortal({ s }) {
  const [tab, setTab] = useState("overview");
  const views = {
    overview: <Overview s={s} go={setTab} />,
    profile: (
      <ProfileCard name={s.name} title={"Student · " + s.roll} rows={[
        ["Roll number", s.roll], ["Father", s.father], ["Class", s.cls + " – Section " + s.sec], ["Stream", s.stream],
        ["Admission status", s.status], ["Guardian phone", s.phone], ["Address", s.addr],
      ]} />
    ),
    timetable: <StudentTimetable s={s} />,
    attendance: <Attendance s={s} />,
    results: <Results s={s} />,
    fees: <Fees s={s} />,
  };
  return (
    <>
      <div className="tabs">
        {TABS.map((t) => <button key={t[0]} className={"btn" + (tab === t[0] ? " on" : "")} onClick={() => setTab(t[0])}>{t[1]}</button>)}
      </div>
      {views[tab]}
    </>
  );
}
