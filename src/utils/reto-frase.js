/* Reto de la frase: cuál toca cada 3 horas y cuánto se parece lo que escribes de memoria. Funciones puras. */
import { FRASE_HORAS } from '../data/config.js';
import { inicioDia } from './fechas.js';

const BLOQUE_MS = FRASE_HORAS * 3_600_000;

export const bloqueFrase = (ahora) => Math.floor(ahora / BLOQUE_MS);

/** Milisegundos que faltan para la siguiente frase */
export const faltaParaCambio = (ahora) => (bloqueFrase(ahora) + 1) * BLOQUE_MS - ahora;

/** La frase que toca: la del bloque más las veces que pulsaste «Otra frase» en este bloque */
export function fraseQueToca(frases, ahora, elegida = {}) {
  const bloque = bloqueFrase(ahora);
  const extra = elegida.bloque === bloque ? elegida.extra : 0;
  return frases[(bloque + extra) % frases.length];
}

/** Palabras sin tildes, mayúsculas ni signos */
export const palabras = (texto) => texto.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zñ0-9\s]/g, ' ').split(/\s+/).filter(Boolean);

/** Cuánto recordaste: porcentaje de palabras acertadas y las que faltaron */
export function parecido(original, escrito) {
  const quedan = palabras(escrito);
  const tokens = original.split(/\s+/).filter((t) => palabras(t).length > 0);
  const faltan = tokens.filter((t) => {
    const i = quedan.indexOf(palabras(t)[0]);
    if (i !== -1) quedan.splice(i, 1);
    return i === -1;
  });
  return { porcentaje: Math.round(((tokens.length - faltan.length) / tokens.length) * 100), faltan: faltan.map((t) => t.replace(/[^\p{L}\d]/gu, '')) };
}

/** Con un 85 % de las palabras, el reto está cumplido */
export const retoSuperado = (resultado) => resultado.porcentaje >= 85;

/** Apunta una frase memorizada: { 'clave': { veces, ultima } } */
export function apuntar(retos, texto, ahora) {
  const clave = palabras(texto).join(' ');
  return { ...retos, [clave]: { veces: (retos[clave]?.veces ?? 0) + 1, ultima: ahora } };
}

/** Cuántas frases distintas has memorizado y cuántas hoy */
export const contarRetos = (retos, ahora, lista = Object.values(retos)) => ({
  total: lista.length,
  hoy: lista.filter((r) => r.ultima >= +inicioDia(ahora)).length,
});

export const yaMemorizada = (retos, texto) => Boolean(retos[palabras(texto).join(' ')]);
