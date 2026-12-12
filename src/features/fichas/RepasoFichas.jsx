import Pieza from '../../components/ui/Pieza.jsx';
import { usePomodoro } from '../../hooks/usePomodoro.js';
import { useRegistro } from '../../hooks/useRegistro.js';
import { fichasDeHoy } from '../../utils/leitner.js';
import TarjetaRepaso from './TarjetaRepaso.jsx';

/** El repaso de hoy del tema elegido: va pasando las fichas que tocan, una a una */
export default function RepasoFichas({ fichas, finHoy }) {
  const { responderFicha } = useRegistro();
  const { estado, elegirModo } = usePomodoro();
  const pendientes = fichasDeHoy(fichas, finHoy);

  return (
    <>
      <p className="nota">
        {pendientes.length > 0 ? `Te tocan ${pendientes.length} fichas hoy.` : 'No tienes fichas pendientes hoy en este tema.'}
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
