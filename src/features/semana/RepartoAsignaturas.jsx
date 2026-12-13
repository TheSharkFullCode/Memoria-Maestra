import BarraProgreso from '../../components/ui/BarraProgreso.jsx';
import { textoUltimaVez } from '../../utils/textos-semana.js';
import { formatearMinutos } from '../../utils/tiempo.js';
import styles from './RepartoAsignaturas.module.css';

const minutos = (m) => (m >= 1 ? formatearMinutos(m) : '—');

/** Minutos de cada asignatura en la semana, cuándo la tocaste por última vez y cuál lleva más tiempo olvidada */
export default function RepartoAsignaturas({ reparto, actual }) {
  const { filas, otras, olvidada } = reparto;

  return (
    <div className={styles.reparto}>
      <ul className={styles.filas}>
        {filas.map((f) => (
          <li key={f.asignatura.id} className={styles.fila} data-color={f.asignatura.color}>
            <p className={styles.linea}>
              <span className={styles.nombre}>{f.asignatura.corto}</span>
              <span className={styles.ultima}>{textoUltimaVez(f.diasDesde)}</span>
              <span className={styles.minutos}>{minutos(f.minutos)}</span>
            </p>
            <BarraProgreso valor={f.porcentaje} etiqueta={`${f.asignatura.corto}: ${minutos(f.minutos)} esta semana`} />
          </li>
        ))}
      </ul>
      {otras >= 1 ? <p className="nota">Sin asignatura: {formatearMinutos(otras)}</p> : null}
      {actual && olvidada ? (
        <p className={styles.aviso} data-color={olvidada.asignatura.color}>
          Le toca a <strong>{olvidada.asignatura.corto}</strong>:{' '}
          {olvidada.diasDesde == null ? 'aún no la has empezado.' : `lleva ${olvidada.diasDesde} días sin tocarse.`}
        </p>
      ) : null}
    </div>
  );
}
