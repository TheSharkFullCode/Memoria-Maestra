import { Link } from 'react-router-dom';
import Pantalla from '../../components/ui/Pantalla.jsx';
import Pieza from '../../components/ui/Pieza.jsx';
import Ventana from '../../components/ui/Ventana.jsx';
import CajasResumen from './CajasResumen.jsx';
import ListaFichas from './ListaFichas.jsx';
import NuevaFicha from './NuevaFicha.jsx';
import RepasoFichas from './RepasoFichas.jsx';

/** Sistema Leitner: repasa solo lo que no sabes, cada vez más espaciado */
export default function FichasPage() {
  return (
    <Pantalla antetitulo="Fichas · sistema Leitner" titulo="Repasa solo" destacado="lo que no sabes" entradilla="Si aciertas, la ficha sube de caja y vuelve más tarde. Si fallas, vuelve a la caja 1.">
      <Ventana titulo="Repaso de hoy" color="menta">
        <RepasoFichas />
      </Ventana>
      <Ventana titulo="Tus cajas" color="violeta">
        <Pieza nombre="fichas-cajas" tam="lg" flotar decorativa />
        <CajasResumen />
        <NuevaFicha />
        <ListaFichas />
        <p className="nota">
          ¿Cómo funciona? Léelo en el <Link to="/libro/repasar">capítulo 11 del libro</Link>.
        </p>
      </Ventana>
    </Pantalla>
  );
}
