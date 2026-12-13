import styles from './NuevaFicha.module.css';

/** Una cara de la ficha como tarjeta de estudio con renglones: grande para escribir cómodo, con su contador */
export default function CaraFicha({ lado, titulo, color, valor, alCambiar, ejemplo, max }) {
  const id = `cara-${lado}`;
  return (
    <div className={styles.cara} data-color={color} data-lado={lado}>
      <label htmlFor={id} className={styles.titulo}>
        <span>{titulo}</span>
        <small>Cara {lado}</small>
      </label>
      <textarea id={id} value={valor} onChange={(e) => alCambiar(e.target.value)} placeholder={ejemplo} maxLength={max} rows={4} required />
      <span className={styles.contador} aria-hidden="true">{valor.length}/{max}</span>
    </div>
  );
}
