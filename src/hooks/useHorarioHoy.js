import { useMemo } from 'react';
import { planDelDia } from '../utils/asignaturas.js';
import { siguienteTomate } from '../utils/siguiente-tomate.js';
import { buscarAsignatura, useHorario } from './useContenido.js';
import { useAhora } from './useAhora.js';
import { useRegistro } from './useRegistro.js';

/** El horario de hoy con cada bloque marcado (hecho / ahora) y el siguiente tomate (a tiempo o atrasado) */
export function useHorarioHoy() {
  const horario = useHorario();
  const { tomates } = useRegistro();
  const ahora = useAhora(30_000);

  return useMemo(() => {
    const bloques = planDelDia(horario, tomates, ahora).map((b) => ({ ...b, materia: buscarAsignatura(b.asignatura) }));
    const tomatesHoy = bloques.filter((b) => b.tipo === 'tomate');
    return {
      bloques,
      siguiente: siguienteTomate(bloques, new Date(ahora).getHours() * 60 + new Date(ahora).getMinutes()),
      hechos: tomatesHoy.filter((b) => b.hecho).length,
      total: tomatesHoy.length,
    };
  }, [horario, tomates, ahora]);
}
