import BarraProgreso from '../../components/ui/BarraProgreso.jsx';
import Pieza from '../../components/ui/Pieza.jsx';
import { useTesoros } from '../../hooks/useTesoros.js';
import { textoPuntosFaltan } from '../../utils/textos-semana.js';
import CaminoNiveles from './CaminoNiveles.jsx';
import PuntosSemana from './PuntosSemana.jsx';
import Tesoros from './Tesoros.jsx';
import styles from './Carrera.module.css';

/** Tu carrera, el juego de verdad: nivel y puntos, el camino de niveles, tus tesoros y de dónde salen los puntos */
export default function Carrera({ juego }) {
  const tesoros = useTesoros(juego);
  const { nivel, puntos, meta } = juego;

  return (
    <div className={styles.carrera}>
      <div className={styles.cabeza}>
        <Pieza nombre={nivel.pieza} tam="md" estilo="burbuja" color="naranja" flotar decorativa />
        <div className={styles.nivel}>
          <p className={styles.nombre}>{nivel.nombre} <span>Nivel {nivel.numero}</span></p>
          <p className="nota">{nivel.siguiente ? `Te faltan ${textoPuntosFaltan(nivel.faltan)} para ${nivel.siguiente.nombre}.` : '¡Eres Maestro! Llegaste a la meta.'}</p>
        </div>
        <div className={styles.puntos} data-color="violeta">
          <p><strong>{puntos}</strong> de {meta.puntos} puntos</p>
          <BarraProgreso valor={(puntos / meta.puntos) * 100} etiqueta={`Puntos: ${puntos} de ${meta.puntos}`} />
        </div>
      </div>
      <CaminoNiveles puntos={puntos} actual={nivel.numero} />
      <Tesoros juego={juego} tesoros={tesoros} />
      <PuntosSemana total={juego.puntosSemana} desglose={tesoros.desglose} />
    </div>
  );
}
