import Pieza from './Pieza.jsx';
import styles from './Cifra.module.css';

/** Un número grande con su icono y su explicación (estadísticas y resúmenes) */
export default function Cifra({ pieza, valor, texto, color }) {
  return (
    <div className={styles.cifra} data-color={color}>
      <Pieza nombre={pieza} tam="sm" decorativa />
      <strong className={styles.valor}>{valor}</strong>
      <span className="nota">{texto}</span>
    </div>
  );
}
