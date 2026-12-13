import { MIN_POR_TOMATE } from '../data/config.js';

/**
 * Progreso de cada modo frente a su reto semanal (en tomates de 25 min). El reto va por rondas: al cumplirlo, la barra
 * empieza de nuevo y «rondas» cuenta cuántas veces lo cumpliste. Devuelve [{ modo, hechos, objetivo, rondas,
 * enRonda, porcentaje (de la ronda actual), cumplido }].
 */
export function progresoObjetivos(modos, minutosModo, objetivos) {
  return modos.map((modo) => {
    const hechos = (minutosModo[modo.id] ?? 0) / MIN_POR_TOMATE;
    const objetivo = objetivos[modo.id] ?? modo.objetivo;
    const rondas = objetivo > 0 ? Math.floor(hechos / objetivo + 1e-9) : 0;
    const enRonda = objetivo > 0 ? hechos - rondas * objetivo : 0;
    const porcentaje = objetivo > 0 ? (enRonda / objetivo) * 100 : 100;
    return { modo, hechos, objetivo, rondas, enRonda, porcentaje, cumplido: hechos >= objetivo };
  });
}

/** El modo que más se ha quedado atrás (el que toca ahora para alternar bien) */
export function modoQueToca(progresos) {
  const pendientes = progresos.filter((p) => !p.cumplido);
  if (pendientes.length === 0) return null;
  return pendientes.reduce((menor, p) => (p.porcentaje < menor.porcentaje ? p : menor));
}
