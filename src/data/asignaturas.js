/*
 * Tus asignaturas, en orden de prioridad. Cada tomate puede ir a una asignatura (se guarda en el tomate).
 * modo = el modo del Pomodoro que se elige solo al escoger la asignatura (puedes cambiarlo a mano).
 * Para añadir una asignatura: un objeto aquí y sus tomates en data/horario.js.
 */
export const ASIGNATURAS = [
  { id: 'fundamentos', nombre: 'Fundamentos de aplicaciones web', corto: 'Fundamentos', color: 'azul', pieza: 'libro', modo: 'estudiar', consejo: 'Lee un apartado y explícatelo en voz alta sin mirar: si no sabes decirlo, aún no lo sabes.' },
  { id: 'cascada', nombre: 'Cascada (web de CSS)', corto: 'Cascada', color: 'rosa', pieza: 'bloques', modo: 'codigo', consejo: 'Un paso cada vez: escribe el CSS tú y comprueba en el navegador qué cambia.' },
  { id: 'deberes-js', nombre: 'Deberes del curso de JS (Zoom)', corto: 'Deberes JS', color: 'naranja', pieza: 'lapiz', modo: 'codigo', consejo: 'Antes de programar, escribe en un comentario qué quieres conseguir y qué resultado esperas.' },
  { id: 'esqueleto', nombre: 'Esqueleto useCustom-Hooks', corto: 'Esqueleto', color: 'menta', pieza: 'gancho', modo: 'codigo', consejo: 'Reconstruye de memoria; mira el original solo cuando te atasques de verdad.' },
];

/** Si un día no hay deberes de JS (o están por debajo de tu nivel), ese tomate va a Fundamentos */
export const SUSTITUTO = { 'deberes-js': 'fundamentos' };
