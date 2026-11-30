import { useMemo } from 'react';
import { CLAVES } from '../data/config.js';
import { alternarPaso, cambiarPorque } from '../utils/ritual.js';
import { useLocalStorage } from './useLocalStorage.js';

/** Lo que marcaste del ritual cada día: { '2026-11-30': { hechos: ['calienta'], porque: '…' } } */
export function useRitualDiario() {
  const [ritual, setRitual] = useLocalStorage(CLAVES.ritual, {});

  return useMemo(
    () => ({
      ritual,
      marcarPaso: (dia, id) => setRitual((r) => alternarPaso(r, dia, id)),
      escribirPorque: (dia, texto) => setRitual((r) => cambiarPorque(r, dia, texto)),
      restaurarRitual: setRitual,
    }),
    [ritual, setRitual],
  );
}
