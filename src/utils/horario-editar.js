/* Editar el horario: cambiar, añadir y quitar bloques de un día, y copiar el día a otros. Funciones puras. */
import { minutosDeHora } from './asignaturas.js';

const DURACION = { tomate: 25, descanso: 5, clase: 60 };
const PAUSA = 5;
const PRIMERA_HORA = '18:00';
const ULTIMO_MINUTO = 23 * 60 + 59;

const aHora = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const sumar = (hora, min) => aHora(Math.min(ULTIMO_MINUTO, minutosDeHora(hora) + min));
const ordenar = (dia) => [...dia].sort((a, b) => minutosDeHora(a.inicio) - minutosDeHora(b.inicio));

/** A qué días se copia el día editado (0 = lunes … 6 = domingo) */
export const ALCANCES = { dia: 'dia', laborables: [0, 1, 2, 3, 4], finde: [5, 6], semana: [0, 1, 2, 3, 4, 5, 6] };

/** Cambia un bloque (hora, tipo, asignatura o texto) y deja el día ordenado y con el fin siempre después del inicio */
export function cambiarBloque(dia, indice, cambios, asignaturaPorDefecto = '') {
  return ordenar(
    dia.map((b, i) => {
      if (i !== indice) return b;
      let nuevo = { ...b, ...cambios };
      if (cambios.tipo === 'tomate' && b.tipo !== 'tomate') nuevo = { inicio: b.inicio, fin: b.fin, tipo: 'tomate', asignatura: asignaturaPorDefecto };
      if (cambios.tipo && cambios.tipo !== 'tomate' && b.tipo === 'tomate') nuevo = { inicio: b.inicio, fin: b.fin, tipo: cambios.tipo, texto: cambios.tipo === 'clase' ? 'Clase' : 'Descanso' };
      if (minutosDeHora(nuevo.fin) <= minutosDeHora(nuevo.inicio)) nuevo.fin = sumar(nuevo.inicio, DURACION[nuevo.tipo]);
      return nuevo;
    }),
  );
}

/** Añade un tomate (25 min) o un descanso (5 min) 5 minutos después del último bloque del día */
export function anadirBloque(dia, tipo, asignatura = '') {
  const ultimo = ordenar(dia).at(-1);
  const inicio = ultimo ? sumar(ultimo.fin, tipo === 'tomate' ? PAUSA : 0) : PRIMERA_HORA;
  const base = { inicio, fin: sumar(inicio, DURACION[tipo]), tipo };
  return ordenar([...dia, tipo === 'tomate' ? { ...base, asignatura } : { ...base, texto: 'Descanso' }]);
}

export const quitarBloque = (dia, indice) => dia.filter((_, i) => i !== indice);

/** El horario de la semana con el día «indice» cambiado por «dia» y copiado a los días del alcance */
export function aplicarA(semana, indice, dia, alcance) {
  const dias = alcance === ALCANCES.dia ? [indice] : alcance;
  return semana.map((d, i) => (dias.includes(i) ? dia : d));
}
