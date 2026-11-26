import { useMemo } from 'react';
import { CLAVES } from '../data/config.js';
import { useLocalStorage } from './useLocalStorage.js';

/** Todos los tomates guardados y cómo cambiarlos */
export function useTomates() {
  const [tomates, setTomates] = useLocalStorage(CLAVES.tomates, []);

  return useMemo(
    () => ({
      tomates,
      guardarTomate: (tomate) => setTomates((lista) => [...lista, tomate]),
      anotarTomate: (id, nota) =>
        setTomates((lista) => lista.map((t) => (t.id === id ? { ...t, nota } : t))),
      borrarTomate: (id) => setTomates((lista) => lista.filter((t) => t.id !== id)),
      restaurarTomates: setTomates,
    }),
    [tomates, setTomates],
  );
}
