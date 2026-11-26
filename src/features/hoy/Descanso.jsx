import { useConsejosDescanso } from '../../hooks/useContenido.js';
import { usePomodoro } from '../../hooks/usePomodoro.js';
import Tarjeta from '../../components/ui/Tarjeta.jsx';

/** Durante el descanso: un consejo del libro (cambia en cada tomate del ciclo) */
export default function Descanso() {
  const consejos = useConsejosDescanso();
  const { estado } = usePomodoro();
  if (estado.fase !== 'descanso') return null;

  const consejo = consejos[estado.ciclo % consejos.length];
  const titulo = estado.largo ? 'Descanso largo: 15 minutos' : 'Descanso: 5 minutos';
  return <Tarjeta pieza={consejo.pieza} titulo={titulo} texto={consejo.texto} color="menta" />;
}
