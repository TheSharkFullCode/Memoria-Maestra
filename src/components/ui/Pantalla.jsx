import styles from './Pantalla.module.css';

/**
 * Plantilla común de cada pantalla: antetítulo, título con una palabra en degradado,
 * una entradilla y hasta 2 «ventanas» (los hijos).
 */
export default function Pantalla({ antetitulo, titulo, destacado, entradilla, children }) {
  return (
    <div className={`contenedor aparecer ${styles.pantalla}`}>
      <header className={styles.cabecera}>
        <p className="antetitulo">{antetitulo}</p>
        <h1 className={styles.titulo}>
          {titulo} <span className="texto-grad">{destacado}</span>
        </h1>
        {entradilla && <p className="nota">{entradilla}</p>}
      </header>
      <div className={styles.ventanas}>{children}</div>
    </div>
  );
}
