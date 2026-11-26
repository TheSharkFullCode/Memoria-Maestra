import { useMemo } from 'react';
import { diasMes, diasSemana, inicioMes, inicioSemana, sumarDias } from '../../utils/fechas.js';

/** El periodo que se está mirando: la semana o el mes actual, o los anteriores (desplazamiento < 0) */
export function useRango(vista, desplazamiento, ahora) {
  return useMemo(() => {
    if (vista === 'semana') {
      const desde = sumarDias(inicioSemana(ahora), desplazamiento * 7);
      const dias = diasSemana(desde);
      const fin = dias[6].toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
      const titulo = `${desde.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })} – ${fin}`;
      return { desde, hasta: sumarDias(desde, 7), dias, titulo };
    }
    const base = inicioMes(ahora);
    base.setMonth(base.getMonth() + desplazamiento);
    const dias = diasMes(base);
    const titulo = base.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
    return { desde: base, hasta: sumarDias(dias.at(-1), 1), dias, titulo };
  }, [vista, desplazamiento, ahora]);
}
