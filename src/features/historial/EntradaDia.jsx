import { useAsignaturas, useEstadosDia } from '../../hooks/useContenido.js';
import { asignaturasDelDia } from '../../utils/diario.js';
import { conFoco, estadoDia } from '../../utils/estado-dia.js';
import { minutosPorDia } from '../../utils/estadisticas.js';
import { formatearMinutos } from '../../utils/tiempo.js';
import ApuntesDia from './ApuntesDia.jsx';
import LineaDia from './LineaDia.jsx';
import styles from './Diario.module.css';

const fecha = (d, opciones) => d.toLocaleDateString('es-ES', opciones);

/** Un día en una sola fila: fecha, estado, foco, línea de horas y asignaturas. Si apuntaste algo, se despliega */
export default function EntradaDia({ dia, hoy = false }) {
  const estados = useEstadosDia();
  const reparto = asignaturasDelDia(dia.tomates, useAsignaturas());
  const minutos = Math.floor(minutosPorDia(dia.tomates, [dia.dia])[0].total);
  const completos = dia.tomates.filter((t) => t.completo).length;
  const base = estadoDia(minutos);
  const estado = dia.enCurso ? (dia.pausado ? 'pausa' : 'marcha') : hoy && !conFoco(base) ? 'hoy' : base;
  const notas = dia.tomates.filter((t) => t.materia || t.nota).length;

  const fila = (
    <div className={styles.fila}>
      <span className={styles.fecha}>{hoy ? 'Hoy' : fecha(dia.dia, { weekday: 'short' })} <strong>{dia.dia.getDate()}</strong> {fecha(dia.dia, { month: 'short' })}</span>
      <span className={styles.sello}>{estados[estado]}</span>
      <span className={styles.foco}><strong>{formatearMinutos(minutos)}</strong> · {completos} {completos === 1 ? 'tomate' : 'tomates'}</span>
      <LineaDia tomates={dia.enCurso ? [...dia.tomates, dia.enCurso] : dia.tomates} dia={dia.dia} />
      <span className={styles.asignaturas}>
        {reparto.map((f) => (
          <span key={f.asignatura?.id ?? 'otras'} data-color={f.asignatura?.color ?? 'violeta'}>{f.asignatura?.corto ?? 'Otras'} {formatearMinutos(f.minutos)}</span>
        ))}
      </span>
      <span className={styles.notas}>{notas > 0 ? `📝 ${notas}` : ''}</span>
    </div>
  );

  return (
    <li className={styles.entrada} data-estado={estado}>
      {notas > 0 ? (
        <details className={styles.detalle}>
          <summary aria-label={`Ver lo que apuntaste el ${fecha(dia.dia, { weekday: 'long', day: 'numeric' })}`}>{fila}</summary>
          <ApuntesDia tomates={dia.tomates} />
        </details>
      ) : fila}
    </li>
  );
}
