import { PageTitle } from "../components/Layout.jsx";
import { useAuth } from "../auth/AuthContext.jsx";
import StudentPortal from "../portal/StudentPortal.jsx";
import TeacherPortal from "../portal/TeacherPortal.jsx";

export default function Portal() {
  const { user, profile } = useAuth();
  const student = user.role === "student";
  return (
    <>
      <PageTitle title={student ? "Student Portal" : "Teacher Portal"} sub={"Signed in as " + profile.name + " — you can only see your own records."} />
      <div className="portal">{student ? <StudentPortal s={profile} /> : <TeacherPortal t={profile} />}</div>
    </>
  );
}
