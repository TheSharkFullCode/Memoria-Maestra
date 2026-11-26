import { aMinutos, formatearMinutos } from '../../utils/tiempo.js';
import { duracionTomate } from '../../utils/tramos.js';
import FilaTomate from './FilaTomate.jsx';

/** Un día del historial con el total de foco y sus tomates */
export default function DiaHistorial({ dia, tomates }) {
  const total = tomates.reduce((suma, t) => suma + aMinutos(duracionTomate(t)), 0);
  const completos = tomates.filter((t) => t.completo).length;
  const fecha = dia.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <section>
      <h3 className="rotulo">
        {fecha} · {'🍅'.repeat(Math.min(completos, 12))} {formatearMinutos(total)}
      </h3>
      <ul className="lista-limpia">
        {tomates.map((t) => (
          <FilaTomate key={t.id} tomate={t} />
        ))}
      </ul>
    </section>
  );
}
