import { useCierreSemanal } from '../../hooks/useCierreSemanal.js';
import styles from './AvisoCierre.module.css';

/** Vigila el cierre semanal y avisa cuando ha descargado la copia */
export default function AvisoCierre() {
  const { aviso, cerrarAviso } = useCierreSemanal();
  if (!aviso) return null;

  return (
    <div className={styles.aviso} role="status">
      <span aria-hidden="true">💾</span>
      <p>{aviso}</p>
      <button type="button" className="boton boton--secundario boton--peque" onClick={cerrarAviso}>
        Entendido
      </button>
    </div>
  );
}
