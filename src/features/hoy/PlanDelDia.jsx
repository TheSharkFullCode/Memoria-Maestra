import { usePomodoro } from '../../hooks/usePomodoro.js';
import { useResumenSemana } from '../../hooks/useResumenSemana.js';
import { ritmoDiario } from '../../utils/objetivos.js';
import { formatearDecimal, formatearMinutos } from '../../utils/tiempo.js';
import Cifra from '../../components/ui/Cifra.jsx';
import Pieza from '../../components/ui/Pieza.jsx';
import Rejilla from '../../components/ui/Rejilla.jsx';
import styles from './PlanDelDia.module.css';

/** Lo que la web te dice que hagas ahora: el modo más atrasado de la semana */
export default function PlanDelDia() {
  const { toca, diasRestantes, completosHoy, minutosHoy, conexionHoy } = useResumenSemana();
  const { estado, elegirModo } = usePomodoro();

  return (
    <div className={styles.plan}>
      <Rejilla min={8}>
        <Cifra pieza="tomate-pomodoro" valor={completosHoy} texto="tomates completos hoy" color="coral" />
        <Cifra pieza="cronometro" valor={formatearMinutos(minutosHoy)} texto="de foco hoy" color="azul" />
        <Cifra pieza="portatil" valor={formatearMinutos(conexionHoy)} texto="conectado hoy" color="violeta" />
      </Rejilla>
      {toca ? (
        <div className={styles.toca} data-color={toca.modo.color}>
          <Pieza nombre={toca.modo.pieza} tam="md" estilo="burbuja" color={toca.modo.color} flotar decorativa />
          <div>
            <p className={styles.rotulo}>Ahora te toca: {toca.modo.nombre}</p>
            <p className="nota">
              Llevas {formatearDecimal(toca.hechos)} de {toca.objetivo} tomates esta semana. Para cumplir: unos{' '}
              {formatearDecimal(ritmoDiario(toca, diasRestantes))} al día en los {diasRestantes} días que quedan
              (sábado y domingo incluidos).
            </p>
            {estado.modo !== toca.modo.id && (
              <button type="button" className="boton boton--secundario boton--peque" onClick={() => elegirModo(toca.modo.id)}>
                Elegir {toca.modo.nombre}
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className={styles.toca} data-color="menta">
          <Pieza nombre="trofeo" tam="md" flotar decorativa />
          <p className={styles.rotulo}>¡Todos los objetivos de la semana cumplidos! 🎉</p>
        </div>
      )}
    </div>
  );
}
