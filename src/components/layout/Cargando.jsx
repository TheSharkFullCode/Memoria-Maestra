import Pieza from '../ui/Pieza.jsx';
import styles from './Cargando.module.css';

/** Lo que se ve mientras carga una página (lazy + Suspense) */
export default function Cargando() {
  return (
    <div className={styles.cargando} role="status">
      <Pieza nombre="tomate-pomodoro" tam="md" flotar decorativa />
      <span className="nota">Cargando…</span>
    </div>
  );
}
