import Pantalla from '../../components/ui/Pantalla.jsx';
import Ventana from '../../components/ui/Ventana.jsx';
import { useJuego } from '../../hooks/useJuego.js';
import Celebracion from './Celebracion.jsx';
import ConexionSemana from './ConexionSemana.jsx';
import Marcador from './Marcador.jsx';
import RachaSemana from './RachaSemana.jsx';
import ResumenSemana from './ResumenSemana.jsx';
import VentanaAsignaturas from './VentanaAsignaturas.jsx';
import VentanaObjetivos from './VentanaObjetivos.jsx';
import VeredictoHoy from './VeredictoHoy.jsx';
import Vitrina from './Vitrina.jsx';
import styles from './SemanaPage.module.css';

/** La semana como un juego: puntos, nivel, racha, copas y objetivos (lunes a domingo) */
export default function SemanaPage() {
  const juego = useJuego();
  const desde = juego.lunes.toLocaleDateString('es-ES', { day: 'numeric', month: 'long' });

  return (
    <Pantalla
      antetitulo={`Semana del ${desde} · quedan ${juego.diasRestantes} días, sábado y domingo incluidos`}
      titulo="Tu semana es"
      destacado="un juego"
      entradilla="Tu marcador acumula toda tu carrera, no vuelve a 0. Cada 25 minutos de foco es 1 punto. Metas: 1000 puntos y 500 horas."
    >
      <Ventana titulo="Tu carrera" color="violeta" ancha>
        <Marcador juego={juego} />
        <RachaSemana dias={juego.dias} racha={juego.racha} />
      </Ventana>
      <VentanaAsignaturas lunes={juego.lunes} />
      <div className={styles.columna}>
        <Ventana titulo="Hoy" color="naranja">
          <VeredictoHoy veredicto={juego.veredicto} minutosHoy={juego.minutosHoy} metaDia={juego.metaDia} frase={juego.frase} />
        </Ventana>
        <VentanaObjetivos progresos={juego.progresos} />
      </div>
      <div className={styles.columna}>
        <Ventana titulo="Tu vitrina" color="menta">
          <Vitrina copas={juego.copas} />
        </Ventana>
        <Ventana titulo="Tu semana en números" color="azul">
          <ResumenSemana pendientes={juego.copas.filter((c) => !c.actual)} />
        </Ventana>
      </div>
      <ConexionSemana />
      <Celebracion juego={juego} />
    </Pantalla>
  );
}
