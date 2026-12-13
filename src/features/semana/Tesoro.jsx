import BarraProgreso from '../../components/ui/BarraProgreso.jsx';
import styles from './Tesoros.module.css';

/** Una ficha de tesoro: su nombre, la cifra grande, sus iconos ganados, la barra hacia el siguiente y una nota */
export default function Tesoro({ color, titulo, cifra, iconos, avance, nota }) {
  return (
    <section className={styles.tesoro} data-color={color} aria-label={titulo}>
      <p className={styles.titulo}>{titulo}</p>
      <p className={styles.cifra}>{cifra}</p>
      <p className={styles.iconos} aria-hidden="true">{iconos}</p>
      <BarraProgreso valor={avance} etiqueta={`${titulo}: ${Math.round(avance)} % hacia el siguiente`} />
      <p className={styles.nota}>{nota}</p>
    </section>
  );
}
