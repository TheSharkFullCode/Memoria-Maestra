import Ventana from '../../components/ui/Ventana.jsx';
import { useAhora } from '../../hooks/useAhora.js';
import { useRegistro } from '../../hooks/useRegistro.js';
import { useResumenSemana } from '../../hooks/useResumenSemana.js';
import { conexionPorDia, porcentajeFoco } from '../../utils/conexion.js';
import { diasSemana, inicioDia, NOMBRES_DIAS } from '../../utils/fechas.js';
import { minutosPorDia } from '../../utils/estadisticas.js';
import { formatearMinutos } from '../../utils/tiempo.js';
import ColumnaConexion from './ColumnaConexion.jsx';
import styles from './ConexionSemana.module.css';

/** ¿Aprovechas el tiempo que te sientas? Cada día, un anillo: qué parte del tiempo conectado fue foco */
export default function ConexionSemana() {
  const { lunes, minutosSemana, conexionSemana } = useResumenSemana();
  const { sesiones, tomates } = useRegistro();
  const ahora = useAhora(60_000);
  const dias = diasSemana(lunes);
  const conectado = conexionPorDia(sesiones, dias, ahora);
  const foco = minutosPorDia(tomates, dias);
  const porHora = conexionSemana > 0 ? Math.round((minutosSemana / conexionSemana) * 60) : 0;
  const olvido = dias.findIndex((_, i) => conectado[i].minutos > 600);

  return (
    <Ventana titulo="¿Aprovechas el tiempo que te sientas?" color="violeta" ancha>
      <p className={styles.resumen}>
        Esta semana, de cada hora conectado, <strong>{porHora} min</strong> fueron foco ({porcentajeFoco(minutosSemana, conexionSemana)} %).
      </p>
      <p className="nota">
        {formatearMinutos(conexionSemana)} conectado · {formatearMinutos(minutosSemana)} de foco. El anillo de cada día es esa misma cuenta:
        verde = más de la mitad, naranja = un cuarto, rojo = menos.
      </p>
      <ol className={styles.dias}>
        {dias.map((dia, i) => (
          <ColumnaConexion key={+dia} indice={i} conectado={conectado[i].minutos} foco={foco[i].total} hoy={+dia === +inicioDia(ahora)} />
        ))}
      </ol>
      {olvido >= 0 && (
        <p className={styles.aviso}>
          ⚠ El {NOMBRES_DIAS[olvido]} marca {formatearMinutos(conectado[olvido].minutos)} conectado: ¿se quedó encendida la conexión? Párala al terminar.
        </p>
      )}
    </Ventana>
  );
}
