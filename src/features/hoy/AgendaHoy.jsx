import { useHorarioHoy } from '../../hooks/useHorarioHoy.js';
import { usePomodoro } from '../../hooks/usePomodoro.js';
import BloqueHorario from './BloqueHorario.jsx';
import styles from './HorarioHoy.module.css';

/** La agenda de hoy: cada tomate pendiente se empieza con un clic (pone su asignatura y su modo y arranca), salvo con uno en marcha */
export default function AgendaHoy() {
  const { bloques, siguiente, total } = useHorarioHoy();
  const { estado, elegirAsignatura, empezar, cerrarNota } = usePomodoro();
  // Se puede empezar siempre que no haya un tomate en marcha (también con el recuerdo sin guardar o en el descanso)
  const libre = estado.fase !== 'foco';
  const arrancar = (b) => {
    if (estado.pendienteNota) cerrarNota();
    elegirAsignatura(b.asignatura, b.materia?.modo);
    empezar();
  };

  return (
    <>
      <ol className={styles.agenda}>
        {bloques.map((b) => (
          <BloqueHorario key={`${b.inicio}-${b.tipo}`} bloque={b} alEmpezar={libre && b.tipo === 'tomate' && !b.hecho ? () => arrancar(b) : null} />
        ))}
      </ol>
      {bloques.length === 0 ? <p className={styles.consejo}>Hoy no tienes nada en el horario. Pulsa «Editar» para añadir tus tomates.</p> : null}
      {libre && siguiente ? (
        <button type="button" className={styles.accion} data-color={siguiente.materia?.color ?? 'violeta'} onClick={() => arrancar(siguiente)}>
          {siguiente.atrasado ? `↺ Recuperar ${siguiente.materia?.corto ?? 'tomate'} ahora · era a las ${siguiente.inicio}` : `▶ Empezar ${siguiente.materia?.corto ?? 'tomate'} · toca a las ${siguiente.inicio}`}
        </button>
      ) : null}
      {!siguiente && total > 0 ? <p className={styles.consejo}>🎉 Horario de hoy cumplido. A descansar.</p> : null}
      <p className={styles.consejo}>💡 Sin deberes de JS hoy (o por debajo de tu nivel): ese tomate es para Fundamentos.</p>
    </>
  );
}
