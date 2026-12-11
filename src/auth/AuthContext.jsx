import { createContext, useContext, useState } from "react";
import { STUDENTS, TEACHERS } from "../data/mockData.js";

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

const KEY = "leeds-session";
const load = () => {
  try { return JSON.parse(sessionStorage.getItem(KEY)); } catch { return null; }
};

// DEMO ONLY: IDs and passwords are checked in the browser against mockData.
// Replace login() with a real server call (and never ship passwords in the bundle).
export function AuthProvider({ children }) {
  const [user, setUser] = useState(load);

  const login = (role, id, password) => {
    const list = role === "student" ? STUDENTS : TEACHERS;
    const field = role === "student" ? "roll" : "empId";
    const p = list.find((x) => x[field].toLowerCase() === id.trim().toLowerCase());
    if (!p || p.password !== password) return "Invalid ID or password.";
    const u = { role, id: p.id };
    try { sessionStorage.setItem(KEY, JSON.stringify(u)); } catch { /* storage unavailable */ }
    setUser(u);
    return null;
  };

  const logout = () => {
    try { sessionStorage.removeItem(KEY); } catch { /* storage unavailable */ }
    setUser(null);
  };

  const profile = user ? (user.role === "student" ? STUDENTS : TEACHERS).find((x) => x.id === user.id) : null;
  return <Ctx.Provider value={{ user, profile, login, logout }}>{children}</Ctx.Provider>;
}
