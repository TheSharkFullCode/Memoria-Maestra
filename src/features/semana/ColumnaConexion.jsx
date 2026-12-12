import AnilloProgreso from '../../components/ui/AnilloProgreso.jsx';
import { porcentajeFoco } from '../../utils/conexion.js';
import { NOMBRES_DIAS } from '../../utils/fechas.js';
import { formatearMinutos } from '../../utils/tiempo.js';
import styles from './ConexionSemana.module.css';

const color = (p) => (p >= 50 ? 'menta' : p >= 25 ? 'naranja' : 'coral');

/** Un día: anillo con el % del tiempo conectado que fue foco, y debajo «foco de conectado» */
export default function ColumnaConexion({ indice, conectado, foco, hoy }) {
  const porcentaje = porcentajeFoco(foco, conectado);
  const vacio = conectado === 0 && foco === 0;
  return (
    <li className={`${styles.dia} ${hoy ? styles.hoy : ''}`} data-color={vacio ? 'violeta' : color(porcentaje)}>
      <strong className={styles.nombre}>{hoy ? 'Hoy' : NOMBRES_DIAS[indice]}</strong>
      <AnilloProgreso valor={foco} total={conectado} texto={vacio ? '—' : `${porcentaje} %`} etiqueta={`${NOMBRES_DIAS[indice]}: ${porcentaje} % del tiempo conectado fue foco`} />
      <span className={styles.cifras}>
        <strong>{formatearMinutos(foco)}</strong> de foco
        <br />
        de {formatearMinutos(conectado)}
      </span>
    </li>
  );
}
