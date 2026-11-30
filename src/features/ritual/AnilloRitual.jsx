import styles from './AnilloRitual.module.css';

/** Anillo que se llena con los pasos hechos hoy. El color sale del data-color del padre */
export default function AnilloRitual({ cuantos, total }) {
  const porcentaje = (cuantos / total) * 100;
  return (
    <div className={styles.anillo} role="img" aria-label={`${cuantos} de ${total} pasos hechos hoy`}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle className={styles.pista} cx="60" cy="60" r="50" pathLength="100" />
        <circle className={styles.relleno} cx="60" cy="60" r="50" pathLength="100" style={{ strokeDashoffset: 100 - porcentaje }} />
      </svg>
      <span className={styles.cifra} aria-hidden="true">
        <strong>{cuantos}</strong>
        <span>de {total}</span>
      </span>
    </div>
  );
}
