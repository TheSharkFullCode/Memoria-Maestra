import { claveDia, sumarDias, inicioDia } from './fechas.js';

/**
 * Días seguidos (hasta hoy) con al menos un tomate completo.
 * Si hoy todavía no hay tomate, la racha de ayer sigue viva.
 */
export function racha(tomates, hoy) {
  const dias = new Set(tomates.filter((t) => t.completo).map((t) => claveDia(t.fin)));
  let dia = inicioDia(hoy);
  if (!dias.has(claveDia(dia))) dia = sumarDias(dia, -1);
  let total = 0;
  while (dias.has(claveDia(dia))) {
    total += 1;
    dia = sumarDias(dia, -1);
  }
  return total;
}
