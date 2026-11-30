/* Tus propias frases: añadir sin repetir, quitar y elegir una al azar. Funciones puras. */
import { MAX_FRASE } from '../data/mis-frases.js';
import { inicioDia } from './fechas.js';

const normal = (texto) => texto.trim().replace(/\s+/g, ' ').toLowerCase();

/** Pone la primera letra en mayúscula para que todas se vean igual */
const pulir = (texto) => {
  const limpio = texto.trim().replace(/\s+/g, ' ').slice(0, MAX_FRASE);
  return limpio.charAt(0).toUpperCase() + limpio.slice(1);
};

/** ¿Ya tienes esta frase? (sin mirar mayúsculas ni espacios) */
export const yaGuardada = (lista, texto) => lista.some((f) => normal(f.texto) === normal(texto));

/** Añade una frase al principio. Si está vacía o repetida, la lista no cambia */
export function anadirFrase(lista, texto, id, ahora) {
  if (normal(texto).length < 3 || yaGuardada(lista, texto)) return lista;
  return [{ id, texto: pulir(texto), creada: ahora }, ...lista];
}

export const quitarFrase = (lista, id) => lista.filter((f) => f.id !== id);

/** Una frase «al azar» pero fija para cada tomate: la semilla es el id del tomate */
export function fraseAlAzar(lista, semilla) {
  if (lista.length === 0) return null;
  const numero = [...String(semilla)].reduce((suma, letra) => (suma * 31 + letra.charCodeAt(0)) >>> 0, 7);
  return lista[numero % lista.length];
}

/** Frases para el recordatorio: si hoy escribiste alguna, solo las tuyas; si no, las tuyas y las de Brian Tracy */
export function poolRecordatorio(misFrases, frasesTracy, ahora) {
  const propias = misFrases.map((f) => ({ id: f.id, texto: f.texto, autor: 'Tu frase' }));
  if (misFrases.some((f) => f.creada >= +inicioDia(ahora))) return propias;
  return [...propias, ...frasesTracy.map((f) => ({ id: f.texto, texto: f.texto, autor: 'Brian Tracy' }))];
}
