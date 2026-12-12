import TomateMini from '../../components/ui/TomateMini.jsx';
import { formatearMinutos } from '../../utils/tiempo.js';
import styles from './DiaHistorial.module.css';

/** Lo que apuntaste en los tomates (tarea y «¿qué recuerdas?») */
function Apuntes({ apuntes }) {
  if (apuntes.length === 0) return null;
  return (
    <ul className={styles.apuntes}>
      {apuntes.map((a) => (
        <li key={a.id}>{[a.materia && `📌 ${a.materia}`, a.nota && `📝 ${a.nota}`].filter(Boolean).join(' · ')}</li>
      ))}
    </ul>
  );
}

/** Cada asignatura del día: sus tomates (lleno = hecho, borde = faltó), minutos y apuntes */
export default function AsignaturasDia({ filas, otros }) {
  return (
    <ul className="lista-limpia">
      {filas.map(({ asignatura, plan, hechos, minutos, apuntes }) => (
        <li key={asignatura.id} className={styles.asignatura} data-color={asignatura.color}>
          <span className={styles.tomates}>
            {Array.from({ length: Math.max(plan, hechos) }, (_, i) => (
              <TomateMini key={i} color={asignatura.color} hecho={i < hechos} titulo={i < hechos ? 'Hecho' : 'Faltó'} />
            ))}
          </span>
          <strong>{asignatura.corto}</strong>
          <span className="nota">
            {hechos}/{plan} · {formatearMinutos(minutos)} {plan > 0 && hechos >= plan ? '✅' : ''}
          </span>
          <Apuntes apuntes={apuntes} />
        </li>
      ))}
      {otros.cuantos > 0 && (
        <li className={styles.asignatura} data-color="violeta">
          <strong>Otras cosas</strong>
          <span className="nota">{otros.cuantos} sesiones · {formatearMinutos(otros.minutos)}</span>
          <Apuntes apuntes={otros.apuntes} />
        </li>
      )}
    </ul>
  );
}
