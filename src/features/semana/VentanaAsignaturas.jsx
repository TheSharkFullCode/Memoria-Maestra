import TomateMini from '../../components/ui/TomateMini.jsx';
import Ventana from '../../components/ui/Ventana.jsx';
import { useAsignaturas, useHorario } from '../../hooks/useContenido.js';
import { useRegistro } from '../../hooks/useRegistro.js';
import { progresoAsignaturas } from '../../utils/asignaturas.js';
import styles from './VentanaAsignaturas.module.css';

/** Tus asignaturas de la semana: un tomate por cada uno que pide el horario (lleno = hecho) */
export default function VentanaAsignaturas({ lunes }) {
  const { tomates } = useRegistro();
  const progresos = progresoAsignaturas(useAsignaturas(), useHorario(), tomates, lunes);

  return (
    <Ventana titulo="Tus asignaturas (en orden de prioridad)" color="coral" ancha>
      <ul className="lista-limpia">
        {progresos.map(({ asignatura, hechos, objetivo }) => (
          <li key={asignatura.id} className={styles.fila} data-color={asignatura.color}>
            <strong className={styles.nombre}>{asignatura.nombre}</strong>
            <span className={styles.tomates}>
              {Array.from({ length: Math.max(objetivo, hechos) }, (_, i) => (
                <TomateMini key={i} color={asignatura.color} hecho={i < hechos} />
              ))}
            </span>
            <span className={hechos >= objetivo ? styles.ok : 'nota'}>
              {hechos} de {objetivo} {hechos >= objetivo ? '✅' : ''}
            </span>
          </li>
        ))}
      </ul>
      <p className="nota">Cada tomate cuenta para su asignatura si lo terminas entero (25 min) y la eliges antes de empezar.</p>
    </Ventana>
  );
}
