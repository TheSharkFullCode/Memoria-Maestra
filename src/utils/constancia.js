/* Tu constancia en las últimas semanas: un calendario de días con su estado y tres cifras. Funciones puras. */
import { conFoco, diasConEstado } from './estado-dia.js';
import { diasSemana, inicioSemana, sumarDias } from './fechas.js';

/** La racha más larga de días seguidos con foco dentro de una lista de días */
function mejorRacha(dias) {
  let mejor = 0;
  let actual = 0;
  for (const d of dias) {
    actual = conFoco(d.estado) ? actual + 1 : 0;
    mejor = Math.max(mejor, actual);
  }
  return mejor;
}

/** «semanas» filas de lunes a domingo (la última es esta semana), días con foco, mejor racha y media por día con foco */
export function constancia(tomates, ahora, semanas = 4) {
  const primerLunes = sumarDias(inicioSemana(ahora), -7 * (semanas - 1));
  const filas = Array.from({ length: semanas }, (_, i) => diasConEstado(tomates, diasSemana(sumarDias(primerLunes, i * 7)), ahora));
  const pasados = filas.flat().filter((d) => d.estado !== 'futuro');
  const activos = pasados.filter((d) => conFoco(d.estado));
  const total = activos.reduce((s, d) => s + d.minutos, 0);
  return {
    filas,
    diasPasados: pasados.length,
    diasConFoco: activos.length,
    mejorRacha: mejorRacha(pasados),
    media: activos.length > 0 ? Math.round(total / activos.length) : 0,
  };
}
