import Ventana from '../../components/ui/Ventana.jsx';
import { useRegistro } from '../../hooks/useRegistro.js';
import { contarCompletos } from '../../utils/estadisticas.js';
import { sumarDias } from '../../utils/fechas.js';
import CalendarioMes from './CalendarioMes.jsx';
import CifrasRango from './CifrasRango.jsx';
import GraficoModos from './GraficoModos.jsx';
import MapaHoras from './MapaHoras.jsx';

/** Estadísticas de un mes: calendario de tomates, modos, cifras y horas */
export default function VistaMes({ datos }) {
  const { tomates } = useRegistro();
  const completosDia = (dia) => contarCompletos(tomates, dia, sumarDias(dia, 1));

  return (
    <>
      <Ventana titulo="Tu mes, día a día" color="coral" ancha>
        <CalendarioMes porDia={datos.porDia} completosDia={completosDia} />
      </Ventana>
      <Ventana titulo="Reparto por modos" color="violeta">
        <GraficoModos porModo={datos.porModo} total={datos.total} />
      </Ventana>
      <Ventana titulo="El mes en cifras" color="naranja">
        <CifrasRango datos={datos} />
      </Ventana>
      <Ventana titulo="Tus horas del mes" color="menta" ancha>
        <MapaHoras mapa={datos.mapa} />
      </Ventana>
    </>
  );
}
