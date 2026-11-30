/* Tu esfuerzo medido: minutos, días con fuego, rituales y objetivos, y los puntos que valen. Funciones puras. */
import { MIN_DIA_ACTIVO, PUNTOS } from '../data/juego.js';
import { minutosPorDia, minutosPorModo, sumaMinutos } from './estadisticas.js';
import { diaDeClave, inicioDia, inicioSemana, sumarDias } from './fechas.js';
import { progresoObjetivos } from './objetivos.js';
import { autoDelDia, estadoRitual } from './ritual.js';

export const VACIO = { minutos: 0, completos: 0, dias: 0, rituales: 0, objetivos: 0 };
const FIN = 8.64e15;
const unicos = (fechas) => [...new Set(fechas.map((f) => +f))].map((n) => new Date(n));

/** Todo el esfuerzo de los tomates que terminaron entre «desde» y «hasta» */
export function contarEsfuerzo({ tomates, ritual, pasos, modos, objetivos }, desde = 0, hasta = FIN) {
  const lista = tomates.filter((t) => t.fin != null && t.fin >= desde && t.fin < hasta);
  const dias = minutosPorDia(lista, unicos(lista.map((t) => inicioDia(t.fin))));
  const semanas = unicos(lista.map((t) => inicioSemana(t.fin)));
  const claves = Object.keys(ritual).filter((k) => +diaDeClave(k) >= desde && +diaDeClave(k) < hasta);
  return {
    minutos: sumaMinutos(minutosPorModo(lista, 0, FIN)),
    completos: lista.filter((t) => t.completo).length,
    dias: dias.filter((d) => d.total >= MIN_DIA_ACTIVO).length,
    rituales: claves.filter((k) => estadoRitual(pasos, ritual[k], autoDelDia(tomates, diaDeClave(k), ritual[k])).completo).length,
    objetivos: semanas.reduce((n, lunes) => {
      const minutos = minutosPorModo(tomates, lunes, sumarDias(lunes, 7));
      return n + progresoObjetivos(modos, minutos, objetivos).filter((p) => p.cumplido && p.objetivo > 0).length;
    }, 0),
  };
}

export const sumarEsfuerzo = (a, b) => Object.fromEntries(Object.keys(VACIO).map((k) => [k, (a[k] ?? 0) + (b[k] ?? 0)]));

/** Los puntos de un esfuerzo según las reglas de data/juego.js */
export const puntosDe = (e) =>
  Math.floor(e.minutos / PUNTOS.bloque) + e.dias * PUNTOS.diaFuego + e.rituales * PUNTOS.ritual + e.objetivos * PUNTOS.objetivo;

/** Antes del cierre semanal: guarda en el histórico lo que se va a borrar del navegador */
export function acumular(historico, datos, limite) {
  const hasta = historico.hasta ?? 0;
  if (limite <= hasta) return historico;
  return { ...sumarEsfuerzo(historico, contarEsfuerzo(datos, hasta, limite)), hasta: limite };
}

/** Tu carrera completa: lo del histórico más lo que aún está en el navegador */
export const esfuerzoTotal = (historico, datos) => sumarEsfuerzo(historico, contarEsfuerzo(datos, historico.hasta ?? 0));
