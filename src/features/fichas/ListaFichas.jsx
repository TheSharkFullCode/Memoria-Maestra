import { useRegistro } from '../../hooks/useRegistro.js';
import styles from './ListaFichas.module.css';

/** Todas tus fichas (desplegable), con la opción de borrar */
export default function ListaFichas({ fichas }) {
  const { borrarFicha } = useRegistro();
  if (fichas.length === 0) return null;

  return (
    <details className={styles.lista}>
      <summary>Ver las fichas de este tema ({fichas.length})</summary>
      <ul className="lista-limpia">
        {fichas.map((f) => (
          <li key={f.id} className={styles.fila}>
            <span>
              <strong>{f.pregunta}</strong> → {f.respuesta}
            </span>
            <button type="button" onClick={() => borrarFicha(f.id)} aria-label={`Borrar la ficha ${f.pregunta}`}>
              ✕
            </button>
          </li>
        ))}
      </ul>
    </details>
  );
}
