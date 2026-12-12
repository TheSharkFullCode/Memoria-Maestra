import Ventana from '../../components/ui/Ventana.jsx';
import CifrasRango from './CifrasRango.jsx';
import GraficoDias from './GraficoDias.jsx';
import GraficoModos from './GraficoModos.jsx';
import MapaHoras from './MapaHoras.jsx';

/** Estadísticas de una semana: días, modos, horas y cifras */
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
      <Ventana titulo="¿A qué horas rindes más?" color="menta" ancha>
        <MapaHoras mapa={datos.mapa} />
      </Ventana>
    </>
  );
}
