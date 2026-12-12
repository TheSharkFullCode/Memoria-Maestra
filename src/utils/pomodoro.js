import { DURACION } from '../data/config.js';
import { abrirTramo, cerrarTramo } from './tramos.js';

/* Transiciones puras del Pomodoro: reciben el estado y devuelven el siguiente. */
export const ESTADO_INICIAL = {
  fase: 'parado', // 'parado' | 'foco' | 'descanso'
  pausado: false,
  finEn: null,
  restante: DURACION.foco,
  modo: 'estudiar',
  materia: '',
  asignatura: '',
  tomate: null,
  ciclo: 0,
  largo: false,
  pendienteNota: null,
};

export function empezarFoco(e, ahora, id) {
  const tramos = [{ modo: e.modo, inicio: ahora, fin: null }];
  const tomate = { id, inicio: ahora, materia: e.materia.trim(), asignatura: e.asignatura ?? '', tramos };
  return { ...e, fase: 'foco', pausado: false, finEn: ahora + DURACION.foco, tomate };
}

export function pausar(e, ahora) {
  const tomate = e.fase === 'foco' ? { ...e.tomate, tramos: cerrarTramo(e.tomate.tramos, ahora) } : e.tomate;
  return { ...e, pausado: true, restante: Math.max(0, e.finEn - ahora), tomate };
}

export function reanudar(e, ahora) {
  const tramos = e.fase === 'foco' ? abrirTramo(e.tomate.tramos, e.modo, ahora) : null;
  const tomate = tramos ? { ...e.tomate, tramos } : e.tomate;
  return { ...e, pausado: false, finEn: ahora + e.restante, tomate };
}

export function cambiarModo(e, modo, ahora) {
  if (e.fase !== 'foco' || e.pausado) return { ...e, modo };
  return { ...e, modo, tomate: { ...e.tomate, tramos: abrirTramo(e.tomate.tramos, modo, ahora) } };
}

/** Elige asignatura (y su modo) antes de empezar; con el tomate en marcha no se cambia */
export function elegirAsignatura(e, asignatura, modo, ahora) {
  if (e.fase === 'foco') return e;
  return { ...(modo ? cambiarModo(e, modo, ahora) : e), asignatura };
}
