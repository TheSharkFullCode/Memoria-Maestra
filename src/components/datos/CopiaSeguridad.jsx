import { useState } from 'react';
import { useRegistro } from '../../hooks/useRegistro.js';
import { leer } from '../../utils/almacen.js';
import { crearCopia, fusionar, leerCopia } from '../../utils/copia.js';
import { descargarArchivo, nombreCopia } from '../../utils/descarga.js';
import EstadoNube from '../nube/EstadoNube.jsx';
import styles from './CopiaSeguridad.module.css';

/** Descarga tus datos en un archivo o recupera una copia (se suma a lo que ya hay, no borra nada) */
export default function CopiaSeguridad() {
  const registro = useRegistro();
  const [mensaje, setMensaje] = useState('');

  const descargar = () => descargarArchivo(crearCopia(leer), nombreCopia(Date.now()));

  const recuperar = async (evento) => {
    const archivo = evento.target.files?.[0];
    evento.target.value = '';
    if (!archivo) return;
    try {
      const datos = leerCopia(await archivo.text());
      const nuevos = fusionar(registro.tomates, datos.tomates).length - registro.tomates.length;
      registro.restaurarTomates((t) => fusionar(t, datos.tomates));
      registro.restaurarConexion((c) => ({ ...c, sesiones: fusionar(c.sesiones, datos.conexion?.sesiones, 'inicio') }));
      registro.restaurarFichas((f) => fusionar(f, datos.fichas));
      registro.restaurarObjetivos((o) => ({ ...datos.objetivos, ...o }));
      registro.restaurarRitual((r) => ({ ...datos.ritual, ...r }));
      registro.restaurarHistorico((h) => ((datos.historico?.hasta ?? 0) > h.hasta ? datos.historico : h));
      registro.restaurarMisFrases((f) => fusionar(f, datos.misFrases, 'texto'));
      setMensaje(`✅ Copia recuperada: ${nuevos} tomates añadidos.`);
    } catch (error) {
      setMensaje(`❌ ${error.message}`);
    }
  };

  return (
    <div className={styles.copia}>
      <EstadoNube />
      <p className="nota">Recuperar suma la copia a lo que ya tienes (y la sube a la nube): no borra ni repite nada.</p>
      <button type="button" className="boton boton--primario boton--peque" onClick={descargar}>
        ⬇ Descargar copia
      </button>
      <label className="boton boton--secundario boton--peque">
        ⬆ Recuperar copia
        <input type="file" accept="application/json" className="sr-only" onChange={recuperar} />
      </label>
      {mensaje && <p role="status">{mensaje}</p>}
    </div>
  );
}
