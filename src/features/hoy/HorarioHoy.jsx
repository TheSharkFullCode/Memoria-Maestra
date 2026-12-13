import { useHorarioHoy } from '../../hooks/useHorarioHoy.js';
import { usePomodoro } from '../../hooks/usePomodoro.js';
import BloqueHorario from './BloqueHorario.jsx';
import styles from './HorarioHoy.module.css';

/** Tu horario de hoy como una agenda: hora, línea del día y cada bloque con su estado; arriba, cuántos tomates llevas */
export default function HorarioHoy() {
  const { bloques, siguiente, hechos, total } = useHorarioHoy();
  const { estado, elegirAsignatura } = usePomodoro();
  const listo = siguiente && estado.fase !== 'foco' && estado.asignatura !== siguiente.asignatura;
  const tomates = bloques.filter((b) => b.tipo === 'tomate');

  return (
    <div className={styles.horario}>
      <div className={styles.progreso} role="img" aria-label={`${hechos} de ${total} tomates del horario hechos`}>
        <span className={styles.segmentos}>
          {tomates.map((b) => <span key={b.inicio} data-color={b.materia.color} data-hecho={b.hecho || undefined} />)}
        </span>
        <span><strong>{hechos} de {total}</strong> tomates del horario</span>
      </div>
      <ol className={styles.agenda}>
        {bloques.map((b) => <BloqueHorario key={b.inicio} bloque={b} />)}
      </ol>
      {listo ? (
        <button type="button" className={styles.accion} data-color={siguiente.materia.color} onClick={() => elegirAsignatura(siguiente.asignatura, siguiente.materia.modo)}>
          {siguiente.atrasado ? `↺ Recuperar ${siguiente.materia.corto} · era a las ${siguiente.inicio}` : `▶ Preparar ${siguiente.materia.corto} · a las ${siguiente.inicio}`}
        </button>
      ) : null}
      {!siguiente && total > 0 ? <p className={styles.consejo}>🎉 Horario de hoy cumplido. A descansar.</p> : null}
      <p className={styles.consejo}>💡 Sin deberes de JS hoy (o por debajo de tu nivel): ese tomate es para Fundamentos.</p>
    </div>
  );
}
