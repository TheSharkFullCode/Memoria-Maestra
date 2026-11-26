import Pantalla from '../../components/ui/Pantalla.jsx';
import Ventana from '../../components/ui/Ventana.jsx';
import { useRegistro } from '../../hooks/useRegistro.js';
import { useResumenSemana } from '../../hooks/useResumenSemana.js';
import FilaObjetivo from './FilaObjetivo.jsx';
import ResumenSemana from './ResumenSemana.jsx';

/** Objetivos de la semana (lunes a domingo): ¿conseguido o no? */
export default function SemanaPage() {
  const { progresos, lunes, diasRestantes } = useResumenSemana();
  const { cambiarObjetivo } = useRegistro();
  const desde = lunes.toLocaleDateString('es-ES', { day: 'numeric', month: 'long' });

  return (
    <Pantalla
      antetitulo={`Semana del ${desde} · quedan ${diasRestantes} días, sábado y domingo incluidos`}
      titulo="Objetivos"
      destacado="alcanzables"
      entradilla="Cada objetivo son tomates de 25 minutos. Memorizar va poco y todos los días: así lo pide el libro. Ajusta con − y +."
    >
      <Ventana titulo="Tus objetivos" color="violeta">
        <ul className="lista-limpia">
          {progresos.map((p) => (
            <FilaObjetivo key={p.modo.id} progreso={p} alCambiar={cambiarObjetivo} />
          ))}
        </ul>
      </Ventana>
      <Ventana titulo="Tu semana en números" color="azul">
        <ResumenSemana />
      </Ventana>
    </Pantalla>
  );
}
