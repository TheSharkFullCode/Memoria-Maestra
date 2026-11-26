import Pieza from './Pieza.jsx';
import styles from './Tarjeta.module.css';

/** Tarjeta pequeña: icono + título + texto. Se eleva al pasar el ratón */
export default function Tarjeta({ pieza, titulo, texto, color, children }) {
  return (
    <article className={styles.tarjeta} data-color={color}>
      <Pieza nombre={pieza} tam="sm" estilo="burbuja" color={color} decorativa />
      <div className={styles.cuerpo}>
        <h3 className={styles.titulo}>{titulo}</h3>
        {texto && <p className={styles.texto}>{texto}</p>}
        {children}
      </div>
    </article>
  );
}
