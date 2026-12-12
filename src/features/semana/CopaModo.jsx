import Pieza from '../../components/ui/Pieza.jsx';
import { formatearDecimal } from '../../utils/tiempo.js';
import styles from './Vitrina.module.css';

/** La copa de un modo: su nivel actual, las medallas ganadas, la barra hacia la siguiente y lo que falta */
export default function CopaModo({ copa, como: Etiqueta = 'li' }) {
  const { modo, ganadas, actual, siguiente, falta, porcentaje, tomates } = copa;
  return (
    <Etiqueta className={`${styles.tarjeta} ${actual ? styles.ganada : styles.pendiente}`} data-color={modo.color}>
      <span className={styles.copa}><Pieza nombre="trofeo" tam="md" decorativa /></span>
      <span>{modo.nombre.split('/')[0]}</span>
      <span className={styles.medallas} aria-label={`${ganadas.length} copas`}>
        {actual ? ganadas.map((n) => <span key={n.id} title={n.nombre}>{n.medalla}</span>) : 'Sin copa aún'}
      </span>
      <span className={styles.barra} aria-hidden="true"><span style={{ width: `${porcentaje}%` }} /></span>
      <small>
        {siguiente ? `Faltan ${formatearDecimal(falta)} para ${siguiente.medalla}` : '¡Todas!'} · llevas {formatearDecimal(tomates)}
      </small>
    </Etiqueta>
  );
}
