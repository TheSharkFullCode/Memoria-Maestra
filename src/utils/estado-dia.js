/* Cómo fue un día según sus minutos de foco, con tu ritmo real (1 tomate el mínimo, 2 el reto). Función pura. */
import { MIN_POR_TOMATE } from '../data/config.js';
import { META_DIA, MIN_DIA_ACTIVO } from '../data/juego.js';

/** 'reto' (2 tomates o más) · 'minimo' (1 tomate) · 'algo' (al menos 5 min) · 'vacio' */
export function estadoDia(minutos) {
  if (minutos >= META_DIA.reto * MIN_POR_TOMATE) return 'reto';
  if (minutos >= META_DIA.minimo * MIN_POR_TOMATE) return 'minimo';
  return minutos >= MIN_DIA_ACTIVO ? 'algo' : 'vacio';
}

/** ¿El día cuenta como día con foco? */
export const conFoco = (estado) => estado === 'reto' || estado === 'minimo' || estado === 'algo';
