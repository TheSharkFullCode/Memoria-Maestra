import { resumenDia } from '../../utils/historial.js';
import { useModos } from '../../hooks/useContenido.js';
import FilaTomate from './FilaTomate.jsx';
import ResumenDia from './ResumenDia.jsx';
import listas from './FilaTomate.module.css';
import styles from './DiaAnterior.module.css';

/** Un día pasado en una tarjeta: su resumen, lo que recordaste y las sesiones plegadas */
export default function DiaAnterior({ dia, tomates }) {
  const { notas } = resumenDia(tomates, useModos());
  const fecha = dia.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
  return (
    <li className={styles.dia}>
      <h3 className={styles.fecha}>{fecha}</h3>
      <ResumenDia tomates={tomates} />
      {notas.length > 0 && (
        <ul className={styles.notas}>
          {notas.map((n) => (
            <li key={n.id}>📝 {n.texto}</li>
          ))}
        </ul>
      )}
      <details className={styles.detalle}>
        <summary>Ver {tomates.length === 1 ? 'la sesión' : `las ${tomates.length} sesiones`}</summary>
        <ul className={listas.lista}>
          {tomates.map((t) => (
            <FilaTomate key={t.id} tomate={t} />
          ))}
        </ul>
      </details>
    </li>
  );
}
