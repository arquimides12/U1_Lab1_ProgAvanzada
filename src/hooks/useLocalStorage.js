import { useEffect, useState } from "react";

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    // Intenta obtener el valor de localStorage
    const raw = localStorage.getItem(key);
    // Si existe, lo parsea; si no, usa el valor inicial
    return raw ? JSON.parse(raw) : initialValue;
  });

  // Efecto para guardar el valor en localStorage cada vez que 'value' cambia
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}