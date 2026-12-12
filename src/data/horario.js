/*
 * Tu horario: lunes a viernes trabajas hasta las 17:00 y terminas como muy tarde a las 23:00.
 * tipo: 'tomate' (25 min de una asignatura) · 'clase' (Zoom, no es un tomate) · 'descanso'.
 * Entre tomates seguidos hay 5 minutos de descanso. Índice 0 = lunes … 6 = domingo.
 */
const LABORABLE = [
  { inicio: '17:00', fin: '18:00', tipo: 'descanso', texto: 'Comer, descansar y desconectar' },
  { inicio: '18:00', fin: '18:25', tipo: 'tomate', asignatura: 'fundamentos' },
  { inicio: '18:25', fin: '18:30', tipo: 'descanso', texto: 'Conectarte al Zoom' },
  { inicio: '18:30', fin: '21:00', tipo: 'clase', texto: 'Clase de JS por Zoom (franja reservada)' },
  { inicio: '21:00', fin: '21:30', tipo: 'descanso', texto: 'Cenar y desconectar' },
  { inicio: '21:30', fin: '21:55', tipo: 'tomate', asignatura: 'cascada' },
  { inicio: '22:00', fin: '22:25', tipo: 'tomate', asignatura: 'deberes-js' },
  { inicio: '22:30', fin: '22:55', tipo: 'tomate', asignatura: 'esqueleto' },
];

const FINDE = [
  { inicio: '10:00', fin: '10:25', tipo: 'tomate', asignatura: 'cascada' },
  { inicio: '10:30', fin: '10:55', tipo: 'tomate', asignatura: 'cascada' },
  { inicio: '11:00', fin: '15:00', tipo: 'descanso', texto: 'Entrenar, ducha, desayuno y compra' },
];

export const HORARIO = [LABORABLE, LABORABLE, LABORABLE, LABORABLE, LABORABLE, FINDE, FINDE];
