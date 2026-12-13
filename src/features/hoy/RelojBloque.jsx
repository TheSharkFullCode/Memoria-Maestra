import { usePomodoro } from '../../hooks/usePomodoro.js';
import { useRestante } from '../../hooks/useRestante.js';
import { formatearReloj } from '../../utils/tiempo.js';
import styles from './BloqueHorario.module.css';

/** El mismo reloj y la misma barra que el tomate grande, en pequeño, dentro del bloque del horario que está en marcha */
export default function RelojBloque() {
  const { estado } = usePomodoro();
  const { restante, progreso } = useRestante(estado);

  return (
    <span className={styles.reloj} role="timer" aria-label={`Quedan ${formatearReloj(restante)}`}>
      <strong>{estado.pausado ? '⏸ ' : ''}{formatearReloj(restante)}</strong>
      <span className={styles.barra}><span style={{ inlineSize: `${Math.round(progreso * 100)}%` }} /></span>
    </span>
  );
}
