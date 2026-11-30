import { buscarModo } from '../../hooks/useContenido.js';
import { useAhora } from '../../hooks/useAhora.js';
import { usePomodoro } from '../../hooks/usePomodoro.js';
import { resumirTramos } from '../../utils/resumen-tramos.js';
import { formatearReloj } from '../../utils/tiempo.js';
import styles from './TramosTomate.module.css';

/** Debajo del tomate: dónde se está apuntando el tiempo y cuánto lleva cada modo */
export default function TramosTomate() {
  const { estado } = usePomodoro();
  const ahora = useAhora(1000);
  const tramos = estado.tomate?.tramos ?? [];
  if (estado.fase !== 'foco' || tramos.length === 0) return null;

  const actual = buscarModo(estado.modo);
  const resumen = resumirTramos(tramos, ahora).map((r) => ({ ...r, ...buscarModo(r.modo) }));

  return (
    <div className={styles.tramos}>
      <p className={styles.guardando} data-color={actual.color} aria-live="polite">
        <span className={estado.pausado ? styles.punto : `${styles.punto} ${styles.vivo}`} aria-hidden="true" />
        {estado.pausado ? 'En pausa · ' : 'Guardando en '}
        <strong>{actual.nombre}</strong>
      </p>
      <div className={styles.barra} aria-hidden="true">
        {resumen.map((r) => (
          <span key={r.id} data-color={r.color} style={{ flexGrow: r.ms }} />
        ))}
      </div>
      <ul className={styles.leyenda}>
        {resumen.map((r) => (
          <li key={r.id} data-color={r.color}>
            {r.nombre}: <strong>{formatearReloj(r.ms)}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}
