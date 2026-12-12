import FilaTomate from './FilaTomate.jsx';
import ResumenDia from './ResumenDia.jsx';
import listas from './FilaTomate.module.css';
import styles from './DiaHistorial.module.css';

/** Plegado: lo que apuntaste en cada asignatura y las sesiones una a una */
export default function DetalleDia({ tomates, filas, otros, abierto }) {
  const apuntes = [...filas.flatMap((f) => f.apuntes.map((a) => ({ ...a, de: f.asignatura.corto }))), ...otros.apuntes];
  return (
    <details className={styles.detalle} open={abierto}>
      <summary>Ver qué hiciste ({tomates.length} {tomates.length === 1 ? 'sesión' : 'sesiones'})</summary>
      {apuntes.length > 0 && (
        <ul className={styles.apuntes}>
          {apuntes.map((a) => (
            <li key={a.id}>
              {a.de && <strong>{a.de}: </strong>}
              {[a.materia, a.nota].filter(Boolean).join(' — ')}
            </li>
          ))}
        </ul>
      )}
      <ResumenDia tomates={tomates} />
      <ul className={listas.lista}>
        {tomates.map((t) => (
          <FilaTomate key={t.id} tomate={t} />
        ))}
      </ul>
    </details>
  );
}
