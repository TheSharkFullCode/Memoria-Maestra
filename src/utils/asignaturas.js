/* Asignaturas y horario: qué toca hoy, qué está hecho y cómo vas en la semana. Funciones puras. */
import { indiceDia, inicioDia, sumarDias } from './fechas.js';

/** "18:30" → minutos desde las 00:00 */
export const minutosDeHora = (hora) => hora.split(':').reduce((h, m) => Number(h) * 60 + Number(m));

/** Tomates completos de cada asignatura entre dos instantes: { cascada: 2, … } */
export function tomatesPorAsignatura(tomates, desde, hasta) {
  const cuentas = {};
  for (const t of tomates) {
    if (t.completo && t.asignatura && t.fin >= +desde && t.fin < +hasta) cuentas[t.asignatura] = (cuentas[t.asignatura] ?? 0) + 1;
  }
  return cuentas;
}

/** Los bloques de un día con «hecho» (los tomates de cada asignatura cuentan por orden) y «ahora» */
export function planDelDia(horario, tomates, fecha) {
  const hechos = tomatesPorAsignatura(tomates, inicioDia(fecha), sumarDias(inicioDia(fecha), 1));
  const usados = {};
  const minuto = new Date(fecha).getHours() * 60 + new Date(fecha).getMinutes();
  return horario[indiceDia(fecha)].map((b) => {
    const ahora = minuto >= minutosDeHora(b.inicio) && minuto < minutosDeHora(b.fin);
    if (b.tipo !== 'tomate') return { ...b, ahora };
    usados[b.asignatura] = (usados[b.asignatura] ?? 0) + 1;
    return { ...b, ahora, hecho: (hechos[b.asignatura] ?? 0) >= usados[b.asignatura] };
  });
}

/** Tomates que pide el horario en una semana para cada asignatura: { cascada: 9, … } */
export function objetivoSemanal(horario) {
  const cuentas = {};
  for (const b of horario.flat()) if (b.tipo === 'tomate') cuentas[b.asignatura] = (cuentas[b.asignatura] ?? 0) + 1;
  return cuentas;
}

/** Cómo vas en la semana: [{ asignatura, hechos, objetivo }] en orden de prioridad */
export function progresoAsignaturas(asignaturas, horario, tomates, lunes) {
  const hechos = tomatesPorAsignatura(tomates, lunes, sumarDias(lunes, 7));
  const objetivo = objetivoSemanal(horario);
  return asignaturas.map((a) => ({ asignatura: a, hechos: hechos[a.id] ?? 0, objetivo: objetivo[a.id] ?? 0 }));
}
