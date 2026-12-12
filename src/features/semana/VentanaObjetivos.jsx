import Ventana from '../../components/ui/Ventana.jsx';
import { useRegistro } from '../../hooks/useRegistro.js';
import FilaObjetivo from './FilaObjetivo.jsx';

/** Los objetivos semanales por modo, ajustables */
export default function VentanaObjetivos({ progresos }) {
  const { cambiarObjetivo } = useRegistro();
  return (
    <Ventana titulo="Tus objetivos por modo" color="violeta">
      <ul className="lista-limpia">
        {progresos.map((p) => (
          <FilaObjetivo key={p.modo.id} progreso={p} alCambiar={cambiarObjetivo} />
        ))}
      </ul>
    </Ventana>
  );
}
