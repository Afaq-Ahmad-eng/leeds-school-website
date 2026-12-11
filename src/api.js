// DEMO ONLY: nothing is sent anywhere. Replace the bodies with a real request, e.g.
// const res = await fetch("https://your-backend/api/applications", { method: "POST",
//   headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
// and return the reference number your server generates.
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export async function submitApplication(data) {
  await wait(600);
  console.log("Application (demo, not sent):", data);
  return { ref: "LSC-ADM-2027-" + Math.floor(10000 + Math.random() * 90000) };
}

export async function submitEnquiry(data) {
  await wait(400);
  console.log("Enquiry (demo, not sent):", data);
  return { ok: true };
}
