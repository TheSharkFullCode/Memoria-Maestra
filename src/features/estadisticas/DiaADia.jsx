import { formatearMinutos } from '../../utils/tiempo.js';
import styles from './DiaADia.module.css';

const cifra = (m) => (m >= 1 ? formatearMinutos(Math.floor(m)) : '—');

/** Tabla de la semana día a día: foco, tomates completos y tiempo conectado, con el total abajo (hoy resaltado) */
export default function DiaADia({ datos, hoy }) {
  return (
    <table className={styles.tabla}>
      <thead>
        <tr><th scope="col">Día</th><th scope="col">Foco</th><th scope="col">Tomates</th><th scope="col">Conectado</th></tr>
      </thead>
      <tbody>
        {datos.porDia.map((d) => (
          <tr key={+d.dia} data-hoy={+d.dia === hoy || undefined}>
            <th scope="row">{+d.dia === hoy ? 'Hoy' : d.dia.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric' })}</th>
            <td>{cifra(d.total)}</td>
            <td>{d.completos || '—'}</td>
            <td>{cifra(d.conexion)}</td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr><th scope="row">Total</th><td>{cifra(datos.total)}</td><td>{datos.completos}</td><td>{cifra(datos.conexion)}</td></tr>
      </tfoot>
    </table>
  );
}
