/* El tiempo conectado (cronómetro de conexión) repartido por días. Funciones puras. */
import { minutosConexion } from './estadisticas.js';
import { sumarDias } from './fechas.js';

/** Minutos conectados de cada día: [{ dia, minutos }] (la sesión abierta cuenta hasta «ahora») */
export const conexionPorDia = (sesiones, dias, ahora) =>
  dias.map((dia) => ({ dia, minutos: minutosConexion(sesiones, dia, sumarDias(dia, 1), ahora) }));

/** Qué parte del tiempo conectado fue foco (0-100) */
export const porcentajeFoco = (foco, conexion) => (conexion > 0 ? Math.min(100, Math.round((foco / conexion) * 100)) : 0);
