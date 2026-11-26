import { useMemo } from 'react';
import { CLAVES } from '../data/config.js';
import { useLocalStorage } from './useLocalStorage.js';

/** Objetivos semanales en tomates por modo: { codigo: 15, ingles: 5… }. Si falta, vale el de modos.js */
export function useObjetivos() {
  const [objetivos, setObjetivos] = useLocalStorage(CLAVES.objetivos, {});

  return useMemo(
    () => ({
      objetivos,
      cambiarObjetivo: (modoId, tomates) =>
        setObjetivos((o) => ({ ...o, [modoId]: Math.max(0, Math.min(60, tomates)) })),
      restaurarObjetivos: setObjetivos,
    }),
    [objetivos, setObjetivos],
  );
}
