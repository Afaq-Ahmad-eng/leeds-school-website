export default function ProfileCard({ name, title, rows }) {
  const initial = name.replace(/^(Prof\. Dr\.|Prof\.|Ms\.|Mr\.) /, "")[0];
  return (
    <div className="card">
      <div className="prof" style={{ marginBottom: 12 }}>
        <div className="av">{initial}</div>
        <div><h2 style={{ margin: 0 }}>{name}</h2><div className="mu">{title}</div></div>
      </div>
      {rows.map((r) => (
        <div className="row" key={r[0]}><span className="mu">{r[0]}</span><span>{r[1]}</span></div>
      ))}
    </div>
  );
}
