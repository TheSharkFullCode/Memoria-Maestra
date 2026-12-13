/* Configuración en un solo sitio: duraciones del Pomodoro, claves de guardado y marca. */
export const MINUTO = 60_000;

export const DURACION = {
  foco: 25 * MINUTO,
  descanso: 5 * MINUTO,
  descansoLargo: 15 * MINUTO,
};

/** Cada cuántos tomates toca el descanso largo */
export const TOMATES_POR_CICLO = 4;

/** Un tomate son 25 minutos de foco: sirve para pasar minutos a tomates */
export const MIN_POR_TOMATE = 25;

/** Un tomate parado antes de tiempo solo se guarda si duró al menos esto */
export const MIN_GUARDAR = 1 * MINUTO;

export const CLAVES = {
  tomates: 'mm:tomates',
  conexion: 'mm:conexion',
  objetivos: 'mm:objetivos',
  pomodoro: 'mm:pomodoro',
  fichas: 'mm:fichas',
  cierre: 'mm:cierre',
  celebrados: 'mm:celebrados',
  ritual: 'mm:ritual',
  misFrases: 'mm:misfrases',
  historico: 'mm:historico',
  frase: 'mm:frase',
  retos: 'mm:retos',
  horario: 'mm:horario',
};

/** Copia semanal automática: domingo (0) a las 21:00 se descarga la copia (desde la v2 ya no se borra nada) */
export const CIERRE = { dia: 0, hora: 21 };

/** La frase del reto cambia sola cada estas horas (o cuando pulsas «Otra frase») */
export const FRASE_HORAS = 3;

export const MARCA = {
  nombre: 'Memoria Maestra',
  autor: 'Oscar Rodríguez',
  lema: 'Entrena tu memoria. Mide tu compromiso.',
};
