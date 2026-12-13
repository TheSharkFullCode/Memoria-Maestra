/*
 * Tesoros de tu carrera: se ganan con esfuerzo acumulado y no se pierden (salvo el fuego, que es la racha viva).
 * Para cambiar cuánto cuesta cada uno, se toca solo aquí.
 */

/** 1 diamante 💎 por cada estas horas de foco acumuladas */
export const HORAS_DIAMANTE = 10;

/** Los fuegos de la racha: cuantos más días seguidos con foco, más llamas */
export const FUEGOS = [
  { dias: 3, nombre: 'Chispa', llamas: 1 },
  { dias: 7, nombre: 'Hoguera', llamas: 2 },
  { dias: 14, nombre: 'Incendio', llamas: 3 },
  { dias: 30, nombre: 'Fuego azul', llamas: 4 },
  { dias: 60, nombre: 'Volcán', llamas: 5 },
];
