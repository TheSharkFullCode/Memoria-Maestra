import { useMemo } from 'react';
import { CLAVES } from '../data/config.js';
import { crearId } from '../utils/almacen.js';
import { crearFicha, responder } from '../utils/leitner.js';
import { useLocalStorage } from './useLocalStorage.js';

/** Las fichas de repaso (sistema Leitner) */
export function useFichas() {
  const [fichas, setFichas] = useLocalStorage(CLAVES.fichas, []);

  return useMemo(() => {
    const anadirFicha = (datos) => {
      const ficha = crearFicha(datos, Date.now(), crearId());
      setFichas((lista) => [...lista, ficha]);
    };
    const responderFicha = (id, acierto) => {
      const ahora = Date.now();
      setFichas((lista) => lista.map((f) => (f.id === id ? responder(f, acierto, ahora) : f)));
    };
    const borrarFicha = (id) => setFichas((lista) => lista.filter((f) => f.id !== id));
    return { fichas, anadirFicha, responderFicha, borrarFicha, restaurarFichas: setFichas };
  }, [fichas, setFichas]);
}
