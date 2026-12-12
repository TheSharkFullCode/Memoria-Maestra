import styles from './AnilloProgreso.module.css';

/** Anillo pequeño que se llena con valor / total. Toma el color del data-color del padre */
export default function AnilloProgreso({ valor, total, texto, etiqueta }) {
  const porcentaje = total > 0 ? Math.min(100, (valor / total) * 100) : 0;
  return (
    <div className={styles.anillo} role="img" aria-label={etiqueta}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle className={styles.pista} cx="60" cy="60" r="48" pathLength="100" />
        <circle className={styles.relleno} cx="60" cy="60" r="48" pathLength="100" style={{ strokeDashoffset: 100 - porcentaje }} />
      </svg>
      <strong className={styles.cifra} aria-hidden="true">{texto}</strong>
    </div>
  );
}
