import { CLAVES } from '../data/config.js';

/* Copia de seguridad: todos los datos de la web en un archivo JSON. */
export function crearCopia(leerClave) {
  const datos = Object.fromEntries(Object.entries(CLAVES).map(([nombre, clave]) => [nombre, leerClave(clave)]));
  return JSON.stringify({ app: 'memoria-maestra', version: 1, fecha: new Date().toISOString(), datos }, null, 2);
}

/** Devuelve los datos de la copia o lanza un error si el archivo no es válido */
export function leerCopia(texto) {
  const copia = JSON.parse(texto);
  if (copia?.app !== 'memoria-maestra' || typeof copia.datos !== 'object') {
    throw new Error('Este archivo no es una copia de Memoria Maestra.');
  }
  return copia.datos;
}
