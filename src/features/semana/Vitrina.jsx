import Pieza from '../../components/ui/Pieza.jsx';
import { faltaObjetivo } from '../../utils/objetivos.js';
import { formatearDecimal, formatearMinutos } from '../../utils/tiempo.js';
import styles from './Vitrina.module.css';

/** Una copa por objetivo semanal: se enciende al cumplirlo. Cada una dice cuánto te falta y cuál tienes más cerca */
export default function Vitrina({ progresos }) {
  const ganadas = progresos.filter((p) => p.cumplido).length;
  const pendientes = progresos.filter((p) => !p.cumplido && p.objetivo > 0);
  const cerca = pendientes.reduce((mejor, p) => (!mejor || p.porcentaje > mejor.porcentaje ? p : mejor), null);
  const falta = (p) => faltaObjetivo(p).tomates;

  return (
    <div className={styles.vitrina}>
      <p className={styles.titulo}>
        <strong>{ganadas}</strong> de {progresos.length} copas esta semana
      </p>
      {cerca && (
        <p className={styles.cerca} data-color={cerca.modo.color}>
          🎯 La más cerca: <strong>{cerca.modo.nombre}</strong>. Te faltan {formatearDecimal(falta(cerca))} tomates
          ({formatearMinutos(faltaObjetivo(cerca).minutos)} de foco en ese modo).
        </p>
      )}
      <ul className={styles.copas}>
        {progresos.map((p) => (
          <li key={p.modo.id} className={p.cumplido ? styles.ganada : styles.pendiente} data-color={p.modo.color}>
            <span className={styles.copa}><Pieza nombre="trofeo" tam="md" decorativa /></span>
            <span>{p.modo.nombre.split('/')[0]}</span>
            <span className={styles.barra} aria-hidden="true"><span style={{ width: `${p.porcentaje}%` }} /></span>
            <small>{p.cumplido ? '¡Ganada!' : `${Math.round(p.porcentaje)} % · faltan ${formatearDecimal(falta(p))}`}</small>
          </li>
        ))}
      </ul>
      <p className="nota">Las copas se ganan con tomates de lunes a domingo y vuelven a 0 cada lunes. Puedes ajustar las metas en «Tus objetivos por modo».</p>
    </div>
  );
}
