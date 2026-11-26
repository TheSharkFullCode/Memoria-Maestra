import { useEffect, useState } from 'react';
import { guardar, leer } from '../utils/almacen.js';

/** Como useState, pero el valor se guarda en localStorage y sobrevive a recargar la página */
export function useLocalStorage(clave, porDefecto) {
  const [valor, setValor] = useState(() => leer(clave, porDefecto));

  useEffect(() => {
    guardar(clave, valor);
  }, [clave, valor]);

  return [valor, setValor];
}
