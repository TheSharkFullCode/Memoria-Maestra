import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

/** Flechas ← → del teclado para ir al paso anterior o siguiente (sin molestar si escribes) */
export function useFlechasTeclado(rutaAnterior, rutaSiguiente) {
  const navegar = useNavigate();

  useEffect(() => {
    const alPulsar = (evento) => {
      if (evento.target.closest('input, textarea, select, [contenteditable]')) return;
      if (evento.key === 'ArrowLeft' && rutaAnterior) navegar(rutaAnterior);
      if (evento.key === 'ArrowRight' && rutaSiguiente) navegar(rutaSiguiente);
    };
    window.addEventListener('keydown', alPulsar);
    return () => window.removeEventListener('keydown', alPulsar);
  }, [navegar, rutaAnterior, rutaSiguiente]);
}
