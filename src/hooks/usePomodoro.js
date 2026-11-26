import { useContext } from 'react';
import { PomodoroContext } from '../context/contextos.js';

/** Acceso al Pomodoro en marcha desde cualquier componente */
export function usePomodoro() {
  const pomodoro = useContext(PomodoroContext);
  if (!pomodoro) throw new Error('usePomodoro necesita estar dentro de <PomodoroProvider>');
  return pomodoro;
}
