import Ventana from '../../components/ui/Ventana.jsx';
import { useRegistro } from '../../hooks/useRegistro.js';
import FilaObjetivo from './FilaObjetivo.jsx';

/** El ritmo de la semana por modo (guía ajustable; las copas ya no dependen de esto) */
export default function VentanaObjetivos({ progresos }) {
  const { cambiarObjetivo } = useRegistro();
  return (
    <Ventana titulo="Tu ritmo de la semana (guía)" color="violeta">
      <ul className="lista-limpia">
        {progresos.map((p) => (
          <FilaObjetivo key={p.modo.id} progreso={p} alCambiar={cambiarObjetivo} />
        ))}
      </ul>
    </Ventana>
  );
}
