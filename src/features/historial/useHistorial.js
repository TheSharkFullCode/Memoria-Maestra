import { useMemo } from 'react';
import { useAhora } from '../../hooks/useAhora.js';
import { usePomodoro } from '../../hooks/usePomodoro.js';
import { useRegistro } from '../../hooks/useRegistro.js';
import { constancia } from '../../utils/constancia.js';
import { entradasDiario, tomateEnCurso } from '../../utils/diario.js';
import { agruparPorDia } from '../../utils/historial.js';

/**
 * Hoy, los días anteriores con estudio (hasta «limiteDias») y sus huecos, y tu constancia de 4 semanas.
 * El tomate en marcha no suma minutos hasta que termina (igual que en Hoy y Semana): solo se pinta en la línea de hoy.
 */
export function useHistorial(limiteDias) {
  const { tomates } = useRegistro();
  const { estado } = usePomodoro();
  const ahora = useAhora(60_000);

  return useMemo(() => {
    const enCurso = estado.fase === 'foco' && estado.tomate ? tomateEnCurso(estado.tomate, ahora) : null;
    const { hoy, anteriores } = agruparPorDia(tomates, ahora);
    return {
      hoy: { ...hoy, enCurso, pausado: Boolean(enCurso && estado.pausado) },
      entradas: entradasDiario(anteriores.slice(0, limiteDias), ahora),
      hayMas: anteriores.length > limiteDias,
      constancia: constancia(tomates, ahora),
    };
  }, [tomates, estado.fase, estado.tomate, estado.pausado, ahora, limiteDias]);
}
