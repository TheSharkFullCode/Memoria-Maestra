import { useRegistro } from '../../hooks/useRegistro.js';
import { useResumenSemana } from '../../hooks/useResumenSemana.js';
import FilaObjetivo from './FilaObjetivo.jsx';
import styles from './RitmoSemana.module.css';

/** Tu ritmo de la semana por modo, justo debajo del tomate: ves qué modo vas dejando atrás antes de empezar */
export default function RitmoSemana() {
  const { progresos } = useResumenSemana();
  const { cambiarObjetivo } = useRegistro();
  return (
    <section className={styles.ritmo} aria-labelledby="titulo-ritmo">
      <h3 id="titulo-ritmo" className={styles.titulo}>Tu ritmo de la semana (guía)</h3>
      <ul className="lista-limpia">
        {progresos.map((p) => (
          <FilaObjetivo key={p.modo.id} progreso={p} alCambiar={cambiarObjetivo} />
        ))}
      </ul>
    </section>
  );
}
