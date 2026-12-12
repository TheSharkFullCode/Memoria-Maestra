import { Link } from 'react-router-dom';
import { useAsignaturas, useHorario } from '../../hooks/useContenido.js';
import { porcentajeFoco } from '../../utils/conexion.js';
import { minutosConexion } from '../../utils/estadisticas.js';
import { sumarDias } from '../../utils/fechas.js';
import { diaPorAsignaturas } from '../../utils/historial-asignaturas.js';
import { resumenDia } from '../../utils/historial.js';
import { formatearMinutos } from '../../utils/tiempo.js';
import AsignaturasDia from './AsignaturasDia.jsx';
import SesionesDia from './SesionesDia.jsx';
import styles from './DiaHistorial.module.css';

/** Un día: cifras (foco, conexión, horario), cada asignatura con sus tomates y apuntes, y las sesiones */
export default function DiaHistorial({ dia, tomates, sesiones, ahora, hoy = false }) {
  const porAsignatura = diaPorAsignaturas(tomates, useAsignaturas(), useHorario(), dia);
  const { minutos, completos } = resumenDia(tomates, []);
  const conexion = minutosConexion(sesiones, dia, sumarDias(dia, 1), ahora);
  const fecha = dia.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
  const Etiqueta = hoy ? 'div' : 'li';

  return (
    <Etiqueta className={styles.dia}>
      {!hoy && <h3 className={styles.fecha}>{fecha}</h3>}
      <p className={styles.cifras}>
        <strong>{formatearMinutos(minutos)}</strong> de foco · 🍅 {completos} · 💻 {formatearMinutos(conexion)} conectado
        {conexion > 0 && ` (${porcentajeFoco(minutos, conexion)} % en foco)`}
        {porAsignatura.horario.total > 0 && ` · 📅 horario ${porAsignatura.horario.hechos} de ${porAsignatura.horario.total}`}
      </p>
      <AsignaturasDia {...porAsignatura} />
      {tomates.length === 0 ? (
        hoy && <p className="nota">Hoy aún no hay tomates. <Link to="/">Empieza el primero</Link>.</p>
      ) : (
        <SesionesDia tomates={tomates} abierto={hoy} />
      )}
    </Etiqueta>
  );
}
