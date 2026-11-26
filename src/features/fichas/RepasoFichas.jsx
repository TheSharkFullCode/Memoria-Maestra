import Pieza from '../../components/ui/Pieza.jsx';
import { useAhora } from '../../hooks/useAhora.js';
import { usePomodoro } from '../../hooks/usePomodoro.js';
import { useRegistro } from '../../hooks/useRegistro.js';
import { inicioDia, sumarDias } from '../../utils/fechas.js';
import { fichasDeHoy } from '../../utils/leitner.js';
import TarjetaRepaso from './TarjetaRepaso.jsx';

/** El repaso de hoy: va pasando las fichas que tocan, una a una */
export default function RepasoFichas() {
  const { fichas, responderFicha } = useRegistro();
  const { estado, elegirModo } = usePomodoro();
  const ahora = useAhora(60_000);
  const pendientes = fichasDeHoy(fichas, sumarDias(inicioDia(ahora), 1));

  return (
    <>
      <p className="nota">
        {pendientes.length > 0 ? `Te tocan ${pendientes.length} fichas hoy.` : 'No tienes fichas pendientes hoy.'}
        {estado.modo !== 'repasar' && (
          <>
            {' '}
            <button type="button" className="boton boton--secundario boton--peque" onClick={() => elegirModo('repasar')}>
              Poner el tomate en modo Repasar
            </button>
          </>
        )}
      </p>
      {pendientes.length > 0 ? (
        <TarjetaRepaso key={pendientes[0].id} ficha={pendientes[0]} alResponder={responderFicha} />
      ) : (
        <Pieza nombre="trofeo" tam="xl" flotar decorativa />
      )}
    </>
  );
}
