import Ventana from '../../components/ui/Ventana.jsx';
import CifrasRango from './CifrasRango.jsx';
import DiaADia from './DiaADia.jsx';
import { inicioDia } from '../../utils/fechas.js';
import GraficoDias from './GraficoDias.jsx';
import GraficoModos from './GraficoModos.jsx';
import MapaHoras from './MapaHoras.jsx';

/** Estadísticas de una semana: días, modos, horas, cifras en vivo y la tabla día a día */
export default function VistaSemana({ datos }) {
  return (
    <>
      <Ventana titulo="¿Qué día le dedicas más?" color="azul" ancha>
        <GraficoDias porDia={datos.porDia} />
        <p className="nota">Cada color es un modo. La barra más alta es tu mejor día de foco. Debajo, 💻 el tiempo conectado. Sábado y domingo en amarillo.</p>
      </Ventana>
      <Ventana titulo="¿A qué le dedicas más tiempo?" color="violeta">
        <GraficoModos porModo={datos.porModo} total={datos.total} />
      </Ventana>
      <Ventana titulo="La semana en cifras" color="naranja">
        <CifrasRango datos={datos} />
      </Ventana>
      <Ventana titulo="Día a día" color="coral">
        <DiaADia datos={datos} hoy={+inicioDia(datos.actualizado)} />
      </Ventana>
      <Ventana titulo="¿A qué horas rindes más?" color="menta">
        <MapaHoras mapa={datos.mapa} />
      </Ventana>
    </>
  );
}
