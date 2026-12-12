import Ventana from '../../components/ui/Ventana.jsx';
import { useAsignaturas, useHorario } from '../../hooks/useContenido.js';
import { useAhora } from '../../hooks/useAhora.js';
import { useRegistro } from '../../hooks/useRegistro.js';
import { progresoAsignaturas } from '../../utils/asignaturas.js';
import { proximoTomate } from '../../utils/proximo-tomate.js';
import TarjetaAsignatura from './TarjetaAsignatura.jsx';
import styles from './VentanaAsignaturas.module.css';

/** Tus asignaturas en columnas: cómo vas, cuánto falta, cuándo toca la próxima y cómo estudiarla */
export default function VentanaAsignaturas({ lunes }) {
  const { tomates } = useRegistro();
  const horario = useHorario();
  const ahora = useAhora(60_000);
  const progresos = progresoAsignaturas(useAsignaturas(), horario, tomates, lunes);

  return (
    <Ventana titulo="Tus asignaturas de la semana" color="coral" ancha>
      <ol className={styles.rejilla}>
        {progresos.map((p, i) => (
          <TarjetaAsignatura key={p.asignatura.id} {...p} prioridad={i + 1} proximo={proximoTomate(horario, p.asignatura.id, ahora)} />
        ))}
      </ol>
      <p className="nota">Cuenta cada tomate entero (25 min) si eliges la asignatura antes de empezar. Ordenadas por prioridad: la 1 primero.</p>
    </Ventana>
  );
}
