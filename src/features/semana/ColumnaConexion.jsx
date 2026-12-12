import { NOMBRES_DIAS } from '../../utils/fechas.js';
import { porcentajeFoco } from '../../utils/conexion.js';
import { formatearMinutos } from '../../utils/tiempo.js';
import styles from './ConexionSemana.module.css';

/** Un día: columna del tiempo conectado con el foco dentro, cifras arriba y el % de foco abajo */
export default function ColumnaConexion({ indice, conectado, foco, maximo, hoy }) {
  const alto = (m) => `${Math.max(m > 0 ? 3 : 0, (m / maximo) * 100)}%`;
  const etiqueta = `${NOMBRES_DIAS[indice]}: ${formatearMinutos(conectado)} conectado, ${formatearMinutos(foco)} de foco`;
  return (
    <li className={`${styles.dia} ${hoy ? styles.hoy : ''}`} aria-label={etiqueta}>
      <span className={styles.cifra}>{conectado > 0 ? formatearMinutos(conectado) : '—'}</span>
      <span className={styles.pista} aria-hidden="true">
        <span className={styles.conectado} style={{ height: alto(conectado) }}>
          <span className={styles.foco} style={{ height: conectado > 0 ? `${Math.min(100, (foco / conectado) * 100)}%` : alto(foco) }} />
        </span>
      </span>
      <strong className={styles.nombre}>{NOMBRES_DIAS[indice]}</strong>
      <span className={styles.porcentaje}>{conectado > 0 ? `${porcentajeFoco(foco, conectado)} %` : ''}</span>
    </li>
  );
}
