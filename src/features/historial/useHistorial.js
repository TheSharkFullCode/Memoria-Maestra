import { useMemo } from 'react';
import { useAhora } from '../../hooks/useAhora.js';
import { useRegistro } from '../../hooks/useRegistro.js';
import { agruparPorDia } from '../../utils/historial.js';

/** Hoy y los días anteriores (hasta «limiteDias»), cada uno con sus tomates; más las sesiones de conexión */
export function useHistorial(limiteDias) {
  const { tomates, sesiones } = useRegistro();
  const ahora = useAhora(60_000);

  return useMemo(() => {
    const { hoy, anteriores } = agruparPorDia(tomates, ahora);
    return { hoy, anteriores: anteriores.slice(0, limiteDias), hayMas: anteriores.length > limiteDias, sesiones, ahora };
  }, [tomates, sesiones, ahora, limiteDias]);
}
