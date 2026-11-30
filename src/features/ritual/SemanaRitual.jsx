import Pieza from '../../components/ui/Pieza.jsx';
import { PUNTOS } from '../../data/juego.js';
import { NOMBRES_DIAS } from '../../utils/fechas.js';
import { textoPuntos } from '../../utils/juego.js';
import styles from './SemanaRitual.module.css';

/** Los 7 días de la semana: sol si completaste el ritual ese día */
export default function SemanaRitual({ semana, indiceHoy }) {
  const hechos = semana.filter(Boolean).length;
  return (
    <div className={styles.semana}>
      <p className={styles.titulo}>
        Ritual completo <strong>{hechos}</strong> de 7 días esta semana · <b>{textoPuntos(hechos * PUNTOS.ritual)}</b>
      </p>
      <ol className={styles.dias}>
        {semana.map((completo, i) => {
          const estado = completo ? 'sol' : i === indiceHoy ? 'hoy' : i < indiceHoy ? 'perdido' : 'futuro';
          return (
            <li key={NOMBRES_DIAS[i]} className={styles[estado]} title={completo ? 'Ritual completo' : ''}>
              <span className={styles.nombre}>{NOMBRES_DIAS[i]}</span>
              <span className={styles.icono} aria-label={completo ? 'completo' : 'sin completar'}>
                {completo ? <Pieza nombre="sol-amanecer" tam="sm" decorativa /> : i === indiceHoy ? '?' : '·'}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
