import { useState } from "react";
import { FEE, FEES } from "../../data/mockData.js";
import { Badge, Modal, feeC } from "../ui.jsx";

export default function Fees({ s }) {
  const [view, setView] = useState(null);
  const amount = FEE[s.cls];
  const dec = FEES.find((f) => f.id === s.id);
  const rows = [
    { month: "October", due: "15 Oct 2026", fs: "Paid", challan: "CH-26" + (900 + s.id) },
    { month: "November", due: "15 Nov 2026", fs: "Paid", challan: "CH-26" + (1000 + s.id) },
    { month: "December", due: "15 Dec 2026", fs: dec ? dec.fs : "Pending", challan: dec ? dec.challan : "CH-26" + (1200 + s.id) },
  ].map((r) => ({ ...r, amount }));
  const outstanding = rows.filter((r) => r.fs !== "Paid").reduce((a, r) => a + r.amount, 0);

  return (
    <div className="grid">
      <div className="grid g4">
        <div className="card"><div className="mu">Monthly fee</div><div className="big">Rs {amount.toLocaleString()}</div></div>
        <div className="card"><div className="mu">Outstanding</div><div className="big">Rs {outstanding.toLocaleString()}</div></div>
      </div>
      <div className="tw">
        <table>
          <thead><tr><th>Challan</th><th>Month</th><th>Amount</th><th>Due</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.challan}>
                <td>{r.challan}</td><td>{r.month}</td><td>Rs {r.amount.toLocaleString()}</td><td>{r.due}</td>
                <td><Badge t={r.fs} c={feeC(r.fs)} /></td>
                <td><button className="btn" onClick={() => setView(r)}>View challan</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {view && (
        <Modal onClose={() => setView(null)}>
          <h2>Fee Challan — {view.challan}</h2>
          <div className="mu">Leeds School &amp; College, D.I. Khan</div>
          <div style={{ margin: "12px 0" }}>
            {[["Student", s.name], ["Roll No", s.roll], ["Class", s.cls + " – " + s.sec], ["Month", view.month], ["Due date", view.due], ["Amount", "Rs " + view.amount.toLocaleString()]].map((r) => (
              <div className="row" key={r[0]}><span className="mu">{r[0]}</span><span>{r[1]}</span></div>
            ))}
            <div className="row"><span className="mu">Status</span><Badge t={view.fs} c={feeC(view.fs)} /></div>
          </div>
          <div className="bar noprint">
            <button className="btn p" onClick={() => window.print()}>Print</button>
            <button className="btn" onClick={() => setView(null)}>Close</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
