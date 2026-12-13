import { useEstadoNube } from '../../hooks/useEstadoNube.js';
import { olvidarSinNube } from '../../utils/nube-local.js';

const TEXTOS = {
  guardado: '☁ Todo guardado en la nube',
  pendiente: '☁ Guardando en la nube…',
  error: '⚠ Sin conexión con la nube: se reintenta solo (tus datos siguen en este navegador)',
};

/** Dónde están tus datos: en la nube (con tu email y el botón Salir) o solo en este navegador */
export default function EstadoNube() {
  const nube = useEstadoNube();
  if (!nube) {
    const entrar = () => (olvidarSinNube(), window.location.reload());
    return (
      <p className="nota">
        💻 Sin nube: tus datos solo están en este navegador.{' '}
        <button type="button" className="boton boton--secundario boton--peque" onClick={entrar}>Entrar en la nube</button>
      </p>
    );
  }
  return (
    <p className="nota" role="status">
      {TEXTOS[nube.guardado]} · {nube.email}{' '}
      <button type="button" className="boton boton--secundario boton--peque" onClick={nube.salir}>
        Salir
      </button>
    </p>
  );
}
