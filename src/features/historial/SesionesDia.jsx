import FilaTomate from './FilaTomate.jsx';
import ResumenDia from './ResumenDia.jsx';
import listas from './FilaTomate.module.css';
import styles from './DiaHistorial.module.css';

/** Las sesiones del día plegadas (hoy, abiertas) con el reparto por modos */
export default function SesionesDia({ tomates, abierto }) {
  return (
    <details className={styles.detalle} open={abierto}>
      <summary>{tomates.length === 1 ? 'La sesión' : `Las ${tomates.length} sesiones`} y el reparto por modos</summary>
      <ResumenDia tomates={tomates} />
      <ul className={listas.lista}>
        {tomates.map((t) => (
          <FilaTomate key={t.id} tomate={t} />
        ))}
      </ul>
    </details>
  );
}
