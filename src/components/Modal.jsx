import Button from "./Button"; // Importamos Button para usar en el botón de cerrar
import { useEffect } from "react";

export default function Modal({ title, open, onClose, children, footer }) {
  
  // Agregamos el hook para cerrar con ESC para una mejor accesibilidad
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape' && open) {
        onClose();
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="header">
          <h3>{title}</h3>
          <Button variant="secondary" onClick={onClose}>Cerrar</Button>
        </div>
        <div>{children}</div>
        {footer && <div style={{ marginTop: 16 }}>{footer}</div>}
      </div>
    </div>
  );
}