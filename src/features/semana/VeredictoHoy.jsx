import BarraProgreso from '../../components/ui/BarraProgreso.jsx';
import Pieza from '../../components/ui/Pieza.jsx';
import { formatearMinutos } from '../../utils/tiempo.js';
import styles from './VeredictoHoy.module.css';

const VEREDICTOS = {
  vacio: { color: 'coral', icono: '😔', titulo: 'Hoy tu fuego está apagado', texto: 'Todavía no has hecho ni un minuto de foco. Un solo tomate enciende la racha.' },
  camino: { color: 'naranja', pieza: 'fuego', titulo: 'Hoy vas encendido', texto: 'Ya has empezado. Termina la meta del día y te llevas el día ganado.' },
  ganado: { color: 'menta', pieza: 'trofeo', titulo: '¡Día ganado!', texto: 'Has cumplido la meta de hoy. Esto es exactamente lo que construye el éxito.' },
};

/** Cómo va hoy frente a la meta del día, con su frase de Brian Tracy */
export default function VeredictoHoy({ veredicto, minutosHoy, metaDia, frase }) {
  const v = VEREDICTOS[veredicto];
  return (
    <div className={styles.veredicto} data-color={v.color}>
      <div className={styles.cabeza}>
        {v.pieza ? <Pieza nombre={v.pieza} tam="lg" decorativa /> : <span className={styles.cara} aria-hidden="true">{v.icono}</span>}
        <div>
          <strong className={styles.titulo}>{v.titulo}</strong>
          <p>{v.texto}</p>
        </div>
      </div>
      <BarraProgreso valor={(minutosHoy / metaDia) * 100} cumplida={veredicto === 'ganado'} etiqueta="Meta de hoy" />
      <p className="nota">
        Hoy: <b>{formatearMinutos(minutosHoy)}</b> de foco · meta del día: <b>{formatearMinutos(metaDia)}</b>
      </p>
      <blockquote className={styles.frase}>
        «{frase.texto}» <cite>— Brian Tracy{frase.fuente === 'atribuida' ? ' (atribuida)' : `, ${frase.fuente}`}</cite>
      </blockquote>
    </div>
  );
}
