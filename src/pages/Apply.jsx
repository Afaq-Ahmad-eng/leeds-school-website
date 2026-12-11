import { useState } from "react";
import { PageTitle } from "../components/Layout.jsx";
import { SCHOOL, APPLY_CLASSES, INTER_STREAMS } from "../data/schoolData.js";
import { submitApplication } from "../api.js";

const EMPTY = { child: "", gender: "", dob: "", bform: "", father: "", cnic: "", phone: "", email: "", cls: "", stream: "", prevSchool: "", prevResult: "", note: "" };
const ID = /^\d{5}-?\d{7}-?\d$/;

function validate(f) {
  const e = {};
  if (f.child.trim().length < 3) e.child = "Enter the child's full name";
  if (!f.gender) e.gender = "Select gender";
  if (!f.dob) e.dob = "Enter date of birth";
  else if (new Date(f.dob) > new Date()) e.dob = "Date of birth cannot be in the future";
  if (!ID.test(f.bform)) e.bform = "B-Form number: 13 digits (e.g. 12101-1234567-1)";
  if (f.father.trim().length < 3) e.father = "Enter father / guardian name";
  if (f.cnic && !ID.test(f.cnic)) e.cnic = "CNIC: 13 digits (e.g. 12101-1234567-1)";
  if (!/^03\d{2}-?\d{7}$/.test(f.phone)) e.phone = "Mobile number format: 03XX-XXXXXXX";
  if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Enter a valid email";
  if (!f.cls) e.cls = "Select the class";
  if ((f.cls === "1st Year" || f.cls === "2nd Year") && !f.stream) e.stream = "Select a stream";
  if (f.prevResult && (isNaN(f.prevResult) || f.prevResult < 0 || f.prevResult > 100)) e.prevResult = "Enter a percentage from 0 to 100";
  return e;
}

export default function Apply() {
  const [f, setF] = useState(EMPTY);
  const [e, setE] = useState({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);
  const set = (k, v) => setF({ ...f, [k]: v });
  const inter = f.cls === "1st Year" || f.cls === "2nd Year";

  const submit = async (ev) => {
    ev.preventDefault();
    const errs = validate(f);
    setE(errs);
    if (Object.keys(errs).length) return;
    setBusy(true);
    const res = await submitApplication(f);
    setBusy(false);
    setDone({ ref: res.ref, data: f });
  };

  if (done) {
    return (
      <>
        <PageTitle title="Application received" />
        <section className="wrap sec">
          <div className="card ok-card">
            <div className="ic">✅</div>
            <h2>Thank you, {done.data.father}</h2>
            <p>Application for <b>{done.data.child}</b> — {done.data.cls}{done.data.stream ? " (" + done.data.stream + ")" : ""}</p>
            <p>Your reference number</p>
            <div className="ref">{done.ref}</div>
            <p className="mu">Keep this number. The admission office will contact you on {done.data.phone} about the entry test. Bring the original documents listed on the Admissions page.</p>
            <div className="cta noprint">
              <button className="btn" onClick={() => window.print()}>Print acknowledgement</button>
              <button className="btn ghost" onClick={() => { setDone(null); setF(EMPTY); }}>Submit another application</button>
            </div>
          </div>
        </section>
      </>
    );
  }

  const field = (k, label, props = {}) => (
    <div className="fld">
      <label htmlFor={k}>{label}</label>
      <input id={k} value={f[k]} onChange={(ev) => set(k, ev.target.value)} {...props} />
      {e[k] && <span className="err">{e[k]}</span>}
    </div>
  );
  const select = (k, label, opts) => (
    <div className="fld">
      <label htmlFor={k}>{label}</label>
      <select id={k} value={f[k]} onChange={(ev) => set(k, ev.target.value)}>
        <option value="">Select…</option>
        {opts.map((o) => <option key={o}>{o}</option>)}
      </select>
      {e[k] && <span className="err">{e[k]}</span>}
    </div>
  );

  return (
    <>
      <PageTitle title="Apply for admission" sub={"Session " + SCHOOL.session + " · Fields marked with * are required"} />
      <section className="wrap sec">
        <form className="card form" onSubmit={submit} noValidate>
          <h3>Child's details</h3>
          <div className="grid2">
            {field("child", "Child's full name *", { placeholder: "As on B-Form" })}
            {select("gender", "Gender *", ["Male", "Female"])}
            {field("dob", "Date of birth *", { type: "date" })}
            {field("bform", "B-Form number *", { placeholder: "12101-1234567-1" })}
          </div>
          <h3>Class applying for</h3>
          <div className="grid2">
            {select("cls", "Class *", APPLY_CLASSES)}
            {inter && select("stream", "Stream *", INTER_STREAMS)}
            {field("prevSchool", "Previous school (if any)")}
            {field("prevResult", "Last result (%)", { inputMode: "decimal", placeholder: "e.g. 78" })}
          </div>
          <h3>Parent / guardian</h3>
          <div className="grid2">
            {field("father", "Father / guardian name *")}
            {field("cnic", "Guardian CNIC", { placeholder: "12101-1234567-1" })}
            {field("phone", "Mobile number *", { type: "tel", placeholder: "03XX-XXXXXXX" })}
            {field("email", "Email (optional)", { type: "email" })}
          </div>
          <div className="fld">
            <label htmlFor="note">Anything else we should know?</label>
            <textarea id="note" rows="3" value={f.note} onChange={(ev) => set("note", ev.target.value)} />
          </div>
          <button className="btn" type="submit" disabled={busy}>{busy ? "Submitting…" : "Submit application"}</button>
        </form>
      </section>
    </>
  );
}
