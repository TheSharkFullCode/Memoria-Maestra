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

/** Portada: el tomate gigante a la izquierda, lo que toca hoy a la derecha y tus retos de la semana a todo el ancho */
export default function HoyPage() {
  return (
    <Pantalla
      antetitulo="Hoy · Pomodoro de 25 + 5 minutos"
      titulo="Cada tomate es una"
      destacado="meta cumplida"
      entradilla="Elige el modo, pulsa empezar y no hagas nada más que eso durante 25 minutos."
    >
      <div className={styles.izquierda}>
      <Ventana color="coral">
        <div className={styles.tomate}>
          <RelojTomate />
          <Controles />
          <CierreTomate />
          <Descanso />
          <SelectorAsignatura />
          <SelectorModo />
          <CampoMateria />
        </div>
      </Ventana>
      </div>
      <div className={styles.columna}>
        <Ventana titulo="Tu horario de hoy" color="coral">
          <HorarioHoy />
        </Ventana>
        <Ventana titulo="Tu plan de hoy" color="violeta">
          <PlanDelDia />
        </Ventana>
        <Ventana titulo="Reto de la frase" color="naranja">
          <FraseDelDia />
        </Ventana>
      </div>
      <Ventana titulo="Tus retos de la semana" color="violeta" ancha>
        <RitmoSemana />
      </Ventana>
    </Pantalla>
  );
}
