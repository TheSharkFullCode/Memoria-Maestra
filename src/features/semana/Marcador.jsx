import BarraProgreso from '../../components/ui/BarraProgreso.jsx';
import Pieza from '../../components/ui/Pieza.jsx';
import { META, PUNTOS } from '../../data/juego.js';
import { formatearDecimal } from '../../utils/tiempo.js';
import MetasCarrera from './MetasCarrera.jsx';
import styles from './Marcador.module.css';

/** Tu carrera acumulada: nivel, puntos hacia 1000, horas hacia 500, días y lo que suma esta semana */
export default function Marcador({ juego }) {
  const { puntos, nivel } = juego;
  return (
    <div className={styles.marcador}>
      <div className={styles.nivel}>
        <Pieza nombre={nivel.pieza} tam="lg" estilo="burbuja" color="violeta" decorativa />
        <div>
          <span className={styles.etiqueta}>Nivel {nivel.numero}</span>
          <strong className={styles.nombre}>{nivel.nombre}</strong>
        </div>
        <div className={styles.puntos}>
          <strong>{puntos}</strong>
          <span>
            de {META.puntos.toLocaleString('es-ES')} puntos · {formatearDecimal((puntos / META.puntos) * 100)} %
          </span>
        </div>
      </div>
      <BarraProgreso valor={(puntos / META.puntos) * 100} color="violeta" etiqueta={`Camino a ${META.puntos} puntos`} />
      <p className="nota">
        {nivel.siguiente ? `Te faltan ${nivel.faltan} puntos para subir a ${nivel.siguiente.nombre}.` : '¡Has llegado a Maestro!'} Esta semana
        llevas <b>+{juego.puntosSemana}</b>.
      </p>
      <MetasCarrera total={juego.total} semana={juego.semana} />
      <p className={styles.reglas}>
        <b>1 punto</b> por cada {PUNTOS.bloque} min de foco (los minutos sueltos se suman) · <b>+{PUNTOS.diaFuego}</b> por día con fuego ·{' '}
        <b>+{PUNTOS.ritual}</b> por ritual completo · <b>+{PUNTOS.objetivo}</b> por objetivo semanal cumplido. Nunca vuelven a 0.
      </p>
    </div>
  );
}
