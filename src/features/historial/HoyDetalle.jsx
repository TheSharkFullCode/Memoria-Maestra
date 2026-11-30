import { Link } from 'react-router-dom';
import FilaTomate from './FilaTomate.jsx';
import ResumenDia from './ResumenDia.jsx';
import listas from './FilaTomate.module.css';

/** Todo lo trabajado hoy: el resumen y cada sesión con su detalle */
export default function HoyDetalle({ tomates }) {
  if (tomates.length === 0) {
    return (
      <p className="nota">
        Hoy aún no hay tomates. <Link to="/">Empieza el primero</Link>.
      </p>
    );
  }
  return (
    <>
      <ResumenDia tomates={tomates} grande />
      <ul className={listas.lista}>
        {tomates.map((t) => (
          <FilaTomate key={t.id} tomate={t} />
        ))}
      </ul>
    </>
  );
}
