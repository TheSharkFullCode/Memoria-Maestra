import { useState } from 'react';
import { Link } from 'react-router-dom';
import Pantalla from '../../components/ui/Pantalla.jsx';
import Pestanas from '../../components/ui/Pestanas.jsx';
import Ventana from '../../components/ui/Ventana.jsx';
import { GENERAL, TODAS } from '../../utils/fichas-temas.js';
import CajasResumen from './CajasResumen.jsx';
import ListaFichas from './ListaFichas.jsx';
import NuevaFicha from './NuevaFicha.jsx';
import RepasoFichas from './RepasoFichas.jsx';
import { useFichasTema } from './useFichasTema.js';

/** Sistema Leitner por temas: cada asignatura tiene sus fichas y su repaso, sin mezclarse */
export default function FichasPage() {
  const [tema, setTema] = useState(TODAS);
  const { fichas, pestanas, temas, finHoy } = useFichasTema(tema);

  return (
    <Pantalla antetitulo="Fichas · sistema Leitner por temas" titulo="Repasa solo" destacado="lo que no sabes" entradilla="Elige el tema: cada asignatura tiene sus fichas. Si aciertas, sube de caja y vuelve más tarde; si fallas, vuelve a la caja 1.">
      <div className="ventana-entera">
        <Pestanas opciones={pestanas} activa={tema} alCambiar={setTema} etiqueta="Temas de las fichas" />
      </div>
      <Ventana titulo="Repaso de hoy" color="menta">
        <RepasoFichas fichas={fichas} finHoy={finHoy} />
      </Ventana>
      <Ventana titulo="Tus cajas" color="violeta">
        <CajasResumen fichas={fichas} />
        <ListaFichas fichas={fichas} />
        <p className="nota">
          ¿Cómo funciona? Léelo en el <Link to="/libro/repasar">capítulo 11 del libro</Link>.
        </p>
      </Ventana>
      <Ventana titulo="Nueva ficha" color="azul" ancha>
        <NuevaFicha key={tema} temas={temas} temaInicial={tema === TODAS ? GENERAL.id : tema} />
      </Ventana>
    </Pantalla>
  );
}
