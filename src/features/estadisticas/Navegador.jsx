import styles from './Navegador.module.css';

/** ← periodo anterior · título · periodo siguiente → */
export default function Navegador({ titulo, alCambiar, puedeAvanzar }) {
  return (
    <div className={styles.navegador}>
      <button type="button" className="boton boton--secundario boton--peque" onClick={() => alCambiar(-1)} aria-label="Periodo anterior">
        ←
      </button>
      <strong className={styles.titulo}>{titulo}</strong>
      <button
        type="button"
        className="boton boton--secundario boton--peque"
        onClick={() => alCambiar(1)}
        disabled={!puedeAvanzar}
        aria-label="Periodo siguiente"
      >
        →
      </button>
    </div>
  );
}
