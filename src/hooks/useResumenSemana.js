import { useMemo } from 'react';
import { contarCompletos, minutosConexion, minutosPorModo, sumaMinutos } from '../utils/estadisticas.js';
import { indiceDia, inicioDia, inicioSemana, sumarDias } from '../utils/fechas.js';
import { modoQueToca, progresoObjetivos } from '../utils/objetivos.js';
import { useAhora } from './useAhora.js';
import { useModos } from './useContenido.js';
import { useRegistro } from './useRegistro.js';

/** Todo lo de esta semana (lunes a domingo) y de hoy: objetivos, progreso y qué modo toca */
export function useResumenSemana() {
  const { tomates, objetivos, sesiones } = useRegistro();
  const modos = useModos();
  const ahora = useAhora(60_000);

  return useMemo(() => {
    const lunes = inicioSemana(ahora);
    const finSemana = sumarDias(lunes, 7);
    const hoy = inicioDia(ahora);
    const manana = sumarDias(hoy, 1);
    const minutos = minutosPorModo(tomates, lunes, finSemana);
    const progresos = progresoObjetivos(modos, minutos, objetivos);
    return {
      lunes,
      progresos,
      toca: modoQueToca(progresos),
      diasRestantes: 7 - indiceDia(ahora),
      minutosSemana: sumaMinutos(minutos),
      completosSemana: contarCompletos(tomates, lunes, finSemana),
      minutosHoy: sumaMinutos(minutosPorModo(tomates, hoy, manana)),
      completosHoy: contarCompletos(tomates, hoy, manana),
      conexionHoy: minutosConexion(sesiones, hoy, manana, ahora),
      conexionSemana: minutosConexion(sesiones, lunes, finSemana, ahora),
    };
  }, [tomates, objetivos, sesiones, modos, ahora]);
}
