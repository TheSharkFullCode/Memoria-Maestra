import BarraProgreso from '../../components/ui/BarraProgreso.jsx';
import Pieza from '../../components/ui/Pieza.jsx';
import { PUNTOS } from '../../data/juego.js';
import styles from './Marcador.module.css';

/** Puntos de la semana, nivel y cuánto falta para el siguiente */
export default function Marcador({ puntos, nivel }) {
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
          <span>puntos esta semana</span>
        </div>
      </div>
      <BarraProgreso valor={nivel.progreso * 100} color="violeta" etiqueta="Progreso al siguiente nivel" />
      <p className="nota">
        {nivel.siguiente
          ? `Te faltan ${nivel.faltan} puntos para subir a ${nivel.siguiente.nombre}.`
          : '¡Nivel máximo esta semana! Eres un Maestro.'}
      </p>
      <p className={styles.reglas}>
        Sumas <b>{PUNTOS.minuto} punto</b> por minuto de foco · <b>+{PUNTOS.tomate}</b> por tomate completo ·{' '}
        <b>+{PUNTOS.objetivo}</b> por objetivo cumplido · <b>+{PUNTOS.diaRacha}</b> por día de racha ·{' '}
        <b>+{PUNTOS.ritual}</b> por ritual completo
      </p>
    </div>
  );
}
