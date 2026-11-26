import { TOMATES_POR_CICLO } from '../../data/config.js';
import { usePomodoro } from '../../hooks/usePomodoro.js';
import { useRestante } from '../../hooks/useRestante.js';
import { formatearReloj } from '../../utils/tiempo.js';
import Tomate from './Tomate.jsx';
import styles from './RelojTomate.module.css';

/** Conecta el tomate con el Pomodoro en marcha y enseña los tomates del ciclo */
export default function RelojTomate() {
  const { estado } = usePomodoro();
  const { restante, progreso } = useRestante(estado);
  const enCiclo = estado.ciclo % TOMATES_POR_CICLO;
  const rotulos = { parado: 'Listo', foco: 'Foco', descanso: estado.largo ? 'Descanso largo' : 'Descanso' };
  const rotulo = estado.pausado ? 'En pausa' : rotulos[estado.fase];

  return (
    <div className={styles.reloj}>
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
    </div>
  );
}
