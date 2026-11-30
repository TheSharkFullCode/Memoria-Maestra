/* Funciones puras de calendario. La semana empieza en lunes y termina en domingo. */
export const NOMBRES_DIAS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
export const DIA_MS = 86_400_000;

export function inicioDia(fecha) {
  const d = new Date(fecha);
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Lunes 00:00 de la semana de la fecha */
export function inicioSemana(fecha) {
  const d = inicioDia(fecha);
  const desdeLunes = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - desdeLunes);
  return d;
}

/** Suma días respetando los cambios de hora */
export function sumarDias(fecha, dias) {
  const d = new Date(fecha);
  d.setDate(d.getDate() + dias);
  return d;
}

/** Los 7 días (Date a las 00:00) a partir de un lunes */
export const diasSemana = (lunes) => Array.from({ length: 7 }, (_, i) => sumarDias(lunes, i));

/** 0 = lunes … 6 = domingo */
export const indiceDia = (fecha) => (new Date(fecha).getDay() + 6) % 7;

export function inicioMes(fecha) {
  const d = inicioDia(fecha);
  d.setDate(1);
  return d;
}

/** Todos los días del mes de la fecha */
export function diasMes(fecha) {
  const primero = inicioMes(fecha);
  const total = new Date(primero.getFullYear(), primero.getMonth() + 1, 0).getDate();
  return Array.from({ length: total }, (_, i) => sumarDias(primero, i));
}

/** Clave única de un día en hora local, p. ej. "2026-1-5" */
export const claveDia = (f, d = new Date(f)) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

/** El día (00:00) de una clave "2026-1-5" */
export const diaDeClave = (clave) => new Date(...clave.split('-').map((n, i) => Number(n) - (i === 1 ? 1 : 0)));
