import { createContext } from 'react';

/** Datos guardados: tomates, conexión, objetivos y fichas */
export const RegistroContext = createContext(null);

/** El Pomodoro en marcha (sigue corriendo aunque cambies de página) */
export const PomodoroContext = createContext(null);
