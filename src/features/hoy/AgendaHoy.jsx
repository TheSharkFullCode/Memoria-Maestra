import { buscarModo } from '../../hooks/useContenido.js';
import { useHorarioHoy } from '../../hooks/useHorarioHoy.js';
import { usePomodoro } from '../../hooks/usePomodoro.js';
import AvisoEnMarcha from './AvisoEnMarcha.jsx';
import BloqueHorario from './BloqueHorario.jsx';
import styles from './HorarioHoy.module.css';

/**
 * La agenda de hoy. Sin tomate en marcha: ▶ empieza cualquier tomate pendiente (pone su asignatura y su modo).
 * Con uno en marcha: se marca el bloque al que cuenta y «Contar aquí» lo apunta a otro bloque pendiente.
 */
export default function AgendaHoy() {
  const { bloques, siguiente, total } = useHorarioHoy();
  const { estado, elegirAsignatura, empezar, cerrarNota, contarEn } = usePomodoro();
  const enFoco = estado.fase === 'foco';
  const pendiente = (b) => !b.hecho;
  const enCurso = enFoco ? bloques.find((b) => pendiente(b) && b.asignatura === estado.asignatura) : null;
  const modoEnMarcha = buscarModo(estado.modo);
  const arrancar = (b) => {
    if (estado.pendienteNota) cerrarNota();
    elegirAsignatura(b.asignatura, b.modo.id);
    empezar();
  };

  return (
    <>
      {enFoco ? <AvisoEnMarcha bloque={enCurso} /> : null}
      <ol className={styles.agenda}>
        {bloques.map((b) => (
          <BloqueHorario
            key={`${b.inicio}-${b.tipo}`}
            bloque={b}
            enCurso={b === enCurso ? modoEnMarcha : null}
            alEmpezar={!enFoco && pendiente(b) ? () => arrancar(b) : null}
            alContar={enFoco && pendiente(b) && b.asignatura !== estado.asignatura ? () => contarEn(b.asignatura) : null}
          />
        ))}
      </ol>
      {bloques.length === 0 ? <p className={styles.consejo}>Hoy no tienes nada en el horario. Pulsa «Editar» para añadir tus tomates.</p> : null}
      {!enFoco && siguiente ? (
        <button type="button" className={styles.accion} data-color={siguiente.modo.color} onClick={() => arrancar(siguiente)}>
          {siguiente.atrasado ? `↺ Recuperar ${siguiente.materia?.corto ?? 'tomate'} ahora · era a las ${siguiente.inicio}` : `▶ Empezar ${siguiente.materia?.corto ?? 'tomate'} · toca a las ${siguiente.inicio}`}
        </button>
      ) : null}
      {!siguiente && total > 0 ? <p className={styles.consejo}>🎉 Horario de hoy cumplido. A descansar.</p> : null}
      <p className={styles.consejo}>💡 Sin deberes de JS hoy (o por debajo de tu nivel): ese tomate es para Fundamentos.</p>
    </>
  );
}
