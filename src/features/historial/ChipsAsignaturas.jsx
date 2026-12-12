import TomateMini from '../../components/ui/TomateMini.jsx';
import styles from './DiaHistorial.module.css';

/** Cada asignatura del día en una pastilla: sus tomates (lleno = hecho, apagado = faltó) y hechos/plan */
export default function ChipsAsignaturas({ filas, otros }) {
  return (
    <ul className={styles.chips}>
      {filas.map(({ asignatura, plan, hechos }) => (
        <li key={asignatura.id} className={styles.chip} data-color={asignatura.color}>
          {Array.from({ length: Math.max(plan, hechos, 1) }, (_, i) => (
            <TomateMini key={i} color={asignatura.color} hecho={i < hechos} titulo={i < hechos ? 'Hecho' : 'Faltó'} />
          ))}
          <strong>{asignatura.corto}</strong>
          {plan > 0 && <span>{hechos}/{plan}</span>}
        </li>
      ))}
      {otros.cuantos > 0 && (
        <li className={styles.chip} data-color="violeta">
          <strong>Otras cosas</strong>
          <span>{otros.cuantos}</span>
        </li>
      )}
    </ul>
  );
}
