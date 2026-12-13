import { usePomodoro } from '../../hooks/usePomodoro.js';
import CampoMateria from './CampoMateria.jsx';
import CierreTomate from './CierreTomate.jsx';
import SelectorAsignatura from './SelectorAsignatura.jsx';
import SelectorModo from './SelectorModo.jsx';

/**
 * Debajo del tomate: al cumplir uno, el cierre (copa, frase y recuerdo) ocupa el sitio de las opciones;
 * después vuelven asignatura, modo y tarea. Así la tarjeta no crece de golpe y no descuadra la página.
 */
export default function OpcionesTomate() {
  const { estado } = usePomodoro();
  if (estado.pendienteNota) return <CierreTomate />;
  return (
    <>
      <SelectorAsignatura />
      <SelectorModo />
      <CampoMateria />
    </>
  );
}
