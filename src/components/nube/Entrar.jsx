import { useState } from 'react';
import Pieza from '../ui/Pieza.jsx';
import styles from './Entrar.module.css';

/** Login con el mismo usuario de Supabase que usas en tus otras apps */
export default function Entrar({ nube }) {
  const [email, setEmail] = useState('');
  const [clave, setClave] = useState('');
  const [enviando, setEnviando] = useState(false);

  const enviar = async (evento) => {
    evento.preventDefault();
    setEnviando(true);
    await nube.entrar(email, clave);
    setEnviando(false);
  };

  return (
    <div className={styles.puerta}>
      <form className={styles.tarjeta} onSubmit={enviar}>
        <div className={styles.escena} aria-hidden="true">
          <Pieza nombre="cerebro-bombilla" tam="md" estilo="burbuja" color="violeta" flotar decorativa />
          <Pieza nombre="tomate-pomodoro" tam="lg" flotar decorativa />
          <Pieza nombre="trofeo" tam="md" estilo="burbuja" color="naranja" flotar decorativa />
        </div>
        <h1 className={styles.titulo}>Memoria Maestra</h1>
        <p className="nota">Entra para guardar tus tomates en la nube y verlos en cualquier dispositivo.</p>
        <label className={styles.campo}>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
        </label>
        <label className={styles.campo}>
          Contraseña
          <input type="password" value={clave} onChange={(e) => setClave(e.target.value)} autoComplete="current-password" required />
        </label>
        {nube.error && <p role="alert" className={styles.error}>{nube.error}</p>}
        <button type="submit" className="boton boton--primario" disabled={enviando}>
          {enviando ? 'Entrando…' : 'Entrar'}
        </button>
        <button type="button" className={styles.enlace} onClick={nube.usarLocal}>
          Seguir sin nube (solo este navegador)
        </button>
      </form>
    </div>
  );
}
