import { STUDENTS, SUBJ, DAYS, PER } from "../../data/mockData.js";

// Only the classes/streams this teacher is assigned to AND whose syllabus includes the teacher's subject.
export const groupsFor = (t) => {
  const map = {};
  STUDENTS.filter((s) => t.classes.includes(s.cls) && SUBJ[s.stream].includes(t.subject)).forEach((s) => {
    const k = s.cls + "|" + s.stream;
    (map[k] = map[k] || { key: k, cls: s.cls, stream: s.stream, students: [] }).students.push(s);
  });
  return Object.values(map);
};
export const label = (g) => g.cls + (g.stream === "General" ? "" : " · " + g.stream);
export const slotFor = (t, groups, i, j) =>
  groups.find((g) => { const subs = SUBJ[g.stream]; return subs[(i + j) % subs.length] === t.subject; });
export const periodsPerWeek = (t, groups) =>
  PER.reduce((n, _, i) => n + DAYS.filter((_, j) => slotFor(t, groups, i, j)).length, 0);
