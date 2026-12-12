import AnilloProgreso from '../../components/ui/AnilloProgreso.jsx';
import Pieza from '../../components/ui/Pieza.jsx';
import { useAsignaturas, useHorario } from '../../hooks/useContenido.js';
import { porcentajeFoco } from '../../utils/conexion.js';
import { minutosConexion } from '../../utils/estadisticas.js';
import { sumarDias } from '../../utils/fechas.js';
import { diaPorAsignaturas } from '../../utils/historial-asignaturas.js';
import { resumenDia } from '../../utils/historial.js';
import { formatearMinutos } from '../../utils/tiempo.js';
import { veredictoDia } from '../../utils/veredicto-dia.js';
import ChipsAsignaturas from './ChipsAsignaturas.jsx';
import DetalleDia from './DetalleDia.jsx';
import styles from './DiaHistorial.module.css';

/** Un día como tarjeta: su nota, el horario cumplido en un anillo, el foco y los tomates de cada asignatura */
export default function DiaHistorial({ dia, tomates, sesiones, ahora, hoy = false }) {
  const porAsignatura = diaPorAsignaturas(tomates, useAsignaturas(), useHorario(), dia);
  const { minutos, completos } = resumenDia(tomates, []);
  const conexion = minutosConexion(sesiones, dia, sumarDias(dia, 1), ahora);
  const { hechos, total } = porAsignatura.horario;
  const nota = veredictoDia({ minutos, hechos, total });
  const fecha = hoy ? 'Hoy' : dia.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'short' });
  const Etiqueta = hoy ? 'div' : 'li';

  return (
    <Etiqueta className={styles.dia} data-color={nota.color}>
      <div className={styles.cabeza}>
        <h3 className={styles.fecha}>{fecha}</h3>
        <span className={styles.sello}><Pieza nombre={nota.pieza} tam="sm" decorativa />{nota.texto}</span>
      </div>
      <div className={styles.cuerpo}>
        <AnilloProgreso valor={hechos} total={total} texto={total > 0 ? `${hechos}/${total}` : '—'} etiqueta={`Horario: ${hechos} de ${total}`} />
        <div>
          <p className={styles.foco}>{formatearMinutos(minutos)} <span>de foco</span></p>
          <p className="nota">
            {completos} tomates enteros · {formatearMinutos(conexion)} conectado{conexion > 0 && ` (${porcentajeFoco(minutos, conexion)} % en foco)`}
          </p>
        </div>
      </div>
      <ChipsAsignaturas {...porAsignatura} />
      {tomates.length > 0 && <DetalleDia tomates={tomates} {...porAsignatura} abierto={false} />}
    </Etiqueta>
  );
}
