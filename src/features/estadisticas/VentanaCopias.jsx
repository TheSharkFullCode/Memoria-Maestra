import CopiaSeguridad from '../../components/datos/CopiaSeguridad.jsx';
import Ventana from '../../components/ui/Ventana.jsx';

/** Copias: el cierre automático de los domingos y los botones para guardar o recuperar */
export default function VentanaCopias() {
  return (
    <Ventana titulo="Tus copias" color="menta" ancha>
      <p>
        <strong>Copia de seguridad automática:</strong> cada domingo a las 21:00 se descarga sola una copia de todo
        (si la web está cerrada, en cuanto la abras). Ya no se borra nada: tus datos viven en la nube. Guarda esa copia,
        porque el plan gratis de Supabase no hace copias de seguridad.
      </p>
      <CopiaSeguridad />
    </Ventana>
  );
}
