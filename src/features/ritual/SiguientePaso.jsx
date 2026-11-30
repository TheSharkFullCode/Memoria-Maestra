import { Link } from 'react-router-dom';
import Pieza from '../../components/ui/Pieza.jsx';
import styles from './SiguientePaso.module.css';

/** El paso que toca ahora, con el botón para hacerlo o marcarlo */
export default function SiguientePaso({ paso, alMarcar }) {
  const escribir = () => document.getElementById('mi-porque')?.focus();
  return (
    <div className={styles.siguiente} data-color={paso.color}>
      <Pieza nombre={paso.pieza} tam="md" decorativa />
      <div className={styles.texto}>
        <span className={styles.etiqueta}>Ahora te toca</span>
        <strong>
          {paso.titulo} · {paso.tiempo}
        </strong>
      </div>
      <div className={styles.acciones}>
        {paso.enlace && (
          <Link to={paso.enlace} className="boton boton--tomate boton--peque">
            ▶ Ir
          </Link>
        )}
        {paso.auto === 'porque' && (
          <button type="button" className="boton boton--tomate boton--peque" onClick={escribir}>
            ✍ Escribirlo
          </button>
        )}
        {!paso.auto && (
          <button type="button" className="boton boton--primario boton--peque" onClick={() => alMarcar(paso.id)}>
            ✓ Ya lo hice
          </button>
        )}
      </div>
    </div>
  );
}
