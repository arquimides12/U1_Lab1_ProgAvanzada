export default function Button({ children, variant = "primary", onClick, type = "button" }) {
  // Asigna la clase CSS basada en la variante
  const cls = variant === "secondary" ? "button secondary" : "button";
  return (
    <button type={type} className={cls} onClick={onClick}>
      {children}
    </button>
  );
}