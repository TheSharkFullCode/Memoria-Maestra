import { useParams } from 'react-router-dom';
import NavegacionPasos from '../../components/ui/NavegacionPasos.jsx';
import Pantalla from '../../components/ui/Pantalla.jsx';
import Rejilla from '../../components/ui/Rejilla.jsx';
import Tarjeta from '../../components/ui/Tarjeta.jsx';
import Ventana from '../../components/ui/Ventana.jsx';
import { useCapitulos } from '../../hooks/useContenido.js';
import NoEncontrada from '../../pages/NoEncontrada.jsx';
import IdeaCapitulo from './IdeaCapitulo.jsx';

/** Un capítulo del libro: la idea a la izquierda y las técnicas en tarjetas a la derecha */
export default function CapituloPage() {
  const { id } = useParams();
  const capitulos = useCapitulos();
  const indice = capitulos.findIndex((c) => c.id === id);
  if (indice === -1) return <NoEncontrada />;

  const capitulo = capitulos[indice];
  const pasos = capitulos.map((c) => ({ ruta: `/libro/${c.id}`, titulo: `${c.titulo} ${c.destacado}` }));

  return (
    <Pantalla key={id} antetitulo={capitulo.antetitulo} titulo={capitulo.titulo} destacado={capitulo.destacado}>
      <Ventana color={capitulo.color}>
        <IdeaCapitulo capitulo={capitulo} />
      </Ventana>
      <Ventana titulo="Las técnicas" color={capitulo.color}>
        <Rejilla min={13}>
          {capitulo.tarjetas.map((t) => (
            <Tarjeta key={t.titulo} pieza={t.pieza} titulo={t.titulo} texto={t.texto} color={capitulo.color} />
          ))}
        </Rejilla>
      </Ventana>
      <div className="ventana-entera">
        <NavegacionPasos pasos={pasos} indice={indice} rutaFinal="/libro" />
      </div>
    </Pantalla>
  );
}
