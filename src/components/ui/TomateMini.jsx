import styles from './TomateMini.module.css';

/** Un tomate pequeño del color de su asignatura: lleno si está hecho, solo el borde si falta */
export default function TomateMini({ color, hecho = false, titulo = '' }) {
  const accesible = titulo ? { role: 'img', 'aria-label': titulo } : { 'aria-hidden': true };
  return (
    <svg className={`${styles.tomate} ${hecho ? styles.hecho : ''}`} data-color={color} viewBox="0 0 24 24" {...accesible}>
      {titulo && <title>{titulo}</title>}
      <circle cx="12" cy="13.5" r="8.5" />
      <path className={styles.rabito} d="M12 5.5c-1.5-2-3.5-2.2-5-1.6 1.6.4 2.8 1.2 3.6 2.4M12 5.5c1.4-1.9 3.4-2.1 4.9-1.5-1.6.4-2.8 1.2-3.6 2.4" />
    </svg>
  );
}
