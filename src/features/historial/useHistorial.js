import { useMemo } from 'react';
import { useAhora } from '../../hooks/useAhora.js';
import { useRegistro } from '../../hooks/useRegistro.js';
import { agruparPorDia } from '../../utils/historial.js';

/** Hoy con todo su detalle y los días anteriores (hasta «limiteDias») para resumirlos */
export function useHistorial(limiteDias) {
  const { tomates } = useRegistro();
  const ahora = useAhora(60_000);

  return useMemo(() => {
    const { hoy, anteriores } = agruparPorDia(tomates, ahora);
    return { hoy, anteriores: anteriores.slice(0, limiteDias), hayMas: anteriores.length > limiteDias };
  }, [tomates, ahora, limiteDias]);
}
