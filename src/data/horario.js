/*
 * Tu horario: solo tomates (25 min de una asignatura). Lunes a viernes trabajas hasta las 17:00 y la clase de JS por Zoom
 * es de 18:30 a 21:00, por eso los tomates van antes y después. Índice 0 = lunes … 6 = domingo.
 * modo (opcional) = el modo del tomate; si falta, vale el de su asignatura (data/asignaturas.js).
 * Desde la web se cambia con «✏️ Editar» en Hoy (se guarda en mm:horario).
 */
const LABORABLE = [
  { inicio: '18:00', fin: '18:25', tipo: 'tomate', asignatura: 'fundamentos' },
  { inicio: '21:30', fin: '21:55', tipo: 'tomate', asignatura: 'cascada' },
  { inicio: '22:00', fin: '22:25', tipo: 'tomate', asignatura: 'deberes-js' },
  { inicio: '22:30', fin: '22:55', tipo: 'tomate', asignatura: 'esqueleto' },
];

const FINDE = [
  { inicio: '10:00', fin: '10:25', tipo: 'tomate', asignatura: 'cascada' },
  { inicio: '10:30', fin: '10:55', tipo: 'tomate', asignatura: 'cascada' },
];

export const HORARIO = [LABORABLE, LABORABLE, LABORABLE, LABORABLE, LABORABLE, FINDE, FINDE];
