import { useMemo } from 'react';
import { minutosDeHora, planDelDia } from '../utils/asignaturas.js';
import { siguienteTomate } from '../utils/siguiente-tomate.js';
import { buscarAsignatura, buscarModo } from './useContenido.js';
import { useAhora } from './useAhora.js';
import { useRegistro } from './useRegistro.js';

/** Los tomates del horario de hoy con su estado (hecho · ahora · pasado · luego), sus minutos, su modo (y color) y el siguiente */
export function useHorarioHoy() {
  const { tomates, horario } = useRegistro();
  const ahora = useAhora(30_000);

  return useMemo(() => {
    const minuto = new Date(ahora).getHours() * 60 + new Date(ahora).getMinutes();
    const estadoDe = (b) => (b.hecho ? 'hecho' : b.ahora ? 'ahora' : minutosDeHora(b.fin) <= minuto ? 'pasado' : 'luego');
    const bloques = planDelDia(horario, tomates, ahora).map((b) => {
      const materia = buscarAsignatura(b.asignatura);
      return { ...b, estado: estadoDe(b), materia, modo: buscarModo(b.modo ?? materia?.modo) };
    });
    return {
      bloques,
      siguiente: siguienteTomate(bloques, minuto),
      hechos: bloques.filter((b) => b.hecho).length,
      total: bloques.length,
    };
  }, [horario, tomates, ahora]);
}
