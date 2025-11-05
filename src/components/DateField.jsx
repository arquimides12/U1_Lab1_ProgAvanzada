export default function DateField({ id, label, value, onChange, error }) {
  return (
    <div>
      {label && <label className="label" htmlFor={id}>{label}</label>}
      <input 
        id={id} 
        className="input" 
        type="date" 
        value={value} 
        onChange={e => onChange(e.target.value)} 
      />
      {error && <div className="error">{error}</div>}
    </div>
  );
}