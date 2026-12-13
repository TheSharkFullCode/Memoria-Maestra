import { useMemo } from 'react';
import { asignaturasSemana } from '../utils/asignaturas-semana.js';
import { inicioSemana, sumarDias } from '../utils/fechas.js';
import { panelSemana } from '../utils/semana-panel.js';
import { useAhora } from './useAhora.js';
import { useAsignaturas } from './useContenido.js';
import { useRegistro } from './useRegistro.js';

/** La semana elegida («salto» = 0 la actual, -1 la anterior…): su panel, sus asignaturas y si se puede ir atrás */
export function usePanelSemana(salto) {
  const { tomates, sesiones } = useRegistro();
  const asignaturas = useAsignaturas();
  const ahora = useAhora(60_000);

  return useMemo(() => {
    const lunes = sumarDias(inicioSemana(ahora), salto * 7);
    const primero = Math.min(...tomates.map((t) => t.inicio));
    return {
      lunes,
      actual: salto === 0,
      puedeAtras: Number.isFinite(primero) && +lunes > +inicioSemana(primero),
      panel: panelSemana({ tomates, sesiones, lunes, ahora }),
      reparto: asignaturasSemana(tomates, asignaturas, lunes, ahora),
    };
  }, [tomates, sesiones, asignaturas, ahora, salto]);
}
