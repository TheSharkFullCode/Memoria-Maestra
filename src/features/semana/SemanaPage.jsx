import { useState } from 'react';
import Pantalla from '../../components/ui/Pantalla.jsx';
import Ventana from '../../components/ui/Ventana.jsx';
import { useJuego } from '../../hooks/useJuego.js';
import { usePanelSemana } from '../../hooks/usePanelSemana.js';
import Carrera from './Carrera.jsx';
import Celebracion from './Celebracion.jsx';
import PanelSemana from './PanelSemana.jsx';
import RepartoAsignaturas from './RepartoAsignaturas.jsx';

/** Primero tu carrera (el juego); después la semana medida con tu ritmo real (1 tomate al día el mínimo, 2 el reto) y tus asignaturas */
export default function SemanaPage() {
  const [salto, setSalto] = useState(0);
  const semana = usePanelSemana(salto);
  const juego = useJuego();
  const { porDia, meta } = semana.panel;

  return (
    <Pantalla
      antetitulo="Semana"
      titulo="Así va tu"
      destacado="semana"
      entradilla={`Tu ritmo real: ${porDia.minimo} tomate al día es el mínimo y ${porDia.reto} son el reto. A la semana, ${meta.minimo} cumplen y ${meta.reto} es una semana redonda.`}
    >
      <Ventana titulo="Tu carrera" color="naranja" ancha>
        <Carrera juego={juego} />
      </Ventana>
      <PanelSemana semana={semana} alMover={(paso) => setSalto((s) => Math.min(0, s + paso))} />
      <Ventana titulo="A qué le diste tu tiempo" color="violeta" ancha>
        <RepartoAsignaturas reparto={semana.reparto} actual={semana.actual} />
      </Ventana>
      <Celebracion juego={juego} />
    </Pantalla>
  );
}
