import Pantalla from '../../components/ui/Pantalla.jsx';
import Ventana from '../../components/ui/Ventana.jsx';
import { useJuego } from '../../hooks/useJuego.js';
import { useRegistro } from '../../hooks/useRegistro.js';
import Celebracion from './Celebracion.jsx';
import FilaObjetivo from './FilaObjetivo.jsx';
import Marcador from './Marcador.jsx';
import RachaSemana from './RachaSemana.jsx';
import ResumenSemana from './ResumenSemana.jsx';
import VeredictoHoy from './VeredictoHoy.jsx';
import Vitrina from './Vitrina.jsx';

/** La semana como un juego: puntos, nivel, racha, copas y objetivos (lunes a domingo) */
export default function SemanaPage() {
  const juego = useJuego();
  const { cambiarObjetivo } = useRegistro();
  const desde = juego.lunes.toLocaleDateString('es-ES', { day: 'numeric', month: 'long' });

  return (
    <Pantalla
      antetitulo={`Semana del ${desde} · quedan ${juego.diasRestantes} días, sábado y domingo incluidos`}
      titulo="Tu semana es"
      destacado="un juego"
      entradilla="Cada minuto de foco suma puntos. Enciende el fuego cada día, gana las copas y sube de nivel."
    >
      <Ventana titulo="Tu marcador" color="violeta" ancha>
        <Marcador puntos={juego.puntos} nivel={juego.nivel} />
        <RachaSemana dias={juego.dias} racha={juego.racha} />
      </Ventana>
      <Ventana titulo="Hoy" color="naranja">
        <VeredictoHoy veredicto={juego.veredicto} minutosHoy={juego.minutosHoy} metaDia={juego.metaDia} frase={juego.frase} />
      </Ventana>
      <Ventana titulo="Tu vitrina" color="menta">
        <Vitrina progresos={juego.progresos} />
      </Ventana>
      <Ventana titulo="Tus objetivos" color="violeta">
        <ul className="lista-limpia">
          {juego.progresos.map((p) => (
            <FilaObjetivo key={p.modo.id} progreso={p} alCambiar={cambiarObjetivo} />
          ))}
        </ul>
      </Ventana>
      <Ventana titulo="Tu semana en números" color="azul">
        <ResumenSemana />
      </Ventana>
      <Celebracion juego={juego} />
    </Pantalla>
  );
}
