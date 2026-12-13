import { useRegistro } from '../../hooks/useRegistro.js';
import { useResumenSemana } from '../../hooks/useResumenSemana.js';
import FilaObjetivo from './FilaObjetivo.jsx';
import styles from './RitmoSemana.module.css';

/** Tus retos de la semana por modo, en grande y a todo el ancho: ves qué modo vas dejando atrás */
export default function RitmoSemana() {
  const { progresos } = useResumenSemana();
  const { cambiarObjetivo } = useRegistro();
  return (
    <ul className={styles.ritmo} aria-label="Tus retos de la semana">
      {progresos.map((p) => (
        <FilaObjetivo key={p.modo.id} progreso={p} alCambiar={cambiarObjetivo} />
      ))}
    </ul>
  );
}
