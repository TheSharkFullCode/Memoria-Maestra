import { formatearMinutos } from '../../utils/tiempo.js';
import styles from './RepartoModos.module.css';

/** Barra de colores con el tiempo de cada modo y sus etiquetas, Memorizar primero */
export default function RepartoModos({ reparto, conBarra = true }) {
  const total = reparto.reduce((suma, r) => suma + r.minutos, 0);
  if (total === 0) return null;
  return (
    <div className={styles.reparto}>
      {conBarra && (
        <div className={styles.barra} aria-hidden="true">
          {reparto.map((r) => (
            <span key={r.modo.id} data-color={r.modo.color} style={{ flexGrow: r.minutos }} />
          ))}
        </div>
      )}
      <ul className={styles.chips}>
        {reparto.map((r) => (
          <li key={r.modo.id} data-color={r.modo.color}>
            {r.modo.nombre} · <b>{formatearMinutos(r.minutos)}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}
