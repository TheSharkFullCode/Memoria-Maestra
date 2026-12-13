import Pantalla from '../../components/ui/Pantalla.jsx';
import Ventana from '../../components/ui/Ventana.jsx';
import CampoMateria from './CampoMateria.jsx';
import CierreTomate from './CierreTomate.jsx';
import Controles from './Controles.jsx';
import Descanso from './Descanso.jsx';
import FraseDelDia from './FraseDelDia.jsx';
import HorarioHoy from './HorarioHoy.jsx';
import PlanDelDia from './PlanDelDia.jsx';
import RelojTomate from './RelojTomate.jsx';
import RitmoSemana from './RitmoSemana.jsx';
import SelectorAsignatura from './SelectorAsignatura.jsx';
import SelectorModo from './SelectorModo.jsx';
import styles from './HoyPage.module.css';

/**
 * Portada en dos tarjetas por columna, sin tarjetas sueltas abajo: a la izquierda el tomate con tu horario de hoy;
 * a la derecha tus retos de la semana y tu plan de hoy con el reto de la frase.
 */
export default function HoyPage() {
  return (
    <Pantalla
      antetitulo="Hoy · Pomodoro de 25 + 5 minutos"
      titulo="Cada tomate es una"
      destacado="meta cumplida"
      entradilla="Elige el modo, pulsa empezar y no hagas nada más que eso durante 25 minutos."
    >
      <div className={styles.columna}>
        <Ventana color="coral">
          <div className={styles.tomate}>
            <RelojTomate />
            <Controles />
            <CierreTomate />
            <Descanso />
            <SelectorAsignatura />
            <SelectorModo />
            <CampoMateria />
            <section className={styles.bloque} aria-label="Tu horario de hoy"><h3>Tu horario de hoy</h3><HorarioHoy /></section>
          </div>
        </Ventana>
      </div>
      <div className={styles.columna}>
        <Ventana titulo="Tus retos de la semana" color="violeta">
          <RitmoSemana />
        </Ventana>
        <Ventana titulo="Tu plan de hoy" color="violeta">
          <PlanDelDia />
          <section className={styles.bloque} aria-label="Reto de la frase"><h3>Reto de la frase</h3><FraseDelDia /></section>
        </Ventana>
      </div>
    </Pantalla>
  );
}
