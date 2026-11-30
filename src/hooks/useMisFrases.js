import { useMemo } from 'react';
import { CLAVES } from '../data/config.js';
import { MIS_FRASES_INICIALES } from '../data/mis-frases.js';
import { crearId } from '../utils/almacen.js';
import { anadirFrase, quitarFrase } from '../utils/mis-frases.js';
import { useLocalStorage } from './useLocalStorage.js';

/** Tus propias frases: [{ id, texto, creada }]. Vive en RegistroProvider */
export function useMisFrases() {
  const [misFrases, setMisFrases] = useLocalStorage(CLAVES.misFrases, MIS_FRASES_INICIALES);

  return useMemo(
    () => ({
      misFrases,
      guardarFrase: (texto) => setMisFrases((l) => anadirFrase(l, texto, crearId(), Date.now())),
      borrarFrase: (id) => setMisFrases((l) => quitarFrase(l, id)),
      restaurarMisFrases: setMisFrases,
    }),
    [misFrases, setMisFrases],
  );
}
