export default function InputField({ id, label, value, onChange, type = "text", placeholder, error }) {
  return (
    <div>
      {label && <label className="label" htmlFor={id}>{label}</label>}
      <input 
        id={id} 
        className="input" 
        type={type} 
        value={value} 
        placeholder={placeholder} 
        onChange={e => onChange(e.target.value)} 
      />
      {error && <div className="error">{error}</div>}
    </div>
  );
}