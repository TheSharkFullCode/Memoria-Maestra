import { ESCENAS } from './imagenes-escenas.js';
import { PIEZAS_1 } from './imagenes-piezas-1.js';
import { PIEZAS_2 } from './imagenes-piezas-2.js';

/* Catálogo único de imágenes: los componentes piden la imagen por nombre, nunca por ruta. */
const PIEZAS = { ...PIEZAS_1, ...PIEZAS_2 };

export function buscarPieza(nombre) {
  const alt = PIEZAS[nombre];
  if (!alt) return null;
  return { src: `/ilustraciones/piezas/${nombre}.svg`, alt, ancho: 160, alto: 160 };
}

export function buscarEscena(nombre) {
  const escena = ESCENAS[nombre];
  return escena ? { src: `/ilustraciones/${nombre}.svg`, ...escena } : null;
}
