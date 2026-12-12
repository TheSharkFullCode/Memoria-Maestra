/*
 * Tus asignaturas, en orden de prioridad. Cada tomate puede ir a una asignatura (se guarda en el tomate).
 * modo = el modo del Pomodoro que se elige solo al escoger la asignatura (puedes cambiarlo a mano).
 * Para añadir una asignatura: un objeto aquí y sus tomates en data/horario.js.
 */
export const ASIGNATURAS = [
  { id: 'fundamentos', nombre: 'Fundamentos de aplicaciones web', corto: 'Fundamentos', color: 'azul', pieza: 'libro', modo: 'estudiar' },
  { id: 'cascada', nombre: 'Cascada (web de CSS)', corto: 'Cascada', color: 'rosa', pieza: 'bloques', modo: 'codigo' },
  { id: 'deberes-js', nombre: 'Deberes del curso de JS (Zoom)', corto: 'Deberes JS', color: 'naranja', pieza: 'lapiz', modo: 'codigo' },
  { id: 'esqueleto', nombre: 'Esqueleto useCustom-Hooks', corto: 'Esqueleto', color: 'menta', pieza: 'gancho', modo: 'codigo' },
];

/** Si un día no hay deberes de JS (o están por debajo de tu nivel), ese tomate va a Fundamentos */
export const SUSTITUTO = { 'deberes-js': 'fundamentos' };
