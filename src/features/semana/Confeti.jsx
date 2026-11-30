import styles from './Confeti.module.css';

const PIEZAS = Array.from({ length: 28 }, (_, i) => i);

/** Confeti de colores que cae (solo decoración; se apaga si prefieres menos movimiento) */
export default function Confeti() {
  return (
    <div className={styles.confeti} aria-hidden="true">
      {PIEZAS.map((i) => (
        <span key={i} style={{ '--i': i }} />
      ))}
    </div>
  );
}
