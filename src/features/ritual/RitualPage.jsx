import { Link } from 'react-router-dom';
import Escena from '../../components/ui/Escena.jsx';
import Pantalla from '../../components/ui/Pantalla.jsx';
import Ventana from '../../components/ui/Ventana.jsx';
import { useRitual } from '../../hooks/useContenido.js';
import FraseDelDia from '../hoy/FraseDelDia.jsx';
import PasoRitual from './PasoRitual.jsx';

/** El ritual diario: qué hacer, en qué orden y cuánto tiempo */
export default function RitualPage() {
  const pasos = useRitual();
  return (
    <Pantalla antetitulo="Tu ritual diario" titulo="Lo que debes hacer," destacado="paso a paso" entradilla="Los dos libros unidos al Pomodoro. Repítelo cada día, también el sábado y el domingo.">
      <Ventana titulo="El ritual" color="naranja">
        <ol className="lista-limpia">
          {pasos.map((paso, i) => (
            <PasoRitual key={paso.titulo} numero={i + 1} paso={paso} />
          ))}
        </ol>
        <Link to="/" className="boton boton--tomate">
          ▶ Ir a mi tomate
        </Link>
      </Ventana>
      <Ventana titulo="¿Por qué funciona?" color="violeta">
        <Escena nombre="bombilla-cerebro" />
        <p>
          Calentar y leer tu porqué te pone en buen estado. El tomate te obliga a una sola cosa. El cierre en hoja en
          blanco y las fichas fijan lo aprendido. Y medirlo todo te dice la verdad sobre tu compromiso.
        </p>
        <FraseDelDia />
      </Ventana>
    </Pantalla>
  );
}
