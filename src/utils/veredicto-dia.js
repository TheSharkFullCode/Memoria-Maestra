/* La nota de un día en el historial, para verlo de un vistazo. Función pura. */
export const VEREDICTOS = {
  redondo: { texto: 'Día redondo', pieza: 'trofeo', color: 'naranja' },
  bueno: { texto: 'Buen día', pieza: 'fuego', color: 'coral' },
  algo: { texto: 'Algo es algo', pieza: 'montana-escalera', color: 'menta' },
  descanso: { texto: 'Día de descanso', pieza: 'luna', color: 'violeta' },
};

/** Redondo: horario cumplido o 100 min de foco · Bueno: 50 min · Algo: lo que sea · Descanso: nada */
export function veredictoDia({ minutos, hechos, total }) {
  if ((total > 0 && hechos >= total) || minutos >= 100) return VEREDICTOS.redondo;
  if (minutos >= 50) return VEREDICTOS.bueno;
  if (minutos > 0) return VEREDICTOS.algo;
  return VEREDICTOS.descanso;
}
