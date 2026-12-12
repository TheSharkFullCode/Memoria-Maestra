import Cifra from '../../components/ui/Cifra.jsx';
import Rejilla from '../../components/ui/Rejilla.jsx';
import { useResumenSemana } from '../../hooks/useResumenSemana.js';
import { porcentajeFoco } from '../../utils/conexion.js';
import { formatearMinutos } from '../../utils/tiempo.js';

/** Los números de la semana, y qué parte del tiempo sentado fue foco de verdad */
export default function ResumenSemana() {
  const { completosSemana, minutosSemana, conexionSemana } = useResumenSemana();
  const aprovechado = porcentajeFoco(minutosSemana, conexionSemana);

  return (
    <>
      <Rejilla min={9}>
        <Cifra pieza="tomate-pomodoro" valor={completosSemana} texto="tomates completos" color="coral" />
        <Cifra pieza="cronometro" valor={formatearMinutos(minutosSemana)} texto="de foco (cuenta todo, aunque sea a medias)" color="azul" />
        <Cifra pieza="portatil" valor={formatearMinutos(conexionSemana)} texto="conectado" color="violeta" />
        <Cifra pieza="lupa" valor={`${aprovechado} %`} texto="del tiempo conectado fue foco" color="menta" />
      </Rejilla>
      <p className="nota">
        {aprovechado >= 70
          ? '💪 Casi todo el tiempo que te sientas lo conviertes en foco. Así se hace.'
          : '💡 Si este porcentaje es bajo, estás conectado pero no concentrado: empieza un tomate antes de abrir nada más.'}
      </p>
    </>
  );
}
