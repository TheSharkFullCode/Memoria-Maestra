import styles from './BarraProgreso.module.css';

/** Barra de progreso accesible (0-100). El color sale del tema data-color del padre o del prop */
export default function BarraProgreso({ valor, etiqueta, color, cumplida = false }) {
  const porcentaje = Math.round(Math.max(0, Math.min(100, valor)));
  return (
    <div
      className={`${styles.barra} ${cumplida ? styles.cumplida : ''}`}
      data-color={color}
      role="progressbar"
      aria-label={etiqueta}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={porcentaje}
    >
      <span className={styles.relleno} style={{ inlineSize: `${porcentaje}%` }} />
    </div>
  );
}
