import { useEffect, useState } from "react";
import { Header, Footer } from "./components/Layout.jsx";
import { useAuth } from "./auth/AuthContext.jsx";
import Home from "./pages/Home.jsx";
import Programs from "./pages/Programs.jsx";
import Admissions from "./pages/Admissions.jsx";
import Apply from "./pages/Apply.jsx";
import Contact from "./pages/Contact.jsx";
import Login from "./pages/Login.jsx";
import Portal from "./pages/Portal.jsx";

const ROUTES = { home: Home, programs: Programs, admissions: Admissions, apply: Apply, contact: Contact, login: Login, portal: Portal };
const read = () => (window.location.hash.slice(1) in ROUTES ? window.location.hash.slice(1) : "home");

export default function App() {
  const [route, setRoute] = useState(read);
  const { user } = useAuth();
  useEffect(() => {
    const on = () => { setRoute(read()); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);

  let Page = ROUTES[route];
  if (route === "portal" && !user) Page = Login;   // portal is private
  if (route === "login" && user) Page = Portal;    // already signed in

  return (
    <>
      <Header route={route} />
      <main><Page /></main>
      <Footer />
    </>
  );
}
