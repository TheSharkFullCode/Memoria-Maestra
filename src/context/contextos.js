import { createContext } from 'react';

/** Datos guardados: tomates, conexión, objetivos y fichas */
export const RegistroContext = createContext(null);

/** El Pomodoro en marcha (sigue corriendo aunque cambies de página) */
export const PomodoroContext = createContext(null);

/** La nube (Supabase): si has entrado, con qué email, si está todo guardado y cómo salir */
export const NubeContext = createContext(null);
