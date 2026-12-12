import Cifra from '../../components/ui/Cifra.jsx';
import { useResumenSemana } from '../../hooks/useResumenSemana.js';
import { porcentajeFoco } from '../../utils/conexion.js';
import { formatearMinutos } from '../../utils/tiempo.js';
import CopaModo from './CopaModo.jsx';
import styles from './ResumenSemana.module.css';

/** Los números de la semana, qué parte del tiempo sentado fue foco y, como reto, las copas que aún no tienes */
export default function ResumenSemana({ pendientes = [] }) {
  const { completosSemana, minutosSemana, conexionSemana } = useResumenSemana();
  const aprovechado = porcentajeFoco(minutosSemana, conexionSemana);

  return (
    <>
      <div className={styles.cifras}>
        <Cifra pieza="tomate-pomodoro" valor={completosSemana} texto="tomates completos" color="coral" />
        <Cifra pieza="cronometro" valor={formatearMinutos(minutosSemana)} texto="de foco (cuenta todo, aunque sea a medias)" color="azul" />
        <Cifra pieza="portatil" valor={formatearMinutos(conexionSemana)} texto="conectado" color="violeta" />
        <Cifra pieza="lupa" valor={`${aprovechado} %`} texto="del tiempo conectado fue foco" color="menta" />
        {pendientes.map((c) => (
          <CopaModo key={c.modo.id} copa={c} como="div" />
        ))}
      </div>
      <p className="nota">
        {aprovechado >= 70
          ? '💪 Casi todo el tiempo que te sientas lo conviertes en foco. Así se hace.'
          : '💡 Si este porcentaje es bajo, estás conectado pero no concentrado: empieza un tomate antes de abrir nada más.'}
      </p>
    </>
  );
}
