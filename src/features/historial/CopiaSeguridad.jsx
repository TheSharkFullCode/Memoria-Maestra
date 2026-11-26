import { useState } from 'react';
import { useRegistro } from '../../hooks/useRegistro.js';
import { leer } from '../../utils/almacen.js';
import { crearCopia, leerCopia } from '../../utils/copia.js';
import styles from './CopiaSeguridad.module.css';

/** Descarga todos tus datos en un archivo y recupéralos (por ejemplo, en otro ordenador) */
export default function CopiaSeguridad() {
  const registro = useRegistro();
  const [mensaje, setMensaje] = useState('');

  const descargar = () => {
    const blob = new Blob([crearCopia(leer)], { type: 'application/json' });
    const enlace = document.createElement('a');
    enlace.href = URL.createObjectURL(blob);
    enlace.download = `memoria-maestra-${new Date().toISOString().slice(0, 10)}.json`;
    enlace.click();
    URL.revokeObjectURL(enlace.href);
  };

  const recuperar = async (evento) => {
    const archivo = evento.target.files?.[0];
    if (!archivo) return;
    try {
      const datos = leerCopia(await archivo.text());
      registro.restaurarTomates(datos.tomates ?? []);
      registro.restaurarConexion(datos.conexion ?? { activa: null, sesiones: [] });
      registro.restaurarObjetivos(datos.objetivos ?? {});
      registro.restaurarFichas(datos.fichas ?? []);
      setMensaje('✅ Copia recuperada.');
    } catch (error) {
      setMensaje(`❌ ${error.message}`);
    }
  };

  return (
    <div className={styles.copia}>
      <p className="nota">Tus datos se guardan en este navegador. Haz una copia de vez en cuando.</p>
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
