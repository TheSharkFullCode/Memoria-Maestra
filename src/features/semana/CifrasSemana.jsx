import { formatearMinutos } from '../../utils/tiempo.js';
import styles from './CifrasSemana.module.css';

/** Las cuatro cifras de la semana: foco, días con foco, conectado y cuánto de lo conectado fue foco */
export default function CifrasSemana({ panel }) {
  const cifras = [
    { id: 'foco', valor: formatearMinutos(panel.minutos), texto: 'de foco' },
    { id: 'dias', valor: `${panel.diasConFoco} de 7`, texto: 'días con foco' },
    { id: 'conexion', valor: formatearMinutos(panel.conexion), texto: 'conectado' },
    { id: 'aprovecha', valor: `${panel.aprovechamiento} %`, texto: 'de lo conectado fue foco' },
  ];

  return (
    <dl className={styles.cifras}>
      {cifras.map((c) => (
        <div key={c.id}>
          <dt>{c.texto}</dt>
          <dd>{c.valor}</dd>
        </div>
      ))}
    </dl>
  );
}
