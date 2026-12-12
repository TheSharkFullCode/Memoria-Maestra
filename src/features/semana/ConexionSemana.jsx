import Ventana from '../../components/ui/Ventana.jsx';
import { useAhora } from '../../hooks/useAhora.js';
import { useRegistro } from '../../hooks/useRegistro.js';
import { useResumenSemana } from '../../hooks/useResumenSemana.js';
import { conexionPorDia, porcentajeFoco } from '../../utils/conexion.js';
import { diasSemana, NOMBRES_DIAS } from '../../utils/fechas.js';
import { minutosPorDia } from '../../utils/estadisticas.js';
import { formatearMinutos } from '../../utils/tiempo.js';
import styles from './ConexionSemana.module.css';

/** Cada día de la semana: cuánto estuviste conectado y cuánto de eso fue foco */
export default function ConexionSemana() {
  const { lunes } = useResumenSemana();
  const { sesiones, tomates } = useRegistro();
  const ahora = useAhora(60_000);
  const dias = diasSemana(lunes);
  const conectado = conexionPorDia(sesiones, dias, ahora);
  const foco = minutosPorDia(tomates, dias);
  const maximo = Math.max(60, ...conectado.map((d) => d.minutos), ...foco.map((d) => d.total));

  return (
    <Ventana titulo="Tu conexión, día a día" color="violeta" ancha>
      <ul className="lista-limpia">
        {dias.map((dia, i) => (
          <li key={+dia} className={styles.fila}>
            <strong className={styles.dia}>{NOMBRES_DIAS[i]}</strong>
            <span className={styles.pista} aria-hidden="true">
              <span className={styles.conectado} style={{ width: `${(conectado[i].minutos / maximo) * 100}%` }} />
              <span className={styles.foco} style={{ width: `${(foco[i].total / maximo) * 100}%` }} />
            </span>
            <span className="nota">
              {formatearMinutos(conectado[i].minutos)} conectado · {formatearMinutos(foco[i].total)} de foco
              {conectado[i].minutos > 0 && ` (${porcentajeFoco(foco[i].total, conectado[i].minutos)} %)`}
            </span>
          </li>
        ))}
      </ul>
      <p className="nota">Morado claro: tiempo conectado (botón «Conexión» de arriba). Degradado: el foco de tus tomates.</p>
    </Ventana>
  );
}
