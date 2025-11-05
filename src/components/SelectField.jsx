export default function SelectField({ id, label, value, onChange, options = [], error }) {
  return (
    <div>
      {label && <label className="label" htmlFor={id}>{label}</label>}
      <select id={id} className="select" value={value} onChange={e => onChange(e.target.value)}>
        <option value="">Seleccione…</option>
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {error && <div className="error">{error}</div>}
    </div>
  );
}