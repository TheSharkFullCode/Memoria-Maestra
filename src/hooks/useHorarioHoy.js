import { useMemo } from 'react';
import { minutosDeHora, planDelDia } from '../utils/asignaturas.js';
import { siguienteTomate } from '../utils/siguiente-tomate.js';
import { buscarAsignatura, useHorario } from './useContenido.js';
import { useAhora } from './useAhora.js';
import { useRegistro } from './useRegistro.js';

/** El horario de hoy con el estado de cada bloque (hecho · ahora · pasado · luego) y el siguiente tomate (a tiempo o atrasado) */
export function useHorarioHoy() {
  const horario = useHorario();
  const { tomates } = useRegistro();
  const ahora = useAhora(30_000);

  return useMemo(() => {
    const minuto = new Date(ahora).getHours() * 60 + new Date(ahora).getMinutes();
    const estadoDe = (b) => (b.hecho ? 'hecho' : b.ahora ? 'ahora' : minutosDeHora(b.fin) <= minuto ? 'pasado' : 'luego');
    const bloques = planDelDia(horario, tomates, ahora).map((b) => ({ ...b, estado: estadoDe(b), materia: buscarAsignatura(b.asignatura) }));
    const tomatesHoy = bloques.filter((b) => b.tipo === 'tomate');
    return {
      bloques,
      siguiente: siguienteTomate(bloques, minuto),
      hechos: tomatesHoy.filter((b) => b.hecho).length,
      total: tomatesHoy.length,
    };
  }, [horario, tomates, ahora]);
}
