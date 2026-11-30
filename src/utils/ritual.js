/* El ritual diario: qué pasos llevas hoy y qué días lo completaste. Funciones puras. */
import { contarCompletos } from './estadisticas.js';
import { claveDia, diasSemana, inicioDia, sumarDias } from './fechas.js';

/** Solo se guardan los pasos de las últimas 2 semanas */
const GUARDAR_DIAS = 14;

const desdeClave = (clave) => {
  const [a, m, d] = clave.split('-').map(Number);
  return new Date(a, m - 1, d);
};

/** Los pasos que se marcan solos con datos reales de ese día */
export const autoDelDia = (tomates, dia, delDia = {}) => ({
  tomate: contarCompletos(tomates, inicioDia(dia), sumarDias(inicioDia(dia), 1)) > 0,
  porque: (delDia.porque ?? '').trim().length >= 3,
});

/** Cómo va el ritual de un día: cada paso con «hecho», cuántos, si está completo y cuál toca */
export function estadoRitual(pasos, delDia = {}, auto = {}) {
  const marcados = delDia.hechos ?? [];
  const lista = pasos.map((p) => ({ ...p, hecho: p.auto ? Boolean(auto[p.auto]) : marcados.includes(p.id) }));
  const cuantos = lista.filter((p) => p.hecho).length;
  return { pasos: lista, cuantos, total: lista.length, completo: cuantos === lista.length, siguiente: lista.find((p) => !p.hecho) ?? null };
}

/** Los 7 días de la semana (lunes a domingo): true si ese día completaste el ritual */
export const semanaRitual = (pasos, registro, tomates, lunes) =>
  diasSemana(lunes).map((dia) => {
    const delDia = registro[claveDia(dia)];
    return estadoRitual(pasos, delDia, autoDelDia(tomates, dia, delDia)).completo;
  });

/** Olvida los días de hace más de 2 semanas */
export function recortar(registro, hoy) {
  const limite = +sumarDias(inicioDia(hoy), -GUARDAR_DIAS);
  return Object.fromEntries(Object.entries(registro).filter(([clave]) => +desdeClave(clave) >= limite));
}

/** Marca o desmarca un paso de un día */
export function alternarPaso(registro, dia, id) {
  const clave = claveDia(dia);
  const hechos = registro[clave]?.hechos ?? [];
  const nuevos = hechos.includes(id) ? hechos.filter((h) => h !== id) : [...hechos, id];
  return recortar({ ...registro, [clave]: { ...registro[clave], hechos: nuevos } }, dia);
}

/** Guarda tu porqué de un día */
export const cambiarPorque = (registro, dia, texto) =>
  recortar({ ...registro, [claveDia(dia)]: { ...registro[claveDia(dia)], porque: texto.slice(0, 140) } }, dia);
