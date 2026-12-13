import { useMemo } from 'react';
import { useAhora } from '../../hooks/useAhora.js';
import { usePomodoro } from '../../hooks/usePomodoro.js';
import { useRegistro } from '../../hooks/useRegistro.js';
import { constancia } from '../../utils/constancia.js';
import { entradasDiario, tomateEnCurso } from '../../utils/diario.js';
import { agruparPorDia } from '../../utils/historial.js';

/**
 * Hoy (con el tomate en marcha, si lo hay), los días anteriores con estudio (hasta «limiteDias») y sus huecos,
 * y tu constancia de las últimas 4 semanas.
 */
export function useHistorial(limiteDias) {
  const { tomates } = useRegistro();
  const { estado } = usePomodoro();
  const ahora = useAhora(60_000);

  return useMemo(() => {
    const enMarcha = estado.fase === 'foco' && estado.tomate ? tomateEnCurso(estado.tomate, ahora) : null;
    const lista = enMarcha ? [...tomates, enMarcha] : tomates;
    const { hoy, anteriores } = agruparPorDia(lista, ahora);
    return {
      hoy: { ...hoy, enMarcha: Boolean(enMarcha) },
      entradas: entradasDiario(anteriores.slice(0, limiteDias), ahora),
      hayMas: anteriores.length > limiteDias,
      constancia: constancia(lista, ahora),
    };
  }, [tomates, estado.fase, estado.tomate, ahora, limiteDias]);
}
