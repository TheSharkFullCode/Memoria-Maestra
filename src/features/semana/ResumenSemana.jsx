import Cifra from '../../components/ui/Cifra.jsx';
import Rejilla from '../../components/ui/Rejilla.jsx';
import { useAhora } from '../../hooks/useAhora.js';
import { useRegistro } from '../../hooks/useRegistro.js';
import { useResumenSemana } from '../../hooks/useResumenSemana.js';
import { minutosConexion } from '../../utils/estadisticas.js';
import { sumarDias } from '../../utils/fechas.js';
import { formatearMinutos } from '../../utils/tiempo.js';

/** Los números de la semana, y qué parte del tiempo sentado fue foco de verdad */
export default function ResumenSemana() {
  const { lunes, completosSemana, minutosSemana } = useResumenSemana();
  const { sesiones } = useRegistro();
  const ahora = useAhora(60_000);
  const conexion = minutosConexion(sesiones, lunes, sumarDias(lunes, 7), ahora);
  const aprovechado = conexion > 0 ? Math.min(100, Math.round((minutosSemana / conexion) * 100)) : 0;

  return (
    <>
      <Rejilla min={9}>
        <Cifra pieza="tomate-pomodoro" valor={completosSemana} texto="tomates completos" color="coral" />
        <Cifra pieza="cronometro" valor={formatearMinutos(minutosSemana)} texto="de foco (cuenta todo, aunque sea a medias)" color="azul" />
        <Cifra pieza="portatil" valor={formatearMinutos(conexion)} texto="conectado" color="violeta" />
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
