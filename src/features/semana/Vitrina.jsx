import Pieza from '../../components/ui/Pieza.jsx';
import styles from './Vitrina.module.css';

/** Una copa por objetivo: se enciende cuando lo cumples */
export default function Vitrina({ progresos }) {
  const ganadas = progresos.filter((p) => p.cumplido).length;
  return (
    <div className={styles.vitrina}>
      <p className={styles.titulo}>
        🏆 <strong>{ganadas}</strong> de {progresos.length} copas esta semana
      </p>
      <ul className={styles.copas}>
        {progresos.map((p) => (
          <li key={p.modo.id} className={p.cumplido ? styles.ganada : styles.pendiente} data-color={p.modo.color}>
            <Pieza nombre="trofeo" tam="md" decorativa />
            <span>{p.modo.nombre.split('/')[0]}</span>
            <small>{p.cumplido ? '¡Ganada!' : `${Math.round(p.porcentaje)} %`}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}
