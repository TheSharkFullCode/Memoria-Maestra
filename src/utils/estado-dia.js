/* Cómo fue un día según sus minutos de foco, con tu ritmo real (1 tomate el mínimo, 2 el reto). Función pura. */
import { MIN_POR_TOMATE } from '../data/config.js';
import { META_DIA, MIN_DIA_ACTIVO } from '../data/juego.js';
import { minutosPorDia } from './estadisticas.js';
import { inicioDia } from './fechas.js';

/** 'reto' (2 tomates o más) · 'minimo' (1 tomate) · 'algo' (al menos 5 min) · 'vacio' */
export function estadoDia(minutos) {
  if (minutos >= META_DIA.reto * MIN_POR_TOMATE) return 'reto';
  if (minutos >= META_DIA.minimo * MIN_POR_TOMATE) return 'minimo';
  return minutos >= MIN_DIA_ACTIVO ? 'algo' : 'vacio';
}

/** ¿El día cuenta como día con foco? */
export const conFoco = (estado) => estado === 'reto' || estado === 'minimo' || estado === 'algo';

/** Cada día con sus minutos y su estado ('hoy' = hoy aún sin foco; 'futuro' = aún no ha llegado) */
export function diasConEstado(tomates, dias, ahora) {
  const hoy = +inicioDia(ahora);
  return minutosPorDia(tomates, dias).map(({ dia, total }) => {
    const estado = estadoDia(total);
    if (+dia > hoy) return { dia, minutos: total, estado: 'futuro', esHoy: false };
    return { dia, minutos: total, estado: +dia === hoy && !conFoco(estado) ? 'hoy' : estado, esHoy: +dia === hoy };
  });
}
