import { MINUTO } from '../data/config.js';

const dosCifras = (n) => String(n).padStart(2, '0');

/** 1 500 000 ms → "25:00"; con horas → "1:05:00" */
export function formatearReloj(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return h > 0 ? `${h}:${dosCifras(m)}:${dosCifras(s)}` : `${dosCifras(m)}:${dosCifras(s)}`;
}

/** 135 min → "2 h 15 min"; 40 → "40 min"; 0 → "0 min" */
export function formatearMinutos(minutos) {
  const redondeo = Math.round(minutos);
  const h = Math.floor(redondeo / 60);
  const m = redondeo % 60;
  if (h === 0) return `${m} min`;
  return m === 0 ? `${h} h` : `${h} h ${m} min`;
}

/** Milisegundos a minutos con decimales */
export const aMinutos = (ms) => ms / MINUTO;


/** Un decimal como mucho y con coma: 2.5 → "2,5" */
export const formatearDecimal = (n) => (Math.round(n * 10) / 10).toLocaleString('es-ES');

/** "09:30" a partir de un timestamp */
export function formatearHora(ts) {
  const fecha = new Date(ts);
  return `${dosCifras(fecha.getHours())}:${dosCifras(fecha.getMinutes())}`;
}
