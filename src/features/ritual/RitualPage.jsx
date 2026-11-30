import Pantalla from '../../components/ui/Pantalla.jsx';
import Ventana from '../../components/ui/Ventana.jsx';
import { useJuego } from '../../hooks/useJuego.js';
import { useMiRitual } from '../../hooks/useMiRitual.js';
import Celebracion from '../semana/Celebracion.jsx';
import ColumnaFrases from './ColumnaFrases.jsx';
import MisionHoy from './MisionHoy.jsx';
import PasoRitual from './PasoRitual.jsx';

/** El ritual diario como misión: marcas cada paso, ves qué toca y completarlo suma puntos */
export default function RitualPage() {
  const ritual = useMiRitual();
  const juego = useJuego();

  return (
    <Pantalla
      antetitulo="Tu ritual diario · 8 pasos, también sábado y domingo"
      titulo={ritual.completo ? 'Hoy lo has' : 'Hoy vas a'}
      destacado={ritual.completo ? 'dado todo' : 'ganar el día'}
      entradilla="Marca cada paso al hacerlo. El tomate y tu porqué se marcan solos con tus datos. Ritual completo = +1 punto en tu marcador."
    >
      <Ventana titulo="Tu misión de hoy" color="naranja" ancha>
        <MisionHoy ritual={ritual} racha={juego.racha} veredicto={juego.veredicto} />
      </Ventana>
      <Ventana titulo="El ritual, paso a paso" color="naranja">
        <ol className="lista-limpia">
          {ritual.pasos.map((paso, i) => (
            <PasoRitual key={paso.id} numero={i + 1} paso={paso} alMarcar={ritual.marcar} />
          ))}
        </ol>
      </Ventana>
      <ColumnaFrases porque={ritual.porque} alEscribir={ritual.escribir} />
      <Celebracion juego={juego} />
    </Pantalla>
  );
}
