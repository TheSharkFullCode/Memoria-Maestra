import Ventana from '../../components/ui/Ventana.jsx';
import { useAhora } from '../../hooks/useAhora.js';
import { useRegistro } from '../../hooks/useRegistro.js';
import { useResumenSemana } from '../../hooks/useResumenSemana.js';
import { conexionPorDia, porcentajeFoco } from '../../utils/conexion.js';
import { diasSemana } from '../../utils/fechas.js';
import { minutosPorDia } from '../../utils/estadisticas.js';
import { formatearMinutos } from '../../utils/tiempo.js';
import ColumnaConexion from './ColumnaConexion.jsx';
import styles from './ConexionSemana.module.css';

/** La semana en 7 columnas: altura = tiempo conectado; dentro, en degradado, la parte que fue foco */
export default function ConexionSemana() {
  const { lunes, minutosSemana, conexionSemana } = useResumenSemana();
  const { sesiones, tomates } = useRegistro();
  const ahora = useAhora(60_000);
  const dias = diasSemana(lunes);
  const conectado = conexionPorDia(sesiones, dias, ahora);
  const foco = minutosPorDia(tomates, dias);
  const maximo = Math.max(60, ...conectado.map((d) => d.minutos), ...foco.map((d) => d.total));
  const porcentaje = porcentajeFoco(minutosSemana, conexionSemana);

  return (
    <Ventana titulo="Tu conexión, día a día" color="violeta" ancha>
      <p className={styles.resumen}>
        <strong>{formatearMinutos(conexionSemana)}</strong> conectado · <strong>{formatearMinutos(minutosSemana)}</strong> de foco ·{' '}
        <strong>{porcentaje} %</strong> aprovechado
      </p>
      <ol className={styles.grafico}>
        {dias.map((dia, i) => (
          <ColumnaConexion key={+dia} indice={i} conectado={conectado[i].minutos} foco={foco[i].total} maximo={maximo} hoy={+dia === +new Date(ahora).setHours(0, 0, 0, 0)} />
        ))}
      </ol>
      <p className="nota">
        <span className={styles.leyendaConexion} /> conectado · <span className={styles.leyendaFoco} /> foco.{' '}
        {porcentaje >= 50 ? '💪 Más de la mitad del tiempo sentado es foco: así se avanza.' : '🎯 Reto: empieza un tomate nada más pulsar «Conexión» y sube ese porcentaje.'}
      </p>
    </Ventana>
  );
}
