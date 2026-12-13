/*
 * Los modos de concentración del Pomodoro. Cada tomate guarda cuántos minutos fueron a cada modo.
 * Para añadir un modo nuevo solo se añade un objeto aquí (principio abierto/cerrado).
 * objetivo = tomates por semana (de lunes a domingo, fines de semana incluidos). Son retos: al cumplir uno empieza otra ronda.
 */
export const MODOS = [
  {
    id: 'memorizar',
    nombre: 'Memorizar',
    color: 'violeta',
    pieza: 'cerebro-bombilla',
    objetivo: 5,
    ayuda: 'Convierte cada idea en una imagen VEIAS y colócala en tu almacén mental.',
  },
  {
    id: 'repasar',
    nombre: 'Repasar',
    color: 'menta',
    pieza: 'cerebro-recordar',
    objetivo: 5,
    ayuda: 'Fichas que tocan hoy y hoja en blanco: escribe lo que recuerdas sin mirar.',
  },
  {
    id: 'estudiar',
    nombre: 'Estudiar / leer',
    color: 'azul',
    pieza: 'libro',
    objetivo: 10,
    ayuda: 'Entiende antes de memorizar: ¿qué es, para qué sirve, un ejemplo y cómo lo aplico?',
  },
  {
    id: 'codigo',
    nombre: 'Código / trabajo',
    color: 'naranja',
    pieza: 'portatil',
    objetivo: 15,
    ayuda: 'Una sola tarea, sin notificaciones. Lo que haces con las manos no se olvida.',
  },
  {
    id: 'ingles',
    nombre: 'Inglés',
    color: 'rosa',
    pieza: 'ingles',
    objetivo: 5,
    ayuda: 'Sonido clave + imagen para cada palabra nueva, y dilo en voz alta.',
  },
];
