/*
 * Reglas del juego. Los puntos se ACUMULAN para siempre (no vuelven a 0 cada lunes):
 * tu marcador es tu carrera hacia programador. Para cambiar cuánto vale cada cosa, se toca solo aquí.
 */
export const PUNTOS = {
  bloque: 25, // 1 punto por cada 25 minutos de foco (los minutos sueltos se van sumando)
  diaFuego: 1, // +1 por cada día con al menos 5 minutos de foco
  ritual: 1, // +1 por cada día con el ritual completo (los 8 pasos)
  objetivo: 5, // +5 por cada copa ganada (las copas se acumulan para siempre)
};

/** Un día enciende el fuego de la racha con al menos estos minutos de foco */
export const MIN_DIA_ACTIVO = 5;

/** Tu ritmo real de cada día, en tomates de 25 min: 1 es el mínimo que cuenta y 2 tu máximo (el reto) */
export const META_DIA = { minimo: 1, reto: 2 };

/** Tus dos grandes metas */
export const META = { puntos: 1000, horas: 500 };

/** Cada cuántas horas acumuladas se celebra un hito */
export const HITO_HORAS = 10;

/** Niveles según los puntos acumulados. Maestro = la meta de 1000 */
export const NIVELES = [
  { desde: 0, nombre: 'Aprendiz', pieza: 'lapiz' },
  { desde: 50, nombre: 'Constante', pieza: 'fuego' },
  { desde: 150, nombre: 'Enfocado', pieza: 'cohete' },
  { desde: 400, nombre: 'Imparable', pieza: 'trofeo' },
  { desde: 1000, nombre: 'Maestro', pieza: 'birrete' },
];

/**
 * Copas por modo, ACUMULADAS para siempre: cuentan todos tus tomates de ese modo desde el primer día
 * (también los parados a medias, por los minutos que duraron). Una copa ganada no se pierde nunca.
 */
export const COPAS = [
  { id: 'bronce', nombre: 'Bronce', medalla: '🥉', tomates: 5 },
  { id: 'plata', nombre: 'Plata', medalla: '🥈', tomates: 15 },
  { id: 'oro', nombre: 'Oro', medalla: '🥇', tomates: 30 },
  { id: 'diamante', nombre: 'Diamante', medalla: '💎', tomates: 60 },
  { id: 'leyenda', nombre: 'Leyenda', medalla: '👑', tomates: 100 },
];
