import { useMemo } from 'react';
import { CLAVES } from '../data/config.js';
import { HORARIO } from '../data/horario.js';
import { aplicarA } from '../utils/horario-editar.js';
import { useLocalStorage } from './useLocalStorage.js';

/**
 * Tu horario editable, guardado como { version: 1, dias: [lunes … domingo] } (también en la nube).
 * Si nunca lo has cambiado, vale el de data/horario.js. Vive en RegistroProvider.
 */
export function useHorarioGuardado() {
  const [guardado, setGuardado] = useLocalStorage(CLAVES.horario, null);
  const horario = guardado?.dias ?? HORARIO;

  return useMemo(
    () => ({
      horario,
      guardarDia: (indice, dia, alcance) => setGuardado((g) => ({ version: 1, dias: aplicarA(g?.dias ?? HORARIO, indice, dia, alcance) })),
      restablecerDia: (indice) => setGuardado((g) => ({ version: 1, dias: aplicarA(g?.dias ?? HORARIO, indice, HORARIO[indice], [indice]) })),
    }),
    [horario, setGuardado],
  );
}
