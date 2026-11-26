import styles from './Ventana.module.css';

/** Tarjeta grande de una pantalla. «ancha» ocupa toda la fila; «color» tiñe el borde superior */
export default function Ventana({ titulo, color, ancha = false, children }) {
  return (
    <section className={`${styles.ventana} ${ancha ? styles.ancha : ''}`} data-color={color}>
      {titulo && <h2 className="rotulo">{titulo}</h2>}
      {children}
    </section>
  );
}
