/* El horario de hoy: sus tomates, cuáles están hechos y cuántos minutos lleva cada uno. Funciones puras. */
import { indiceDia, inicioDia, sumarDias } from './fechas.js';
import { aMinutos } from './tiempo.js';
import { duracionTomate } from './tramos.js';

/** "18:30" → minutos desde las 00:00 */
export const minutosDeHora = (hora) => hora.split(':').reduce((h, m) => Number(h) * 60 + Number(m));

const minutosDe = (t) => aMinutos(duracionTomate(t));

/** Los tomates de hoy con asignatura: los completos en orden y los minutos a medias de cada asignatura */
function tomatesDeHoy(tomates, fecha) {
  const desde = +inicioDia(fecha);
  const hasta = +sumarDias(inicioDia(fecha), 1);
  const completos = {};
  const medias = {};
  for (const t of [...tomates].sort((a, b) => a.inicio - b.inicio)) {
    if (!t.asignatura || t.fin == null || t.fin < desde || t.fin >= hasta) continue;
    if (t.completo) (completos[t.asignatura] ??= []).push(t);
    else medias[t.asignatura] = (medias[t.asignatura] ?? 0) + minutosDe(t);
  }
  return { completos, medias };
}

/**
 * Los tomates del horario de hoy (descansos y demás no cuentan) con «ahora», «hecho» y «minutos»: cada tomate completo
 * llena el siguiente bloque de su asignatura; los minutos a medias van al primer bloque pendiente de esa asignatura.
 */
export function planDelDia(horario, tomates, fecha) {
  const { completos, medias } = tomatesDeHoy(tomates, fecha);
  const minuto = new Date(fecha).getHours() * 60 + new Date(fecha).getMinutes();
  const usados = {};
  return horario[indiceDia(fecha)].filter((b) => b.tipo === 'tomate').map((b) => {
    const ahora = minuto >= minutosDeHora(b.inicio) && minuto < minutosDeHora(b.fin);
    usados[b.asignatura] = (usados[b.asignatura] ?? 0) + 1;
    const hecho = completos[b.asignatura]?.[usados[b.asignatura] - 1];
    const primeraPendiente = usados[b.asignatura] === (completos[b.asignatura]?.length ?? 0) + 1;
    const minutos = hecho ? minutosDe(hecho) : primeraPendiente ? (medias[b.asignatura] ?? 0) : 0;
    return { ...b, ahora, hecho: Boolean(hecho), minutos };
  });
}
