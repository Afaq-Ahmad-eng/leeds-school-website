import { useState } from "react";
import { PageTitle } from "../components/Layout.jsx";
import { useAuth } from "../auth/AuthContext.jsx";

export default function Login() {
  const { login } = useAuth();
  const [role, setRole] = useState("student");
  const [id, setId] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const student = role === "student";

  const submit = (e) => {
    e.preventDefault();
    const msg = login(role, id, pw);
    if (msg) setErr(msg);
    else window.location.hash = "portal";
  };

  return (
    <>
      <PageTitle title="Login" sub="Students and teachers sign in to see their own portal." />
      <section className="wrap sec">
        <form className="card form lg" onSubmit={submit} noValidate>
          <div className="seg2">
            <button type="button" className={student ? "on" : ""} onClick={() => { setRole("student"); setErr(""); }}>Student</button>
            <button type="button" className={!student ? "on" : ""} onClick={() => { setRole("teacher"); setErr(""); }}>Teacher</button>
          </div>
          <div className="fld">
            <label htmlFor="lid">{student ? "Roll number" : "Employee ID"}</label>
            <input id="lid" value={id} placeholder={student ? "LSC-1011" : "EMP-101"} onChange={(e) => setId(e.target.value)} autoComplete="username" />
          </div>
          <div className="fld">
            <label htmlFor="lpw">Password</label>
            <input id="lpw" type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" />
          </div>
          {err && <div className="err" style={{ marginBottom: 10 }}>{err}</div>}
          <button className="btn" type="submit" style={{ width: "100%" }}>Sign in</button>
          <p className="mu demo">Demo only — Student: LSC-1011 / leeds133 · Teacher: EMP-101 / teach123. Remove this hint before going live.</p>
        </form>
      </section>
    </>
  );
}
