import { MIN_POR_TOMATE } from '../data/config.js';

/**
 * Progreso de cada modo frente a su objetivo semanal (en tomates de 25 min).
 * Devuelve [{ modo, hechos, objetivo, porcentaje, cumplido }].
 */
export function progresoObjetivos(modos, minutosModo, objetivos) {
  return modos.map((modo) => {
    const hechos = (minutosModo[modo.id] ?? 0) / MIN_POR_TOMATE;
    const objetivo = objetivos[modo.id] ?? modo.objetivo;
    const porcentaje = objetivo > 0 ? Math.min(100, (hechos / objetivo) * 100) : 100;
    return { modo, hechos, objetivo, porcentaje, cumplido: hechos >= objetivo };
  });
}

/** El modo que más se ha quedado atrás (el que toca ahora para alternar bien) */
export function modoQueToca(progresos) {
  const pendientes = progresos.filter((p) => !p.cumplido);
  if (pendientes.length === 0) return null;
  return pendientes.reduce((menor, p) => (p.porcentaje < menor.porcentaje ? p : menor));
}

/** Tomates que faltan por día para cumplir, contando hoy y el fin de semana */
export function ritmoDiario(progreso, diasRestantes) {
  const faltan = Math.max(0, progreso.objetivo - progreso.hechos);
  return diasRestantes > 0 ? faltan / diasRestantes : faltan;
}

/** Lo que falta para cumplir un objetivo: { tomates, minutos } */
export function faltaObjetivo(progreso) {
  const tomates = Math.max(0, progreso.objetivo - progreso.hechos);
  return { tomates, minutos: tomates * MIN_POR_TOMATE };
}
