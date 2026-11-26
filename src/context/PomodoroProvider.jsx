import { useMemo } from 'react';
import { useRegistro } from '../hooks/useRegistro.js';
import { usePomodoroMotor } from '../hooks/usePomodoroMotor.js';
import { parar } from '../utils/pomodoro-fin.js';
import { PomodoroContext } from './contextos.js';

/** Hace que el Pomodoro siga corriendo aunque cambies de página */
export default function PomodoroProvider({ children }) {
  const { guardarTomate, iniciarConexion } = useRegistro();
  const { estado, acciones, setEstado } = usePomodoroMotor({ guardarTomate, iniciarConexion });

  const valor = useMemo(() => {
    const pararTomate = () => {
      const resultado = parar(estado, Date.now());
      if (resultado.guardar) guardarTomate(resultado.guardar);
      setEstado(resultado.estado);
    };
    return { estado, ...acciones, parar: pararTomate };
  }, [estado, acciones, guardarTomate, setEstado]);

  return <PomodoroContext.Provider value={valor}>{children}</PomodoroContext.Provider>;
}
