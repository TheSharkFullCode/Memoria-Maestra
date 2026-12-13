import { ASIGNATURAS } from '../data/asignaturas.js';
import { MARCA } from '../data/config.js';
import { CONSEJOS_DESCANSO } from '../data/descanso.js';
import { HORARIO } from '../data/horario.js';
import { ESTADOS_DIA } from '../data/estados-dia.js';
import { CAPITULOS } from '../data/libro/index.js';
import { MENU } from '../data/menu.js';
import { MODOS } from '../data/modos.js';
import { RITUAL } from '../data/ritual.js';

/*
 * Puerta única al contenido estático (principio D de SOLID):
 * las pantallas piden los datos aquí y nunca importan los arrays de data/ directamente.
 */
export const useMarca = () => MARCA;
export const useMenu = () => MENU;
export const useModos = () => MODOS;
export const useCapitulos = () => CAPITULOS;
export const useRitual = () => RITUAL;
export const useConsejosDescanso = () => CONSEJOS_DESCANSO;
export const useAsignaturas = () => ASIGNATURAS;
export const useHorario = () => HORARIO;
export const useEstadosDia = () => ESTADOS_DIA;

/** Una asignatura por su id (null si el tomate no tiene asignatura) */
export const buscarAsignatura = (id) => ASIGNATURAS.find((a) => a.id === id) ?? null;

/** Un modo por su id (si no existe, el primero) */
export const useModo = (id) => MODOS.find((m) => m.id === id) ?? MODOS[0];

/** Busca un modo fuera de los componentes (para cálculos) */
export const buscarModo = (id) => MODOS.find((m) => m.id === id) ?? MODOS[0];
