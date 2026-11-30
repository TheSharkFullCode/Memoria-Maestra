import CopiaSeguridad from '../../components/datos/CopiaSeguridad.jsx';
import Ventana from '../../components/ui/Ventana.jsx';

/** Copias: el cierre automático de los domingos y los botones para guardar o recuperar */
export default function VentanaCopias() {
  return (
    <Ventana titulo="Tus copias" color="menta" ancha>
      <p>
        <strong>Cierre automático:</strong> cada domingo a las 21:00 se descarga sola la copia de la semana y el
        navegador se limpia, guardando solo la semana pasada y la actual. Si la web está cerrada a esa hora, lo hace
        en cuanto la abras.
      </p>
      <CopiaSeguridad />
    </Ventana>
  );
}
