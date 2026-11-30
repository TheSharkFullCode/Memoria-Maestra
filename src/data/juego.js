/*
 * Reglas del juego de la semana. Para cambiar cuánto vale cada cosa, se toca solo aquí.
 * Los puntos se cuentan por semana (de lunes a domingo) y vuelven a 0 cada lunes.
 */
export const PUNTOS = {
  minuto: 1, // cada minuto de foco, aunque el tomate quede a medias
  tomate: 10, // extra por cada tomate completo de 25 minutos
  objetivo: 50, // extra por cada objetivo semanal cumplido
  diaRacha: 5, // extra por cada día seguido con fuego
  ritual: 20, // extra por cada día con el ritual completo (los 8 pasos)
};

/** Un día enciende el fuego de la racha con al menos estos minutos de foco */
export const MIN_DIA_ACTIVO = 5;

/** Niveles de la semana: desde cuántos puntos empieza cada uno */
export const NIVELES = [
  { desde: 0, nombre: 'Aprendiz', pieza: 'lapiz' },
  { desde: 150, nombre: 'Constante', pieza: 'fuego' },
  { desde: 400, nombre: 'Enfocado', pieza: 'cohete' },
  { desde: 800, nombre: 'Imparable', pieza: 'trofeo' },
  { desde: 1300, nombre: 'Maestro', pieza: 'birrete' },
];
