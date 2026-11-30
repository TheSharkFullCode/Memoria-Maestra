import { useRecordatorio } from '../../hooks/useRecordatorio.js';
import ListaFrases from './ListaFrases.jsx';
import NuevaFrase from './NuevaFrase.jsx';
import styles from './MisFrases.module.css';

/** Tu recordatorio de ahora (cambia con cada tomate cumplido), añadir frases y la lista plegada */
export default function MisFrases({ frases, alGuardar, alBorrar }) {
  const recordatorio = useRecordatorio();
  return (
    <div className={styles.misFrases}>
      {recordatorio && (
        <figure className={styles.recordatorio}>
          <figcaption>Tu recordatorio · {recordatorio.autor}</figcaption>
          <blockquote>«{recordatorio.texto}»</blockquote>
          <p className="nota">Cambia con cada tomate cumplido.</p>
        </figure>
      )}
      <NuevaFrase frases={frases} alGuardar={alGuardar} />
      <ListaFrases frases={frases} alBorrar={alBorrar} />
    </div>
  );
}
