import { useAsignaturas, useEstadosDia } from '../../hooks/useContenido.js';
import { asignaturasDelDia } from '../../utils/diario.js';
import { conFoco, estadoDia } from '../../utils/estado-dia.js';
import { resumenDia } from '../../utils/historial.js';
import { formatearMinutos } from '../../utils/tiempo.js';
import ApuntesDia from './ApuntesDia.jsx';
import LineaDia from './LineaDia.jsx';
import styles from './Diario.module.css';

const fecha = (d, opciones) => d.toLocaleDateString('es-ES', opciones);

/** Un día del diario: fecha, estado, foco, la línea de horas, sus asignaturas y lo que apuntaste */
export default function EntradaDia({ dia, hoy = false }) {
  const estados = useEstadosDia();
  const reparto = asignaturasDelDia(dia.tomates, useAsignaturas());
  const { minutos, completos } = resumenDia(dia.tomates, []);
  const base = estadoDia(minutos);
  const estado = dia.enMarcha ? 'marcha' : hoy && !conFoco(base) ? 'hoy' : base;

  return (
    <li className={styles.entrada} data-estado={estado}>
      <p className={styles.fecha}>
        <span className={styles.numero}>{dia.dia.getDate()}</span>
        <span>{hoy ? 'Hoy' : fecha(dia.dia, { weekday: 'short' })}</span>
        <span>{fecha(dia.dia, { month: 'short' })}</span>
      </p>
      <div className={styles.cuerpo}>
        <p className={styles.cabeza}>
          <span className={styles.sello}>{estados[estado]}</span>
          <span><strong>{formatearMinutos(minutos)}</strong> de foco · {completos} {completos === 1 ? 'tomate entero' : 'tomates enteros'}</span>
        </p>
        {dia.tomates.length > 0 ? <LineaDia tomates={dia.tomates} dia={dia.dia} /> : <p className="nota">Un solo tomate basta para encender el día.</p>}
        {reparto.length > 0 ? (
          <ul className={styles.asignaturas}>
            {reparto.map((f) => (
              <li key={f.asignatura?.id ?? 'otras'} data-color={f.asignatura?.color ?? 'violeta'}>
                {f.asignatura?.corto ?? 'Otras cosas'} <strong>{formatearMinutos(f.minutos)}</strong>
              </li>
            ))}
          </ul>
        ) : null}
        <ApuntesDia tomates={dia.tomates} />
      </div>
    </li>
  );
}
