import Cifra from '../../components/ui/Cifra.jsx';
import Escena from '../../components/ui/Escena.jsx';
import Rejilla from '../../components/ui/Rejilla.jsx';
import { useAhora } from '../../hooks/useAhora.js';
import { useRegistro } from '../../hooks/useRegistro.js';
import { useResumenSemana } from '../../hooks/useResumenSemana.js';
import { minutosConexion } from '../../utils/estadisticas.js';
import { sumarDias } from '../../utils/fechas.js';
import { racha } from '../../utils/racha.js';
import { formatearMinutos } from '../../utils/tiempo.js';

/** Los números de la semana: tomates, horas de foco, horas conectado y racha */
export default function ResumenSemana() {
  const { lunes, completosSemana, minutosSemana, progresos } = useResumenSemana();
  const { tomates, sesiones } = useRegistro();
  const ahora = useAhora(60_000);
  const conexion = minutosConexion(sesiones, lunes, sumarDias(lunes, 7), ahora);
  const cumplidos = progresos.filter((p) => p.cumplido).length;

  return (
    <>
      <Escena nombre="camino-ruta" />
      <Rejilla min={9}>
        <Cifra pieza="tomate-pomodoro" valor={completosSemana} texto="tomates completos" color="coral" />
        <Cifra pieza="cronometro" valor={formatearMinutos(minutosSemana)} texto="de foco" color="azul" />
        <Cifra pieza="portatil" valor={formatearMinutos(conexion)} texto="conectado" color="violeta" />
        <Cifra pieza="fuego" valor={racha(tomates, ahora)} texto="días de racha" color="naranja" />
        <Cifra pieza="trofeo" valor={`${cumplidos}/${progresos.length}`} texto="objetivos cumplidos" color="menta" />
      </Rejilla>
    </>
  );
}
