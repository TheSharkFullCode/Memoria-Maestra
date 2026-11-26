import { aMinutos } from './tiempo.js';
import { sumarDias } from './fechas.js';
import { solape, todosLosTramos } from './tramos.js';

/** Minutos dedicados a cada modo entre dos instantes: { memorizar: 50, codigo: 120… } */
export function minutosPorModo(tomates, desde, hasta) {
  const resultado = {};
  for (const tramo of todosLosTramos(tomates)) {
    const ms = solape(tramo, +desde, +hasta);
    if (ms > 0) resultado[tramo.modo] = (resultado[tramo.modo] ?? 0) + aMinutos(ms);
  }
  return resultado;
}

/** Suma los valores de un objeto { modo: minutos } */
export const sumaMinutos = (porModo) => Object.values(porModo).reduce((a, b) => a + b, 0);

/** Para cada día: { dia, porModo, total } */
export function minutosPorDia(tomates, dias) {
  return dias.map((dia) => {
    const porModo = minutosPorModo(tomates, dia, sumarDias(dia, 1));
    return { dia, porModo, total: sumaMinutos(porModo) };
  });
}

/** Tomates completos (los 25 minutos enteros) que terminaron entre dos instantes */
export const contarCompletos = (tomates, desde, hasta) =>
  tomates.filter((t) => t.completo && t.fin >= +desde && t.fin < +hasta).length;

/** Minutos de conexión entre dos instantes (la sesión abierta cuenta hasta «ahora») */
export function minutosConexion(sesiones, desde, hasta, ahora) {
  const ms = sesiones.reduce(
    (suma, s) => suma + solape({ inicio: s.inicio, fin: s.fin ?? ahora }, +desde, +hasta),
    0,
  );
  return aMinutos(ms);
}
