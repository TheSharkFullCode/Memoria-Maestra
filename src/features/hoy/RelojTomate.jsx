import { TOMATES_POR_CICLO } from '../../data/config.js';
import { buscarModo } from '../../hooks/useContenido.js';
import { usePomodoro } from '../../hooks/usePomodoro.js';
import { useRestante } from '../../hooks/useRestante.js';
import { nombreCorto } from '../../utils/resumen-tramos.js';
import { formatearReloj } from '../../utils/tiempo.js';
import Tomate from './Tomate.jsx';
import TramosTomate from './TramosTomate.jsx';
import styles from './RelojTomate.module.css';

/** Conecta el tomate con el Pomodoro en marcha y enseña los tomates del ciclo */
export default function RelojTomate() {
  const { estado } = usePomodoro();
  const { restante, progreso } = useRestante(estado);
  const enCiclo = estado.ciclo % TOMATES_POR_CICLO;
  const modo = buscarModo(estado.modo);
  const rotulos = { parado: 'Listo', foco: `Foco · ${nombreCorto(modo.nombre)}`, descanso: estado.largo ? 'Descanso largo' : 'Descanso' };
  // El tomate se pinta del color del modo que se está midiendo; en el descanso vuelve a ser rojo
  const color = estado.fase === 'descanso' ? 'coral' : modo.color;
  const rotulo = estado.pausado ? 'En pausa' : rotulos[estado.fase];

  return (
    <div className={styles.reloj} data-color={color}>
      <Tomate
        progreso={progreso}
        reloj={formatearReloj(restante)}
        rotulo={rotulo}
        fase={estado.fase}
        enMarcha={estado.fase !== 'parado' && !estado.pausado}
      />
      <ol className={styles.ciclo} aria-label={`${enCiclo} de ${TOMATES_POR_CICLO} tomates del ciclo`}>
        {Array.from({ length: TOMATES_POR_CICLO }, (_, i) => (
          <li key={i} className={i < enCiclo ? styles.hecho : ''} />
        ))}
      </ol>
      <TramosTomate />
    </div>
  );
}
