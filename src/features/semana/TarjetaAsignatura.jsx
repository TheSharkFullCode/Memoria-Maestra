import AnilloProgreso from '../../components/ui/AnilloProgreso.jsx';
import Pieza from '../../components/ui/Pieza.jsx';
import TomateMini from '../../components/ui/TomateMini.jsx';
import styles from './VentanaAsignaturas.module.css';

/** Una asignatura en vertical: prioridad, anillo de la semana, tomates, lo que falta, la próxima y un consejo */
export default function TarjetaAsignatura({ asignatura, hechos, objetivo, prioridad, proximo }) {
  const faltan = Math.max(0, objetivo - hechos);
  const porcentaje = objetivo > 0 ? Math.round(Math.min(100, (hechos / objetivo) * 100)) : 0;
  return (
    <li className={styles.tarjeta} data-color={asignatura.color}>
      <div className={styles.cabeza}>
        <span className={styles.prioridad}>{prioridad}</span>
        <Pieza nombre={asignatura.pieza} tam="sm" estilo="burbuja" color={asignatura.color} decorativa />
      </div>
      <h3 className={styles.nombre}>{asignatura.corto}</h3>
      <AnilloProgreso valor={hechos} total={objetivo} texto={`${porcentaje} %`} etiqueta={`${hechos} de ${objetivo} tomates`} />
      <span className={styles.tomates}>
        {Array.from({ length: Math.max(objetivo, hechos) }, (_, i) => (
          <TomateMini key={i} color={asignatura.color} hecho={i < hechos} />
        ))}
      </span>
      <p className={styles.falta}>{faltan > 0 ? `Te faltan ${faltan} de ${objetivo}` : '¡Semana cumplida! ✅'}</p>
      {proximo && <p className="nota">Próximo: {proximo.cuando} a las {proximo.hora}</p>}
      <p className={styles.consejo}>💡 {asignatura.consejo}</p>
    </li>
  );
}
