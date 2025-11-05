import Tag from "./Tag";

export default function Card({ title, meta = [], children, actions }) {
  return (
    <div className="card">
      <div className="header">
        <h4 style={{ margin: 0 }}>{title}</h4>
        <div className="row" style={{ gap: 8 }}>{actions}</div>
      </div>
      {/* Muestra las etiquetas (meta) */}
      {meta?.length > 0 && (
        <div className="row" style={{ flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
          {meta.map((m, i) => <Tag key={i}>{m}</Tag>)}
        </div>
      )}
      <div>{children}</div>
    </div>
  );
}