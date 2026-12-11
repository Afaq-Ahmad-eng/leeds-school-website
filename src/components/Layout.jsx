import { useState } from "react";
import { SCHOOL } from "../data/schoolData.js";
import { useAuth } from "../auth/AuthContext.jsx";

const LINKS = [["home", "Home"], ["programs", "Programs"], ["admissions", "Admissions"], ["contact", "Contact"]];
const strip = (n) => n.replace(/^(Prof\. Dr\.|Prof\.|Ms\.|Mr\.) /, "");

function ProfileMenu() {
  const { user, profile, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const isStudent = user.role === "student";
  const close = () => setOpen(false);

  return (
    <div className="pm">
      <button className="avb" aria-label="Profile menu" aria-expanded={open} onClick={() => setOpen(!open)}>{strip(profile.name)[0]}</button>
      {open && (
        <>
          <div className="pm-bk" onClick={close} />
          <div className="pm-box">
            <b>{profile.name}</b>
            <span className="tag">{isStudent ? "Student" : "Teacher"}</span>
            <div className="pm-l"><span>{isStudent ? "Roll No" : "Employee ID"}</span><b>{isStudent ? profile.roll : profile.empId}</b></div>
            {isStudent ? (
              <>
                <div className="pm-l"><span>Class</span><b>{profile.cls} – {profile.sec}</b></div>
                <div className="pm-l"><span>Stream</span><b>{profile.stream}</b></div>
              </>
            ) : (
              <>
                <div className="pm-l"><span>Subject</span><b>{profile.subject}</b></div>
                <div className="pm-l"><span>Department</span><b>{profile.dept}</b></div>
              </>
            )}
            <a className="btn sm" href="#portal" onClick={close}>Open my portal</a>
            <button className="btn ghost sm" onClick={() => { close(); logout(); window.location.hash = "home"; }}>Log out</button>
          </div>
        </>
      )}
    </div>
  );
}

export function Header({ route }) {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  return (
    <header className="hd">
      <div className="wrap hd-in">
        <a className="brand" href="#home"><span className="mark">L</span><span>Leeds School &amp; College<small>D.I. Khan</small></span></a>
        <nav className={open ? "open" : ""} onClick={() => setOpen(false)}>
          {LINKS.map(([id, label]) => (
            <a key={id} href={"#" + id} className={route === id ? "on" : ""}>{label}</a>
          ))}
          <a href="#apply" className="btn">Apply Now</a>
        </nav>
        <div className="hd-r">
          {user ? <ProfileMenu /> : <a className="btn ghost sm" href="#login">Login</a>}
          <button className="menu" aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const { user } = useAuth();
  return (
    <footer className="ft">
      <div className="wrap ft-in">
        <div><b>{SCHOOL.name}</b><br />{SCHOOL.city}</div>
        <div>{SCHOOL.phone}<br />{SCHOOL.email}</div>
        <div>{SCHOOL.hours}<br /><a href="#apply">Apply for admission {SCHOOL.session}</a><br />{!user && <a href="#login">Student / Teacher login</a>}</div>
      </div>
      <div className="wrap copy">© {new Date().getFullYear()} {SCHOOL.name}. All rights reserved.</div>
    </footer>
  );
}

export const PageTitle = ({ title, sub }) => (
  <section className="pt"><div className="wrap"><h1>{title}</h1>{sub && <p>{sub}</p>}</div></section>
);
