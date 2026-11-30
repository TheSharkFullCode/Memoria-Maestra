import styles from './MisFrases.module.css';

const VISIBLES = 3;

/** Tus frases en una lista compacta: las 3 más nuevas a la vista y el resto plegadas */
export default function ListaFrases({ frases, alBorrar }) {
  const fila = (f) => (
    <li key={f.id}>
      <span>{f.texto}</span>
      <button type="button" onClick={() => window.confirm('¿Borrar esta frase?') && alBorrar(f.id)} aria-label={`Borrar la frase: ${f.texto}`}>
        ✕
      </button>
    </li>
  );
  return (
    <div className={styles.listado}>
      <p className={styles.cuenta}>
        Tus frases <b>{frases.length}</b>
      </p>
      <ul className={styles.lista}>{frases.slice(0, VISIBLES).map(fila)}</ul>
      {frases.length > VISIBLES && (
        <details className={styles.mas}>
          <summary>Ver las {frases.length - VISIBLES} anteriores</summary>
          <ul className={styles.lista}>{frases.slice(VISIBLES).map(fila)}</ul>
        </details>
      )}
    </div>
  );
}
