import Pieza from '../../components/ui/Pieza.jsx';
import { NOMBRES_DIAS } from '../../utils/fechas.js';
import { formatearMinutos } from '../../utils/tiempo.js';
import styles from './RachaSemana.module.css';

const TEXTO = { triste: 'sin foco', hoy: 'aún no', futuro: '' };

/** Los 7 días: fuego si hubo foco, cara triste si pasó en blanco */
export default function RachaSemana({ dias, racha }) {
  return (
    <div className={styles.racha}>
      <p className={styles.titulo}>
        <Pieza nombre="fuego" tam="sm" decorativa />
        <strong>{racha}</strong> {racha === 1 ? 'día seguido' : 'días seguidos'} con foco
      </p>
      <ol className={styles.dias}>
        {dias.map((d, i) => (
          <li key={i} className={styles[d.estado]}>
            <span className={styles.nombre}>{NOMBRES_DIAS[i]}</span>
            <span className={styles.icono} aria-hidden="true">
              {d.estado === 'fuego' ? <Pieza nombre="fuego" tam="sm" decorativa /> : d.estado === 'triste' ? '😔' : '·'}
            </span>
            <span className={styles.min}>{d.minutos >= 1 ? formatearMinutos(d.minutos) : TEXTO[d.estado]}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
