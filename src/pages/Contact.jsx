import { useState } from "react";
import { PageTitle } from "../components/Layout.jsx";
import { SCHOOL } from "../data/schoolData.js";
import { submitEnquiry } from "../api.js";

export default function Contact() {
  const [f, setF] = useState({ name: "", phone: "", msg: "" });
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(false);

  const send = async (ev) => {
    ev.preventDefault();
    if (f.name.trim().length < 3 || !/^03\d{2}-?\d{7}$/.test(f.phone) || f.msg.trim().length < 5) {
      setErr("Please enter your name, a mobile number (03XX-XXXXXXX) and your message.");
      return;
    }
    setErr("");
    await submitEnquiry(f);
    setSent(true);
  };

  return (
    <>
      <PageTitle title="Contact us" sub="Visit the admission office or send us a message." />
      <section className="wrap sec grid2">
        <div className="card">
          <h3>Admission office</h3>
          <div className="row"><span>Address</span><b>{SCHOOL.address}</b></div>
          <div className="row"><span>Phone</span><b>{SCHOOL.phone}</b></div>
          <div className="row"><span>Email</span><b>{SCHOOL.email}</b></div>
          <div className="row"><span>Office hours</span><b>{SCHOOL.hours}</b></div>
        </div>
        <form className="card form" onSubmit={send} noValidate>
          <h3>Send an enquiry</h3>
          {sent ? <p>✅ Thank you. We will call you back soon.</p> : (
            <>
              <div className="fld"><label htmlFor="n">Your name</label><input id="n" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></div>
              <div className="fld"><label htmlFor="p">Mobile number</label><input id="p" type="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} placeholder="03XX-XXXXXXX" /></div>
              <div className="fld"><label htmlFor="m">Message</label><textarea id="m" rows="4" value={f.msg} onChange={(e) => setF({ ...f, msg: e.target.value })} /></div>
              {err && <span className="err">{err}</span>}
              <button className="btn" type="submit">Send</button>
            </>
          )}
        </form>
      </section>
    </>
  );
}
